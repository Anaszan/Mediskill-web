"use server";

import { revalidateAll } from "@/lib/revalidate";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireTeacher } from "@/lib/supabase/server";

const UUID = /^[0-9a-f-]{36}$/i;

export type AttendanceState = { ok?: string; error?: string } | null;

/** Saves the whole roster of one session. RLS only allows the class's own teacher. */
const T = dict({
  th: {
    bad: "ข้อมูลคาบไม่ถูกต้อง",
    pick: "เลือก มา หรือ ขาด อย่างน้อย 1 คน",
    fail: "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง",
    ok: (n: number) => `บันทึก ${n} คนแล้ว`,
    okSq: (n: number, s: number) => `บันทึก ${n} คนแล้ว · คะแนนกิจกรรมกลุ่ม ${s} คน`,
    sqFail: (n: number) => `บันทึกการเช็กชื่อ ${n} คนแล้ว แต่บันทึกคะแนนกิจกรรมกลุ่มไม่สำเร็จ ลองกดบันทึกอีกครั้ง`,
  },
  en: {
    bad: "Invalid session data",
    pick: "Mark at least 1 learner present or absent",
    fail: "Couldn't save. Please try again",
    ok: (n: number) => `Saved ${n} learner(s)`,
    okSq: (n: number, s: number) => `Saved ${n} learner(s) · group activity score for ${s}`,
    sqFail: (n: number) => `Saved roll call for ${n} learner(s), but the group activity scores didn't save. Please save again`,
  },
  zh: {
    bad: "课时数据无效",
    pick: "请至少为 1 人选择出席或缺席",
    fail: "保存失败，请重试",
    ok: (n: number) => `已保存 ${n} 人`,
    okSq: (n: number, s: number) => `已保存 ${n} 人 · 团体活动评分 ${s} 人`,
    sqFail: (n: number) => `已保存 ${n} 人的点名，但团体活动评分保存失败，请再保存一次`,
  },
});

/** 0–100 whole number, or null for an empty/invalid field. */
function score(raw: FormDataEntryValue | null) {
  const s = String(raw ?? "");
  if (s === "") return null;
  const n = Math.round(Number(s));
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
}

export async function saveAttendance(_: AttendanceState, formData: FormData): Promise<AttendanceState> {
  const t = T[await actionLocale()];
  const sessionId = String(formData.get("session_id") ?? "");
  if (!UUID.test(sessionId)) return { error: t.bad };
  const groupActivity = formData.get("group_activity") === "on";

  const { supabase, user } = await requireTeacher();
  // Only learners enrolled in this session's class count, whatever ids the form sends.
  // RLS hides sessions of other teachers' classes, so a missing session is refused too.
  const { data: session } = await supabase.from("class_sessions").select("class_id").eq("id", sessionId).maybeSingle();
  if (!session) return { error: t.bad };
  const { data: enr, error: enrError } = await supabase
    .from("enrollments")
    .select("child_id")
    .eq("class_id", session.class_id)
    .neq("status", "cancelled");
  if (enrError) return { error: t.fail };
  const enrolled = new Set((enr ?? []).map((e) => e.child_id as string));

  const marked = formData
    .getAll("child")
    .map(String)
    .filter((id) => UUID.test(id) && enrolled.has(id))
    .flatMap((id) => {
      const status = String(formData.get(`status_${id}`) ?? "");
      if (!["present", "absent"].includes(status)) return [];
      return [{ id, present: status === "present" }];
    });
  if (!marked.length) return { error: t.pick };

  const rows = marked.map(({ id, present }) => {
    const focus = present ? score(formData.get(`focus_${id}`)) : null;
    const note = String(formData.get(`note_${id}`) ?? "").trim().slice(0, 500);
    return {
      session_id: sessionId,
      child_id: id,
      present,
      focus_score: focus,
      behavior_note: note || null,
    };
  });

  const { error } = await supabase.from("attendance").upsert(rows, { onConflict: "session_id,child_id" });
  if (error) return { error: t.fail };
  revalidateAll(`/teacher/sessions/${sessionId}`);

  // SQ (group activity), one score per learner per session, only for learners who were present.
  // Every other SQ row of this session is removed: learners marked absent or left unmarked,
  // and all of them when the session had no group activity.
  const sqRows = groupActivity
    ? marked.flatMap(({ id, present }) => {
        const sq = present ? score(formData.get(`sq_${id}`)) : null;
        if (sq == null) return [];
        const note = String(formData.get(`sq_note_${id}`) ?? "").trim().slice(0, 500);
        return [{ session_id: sessionId, child_id: id, teacher_id: user.id, score: sq, note: note || null }];
      })
    : [];
  // Ids are checked UUIDs, so the "not in" list is safe to build as text.
  const clear = supabase.from("sq_group_scores").delete().eq("session_id", sessionId);
  const [up, del] = await Promise.all([
    sqRows.length
      ? supabase.from("sq_group_scores").upsert(sqRows, { onConflict: "session_id,child_id" })
      : Promise.resolve({ error: null }),
    sqRows.length ? clear.not("child_id", "in", `(${sqRows.map((r) => r.child_id).join(",")})`) : clear,
  ]);
  if (up.error || del.error) return { error: t.sqFail(rows.length) };

  return { ok: sqRows.length ? t.okSq(rows.length, sqRows.length) : t.ok(rows.length) };
}
