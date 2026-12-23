"use client";

import { useActionState, useId } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { FieldError } from "../(auth)/FieldError";
import { addLearner, type LearnerState } from "./actions";

const T = {
  th: { nickname: "ชื่อเล่นผู้เรียน", age: "อายุ (ปี)", hint: "เพิ่มตัวเองหรือคนในครอบครัวก็ได้ ระบบจัดกลุ่มเนื้อหาตามวัยให้อัตโนมัติ", editHint: "เปลี่ยนอายุแล้ว กลุ่มวัย เนื้อหา และรอบเรียนที่เลือกได้จะเปลี่ยนตาม", saving: "กำลังบันทึก…", next: "ไปต่อ", add: "เพิ่มผู้เรียน", save: "บันทึก" },
  en: { nickname: "Learner's nickname", age: "Age (years)", hint: "Add yourself or a family member. Content is grouped by age automatically", editHint: "Changing the age also changes the age group, content and the classes you can pick", saving: "Saving…", next: "Continue", add: "Add learner", save: "Save" },
  zh: { nickname: "学员昵称", age: "年龄（岁）", hint: "可以添加自己或家人，系统会按年龄自动分组内容", editHint: "修改年龄后，年龄组、内容和可选班级会随之改变", saving: "正在保存…", next: "继续", add: "添加学员", save: "保存" },
};

/** Adds a learner, or edits `child` when given. */
export function AddLearner({ first = false, child }: { first?: boolean; child?: { id: string; nickname: string; age: number } }) {
  const t = T[useLocale()];
  const uid = useId();
  const [state, action, pending] = useActionState<LearnerState, FormData>(addLearner, null);
  const f = state?.fields ?? {};
  const v = state?.values ?? (child && { nickname: child.nickname, age: String(child.age) });
  return (
    <form action={action} noValidate className="grid gap-3.5">
      {child && <input type="hidden" name="child_id" value={child.id} />}
      {state?.error && <p role="alert" className="rounded-[10px] bg-coral-tint px-4 py-3 text-[0.9375rem] text-err">{state.error}</p>}
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor={`${uid}-nickname`}>{t.nickname}</label>
          <input id={`${uid}-nickname`} name="nickname" maxLength={40} required className="input" defaultValue={v?.nickname} aria-invalid={!!f.nickname} />
          <FieldError id={`${uid}-nickname-err`} msg={f.nickname} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-age`}>{t.age}</label>
          <input id={`${uid}-age`} name="age" type="number" inputMode="numeric" min={4} max={110} required className="input tabular-nums" defaultValue={v?.age} aria-invalid={!!f.age} />
          <FieldError id={`${uid}-age-err`} msg={f.age} />
        </div>
      </div>
      <span className="hint">{child ? t.editHint : t.hint}</span>
      <button className={`btn-primary ${first ? "w-full sm:w-auto sm:min-w-40" : "justify-self-start"}`} disabled={pending}>
        {pending ? t.saving : child ? t.save : first ? t.next : t.add}
      </button>
    </form>
  );
}
