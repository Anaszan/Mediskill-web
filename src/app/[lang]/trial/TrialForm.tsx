"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { dict } from "@/lib/i18n";
import { bookTrial, type TrialState } from "./actions";

export type OpenSlot = {
  id: string;
  dateLabel: string;
  dayLong: string;
  dayNum: string;
  monthShort: string;
  timeLabel: string;
  format: "onsite" | "online";
  group: string | null;
  note: string | null;
  seats: number;
};

const T = dict({
  th: {
    booked: "จองสำเร็จ", register: "สมัครบัญชีไว้ก่อน", home: "กลับหน้าแรก", line: "ทักไลน์ @meditskill",
    none: "ตอนนี้ยังไม่มีรอบทดลองที่เปิดรับ", noneText: "ทักไลน์มาบอกวันเวลาที่สะดวก ทีมงานจะเปิดรอบให้",
    pickLegend: "เลือกรอบทดลอง", step1: "เลือกวันและเวลา", dayLegend: "เลือกวัน", timeLegend: "เลือกเวลา", sessions: (n: number) => `${n} รอบ`,
    online: "ออนไลน์ Google Meet", onsite: "ที่ศูนย์", allAges: "ทุกวัย",
    full: "เต็ม", left: (n: number) => `ว่าง ${n} ที่`,
    step2: "ข้อมูลติดต่อ", name: "ชื่อผู้ติดต่อ", phone: "เบอร์โทร", nickname: "ชื่อเล่นผู้เรียน", age: "อายุผู้เรียน (ปี)",
    note: "อยากบอกอะไรครู (ไม่บังคับ)", notePh: "เช่น ลูกสมาธิสั้น อยากลองดูก่อน หรืออยากฝึกจดจ่อตอนทำงาน",
    summary: "รอบที่เลือก", callNote: "ทีมงานจะโทรยืนยันภายใน 1 วันทำการ",
    consent: "ยินยอมให้ MeditSkill ใช้ชื่อและเบอร์โทรนี้ติดต่อเรื่องคลาสทดลอง ตาม", policy: "นโยบายความเป็นส่วนตัว",
    booking: "กำลังจอง…", submit: "จองคลาสทดลอง",
  },
  en: {
    booked: "Booked", register: "Create an account now", home: "Back to home", line: "Message @meditskill on LINE",
    none: "There are no open trial sessions right now", noneText: "Message us on LINE with a time that suits you and we'll open a session",
    pickLegend: "Choose a trial session", step1: "Choose a day and time", dayLegend: "Choose a day", timeLegend: "Choose a time", sessions: (n: number) => (n === 1 ? "1 session" : `${n} sessions`),
    online: "Online · Google Meet", onsite: "At the center", allAges: "All ages",
    full: "Full", left: (n: number) => `${n} seats left`,
    step2: "Contact details", name: "Contact name", phone: "Phone number", nickname: "Learner's nickname", age: "Learner's age (years)",
    note: "Anything to tell the teacher? (optional)", notePh: "e.g. My child has a short attention span, or I want to focus better at work",
    summary: "Your session", callNote: "Our team will call to confirm within 1 business day",
    consent: "I agree that MeditSkill may use this name and phone number to contact me about the trial class, under the ", policy: "privacy policy",
    booking: "Booking…", submit: "Book a trial class",
  },
  zh: {
    booked: "预约成功", register: "先注册账户", home: "返回首页", line: "LINE 联系 @meditskill",
    none: "目前没有开放的体验课时段", noneText: "请通过 LINE 告诉我们方便的时间，我们会为你开放时段",
    pickLegend: "选择体验课时段", step1: "选择日期和时间", dayLegend: "选择日期", timeLegend: "选择时间", sessions: (n: number) => `${n} 个时段`,
    online: "线上 Google Meet", onsite: "在中心", allAges: "所有年龄",
    full: "已满", left: (n: number) => `剩余 ${n} 位`,
    step2: "联系信息", name: "联系人姓名", phone: "电话号码", nickname: "学员昵称", age: "学员年龄（岁）",
    note: "想对老师说什么？（选填）", notePh: "例如：孩子注意力不集中想先试试，或想提升工作时的专注力",
    summary: "已选时段", callNote: "工作人员会在 1 个工作日内致电确认",
    consent: "我同意 MeditSkill 依据", policy: "隐私政策",
    booking: "正在预约…", submit: "预约体验课",
  },
});

const CONSENT_TAIL = { th: "", en: ".", zh: "，使用此姓名和电话联系我关于体验课的事宜" };
const CARD = "rounded-3xl border border-white/10 bg-white/[.04] p-5 backdrop-blur-xl sm:p-7";

function Err({ id, msg }: { id: string; msg?: string }) {
  return msg ? <span id={id} role="alert" className="text-sm text-err">{msg}</span> : null;
}

function StepHead({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-xl font-semibold">
      <b className="grid size-9 flex-none place-items-center rounded-xl bg-[linear-gradient(160deg,#FFBA77,#FF8319)] font-display text-[#2a1600] shadow-md shadow-orange/30">{n}</b>
      {children}
    </h3>
  );
}

/** The chosen session as a compact block: date, time, then where and who for. */
function SlotSummary({ s, t }: { s: OpenSlot; t: (typeof T)["th"] }) {
  return (
    <div className="grid gap-1">
      <span className="text-white/60">{s.dateLabel}</span>
      <b className="font-display text-3xl tabular-nums">{s.timeLabel}</b>
      <span className="text-white/75">
        {s.format === "online" ? t.online : t.onsite} · {s.group ?? t.allAges}
      </span>
    </div>
  );
}

export function TrialForm({ slots, lineUrl }: { slots: OpenSlot[]; lineUrl: string }) {
  const l = useLocale();
  const t = T[l];
  const [state, action, pending] = useActionState<TrialState, FormData>(bookTrial, null);
  const v = state?.values;
  const f = state?.fields ?? {};
  const [slot, setSlot] = useState(v?.slot ?? "");
  const picked = slots.find((s) => s.id === slot);
  const days = [...new Set(slots.map((s) => s.dateLabel))];
  const [day, setDay] = useState(picked?.dateLabel ?? days[0]);

  if (state?.done) {
    return (
      <div role="status" className={`${CARD} glow-card mx-auto grid max-w-[620px] justify-items-center gap-5 text-center`}>
        <span className="relative grid size-20 place-items-center">
          <span aria-hidden="true" className="absolute inset-0 animate-[ring-pulse_2.4s_ease-out_infinite] rounded-full border-2 border-[#5ad1c4]" />
          <span className="grid size-full animate-[orb-ignite_0.9s_cubic-bezier(0.2,0.7,0.2,1)_both] place-items-center rounded-full bg-[#5ad1c4] text-[#05231f] shadow-[0_0_40px_-6px_#5ad1c4]">
            <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
          </span>
        </span>
        <b className="font-display text-3xl">{t.booked}</b>
        <p className="max-w-[32em] text-white/75">{state.done}</p>
        {picked && <div className="w-full rounded-2xl border border-white/10 bg-white/[.03] p-5"><SlotSummary s={picked} t={t} /></div>}
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/register" className="btn-primary">{t.register}</Link>
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.line}</a>
          <Link href="/" className="btn-ghost">{t.home}</Link>
        </div>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className={`${CARD} mx-auto grid max-w-[620px] justify-items-center gap-4 py-12 text-center`}>
        <span aria-hidden="true" className="size-16 animate-[orb-breathe_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF4E1,#FFBA77_45%,#FF8319)] shadow-[0_0_50px_-6px_#FF8319]" />
        <b className="font-display text-2xl">{t.none}</b>
        <p className="text-white/70">{t.noneText}</p>
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 rounded-full px-7">{t.line}</a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className={`grid items-start gap-6 xl:gap-8 ${picked ? "lg:grid-cols-[minmax(0,1fr)_380px]" : ""}`}>
      <div className="grid min-w-0 gap-6">
        {state?.error && <p role="alert" className="rounded-2xl border border-err/30 bg-coral-tint px-5 py-4 text-err">{state.error}</p>}

        <fieldset className={`${CARD} grid min-w-0 gap-6`}>
          <legend className="sr-only">{t.pickLegend}</legend>
          <StepHead n={1}>{t.step1}</StepHead>
          <Err id="slot-err" msg={f.slot} />

          {/* Day strip: scrolls sideways on small screens; each chip reads weekday, date, then how many sessions */}
          <p className="-mb-3 text-sm font-semibold text-white/60">{t.dayLegend}</p>
          <div role="radiogroup" aria-label={t.dayLegend} className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
            {days.map((d) => {
              const first = slots.find((s) => s.dateLabel === d)!;
              const count = slots.filter((s) => s.dateLabel === d).length;
              const on = d === day;
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={`${first.dayLong} ${d}`}
                  onClick={() => setDay(d)}
                  className={`grid min-w-[132px] flex-none snap-start cursor-pointer justify-items-start gap-1 rounded-2xl border px-4 py-3.5 text-left transition duration-300 focus-visible:ring-3 focus-visible:ring-[#FDA85A] focus-visible:outline-none ${on ? "border-transparent bg-[linear-gradient(160deg,#FFBA77,#FF8319)] text-[#2a1600] shadow-[0_12px_30px_-10px_rgba(255,131,25,.9)]" : "border-white/10 bg-white/[.03] text-white/80 hover:-translate-y-0.5 hover:border-[#FDA85A]/50"}`}
                >
                  <span className="text-sm font-semibold">{first.dayLong}</span>
                  <b className="font-display text-2xl leading-tight tabular-nums">
                    {first.dayNum} {first.monthShort}
                  </b>
                  <span className={`text-xs ${on ? "text-[#2a1600]/75" : "text-white/55"}`}>{t.sessions(count)}</span>
                </button>
              );
            })}
          </div>

          {/* Every day's sessions stay in the form (hidden, not removed) so a pick survives switching days.
              Each card has a radio circle so it reads as "pick me", with the details as separate chips. */}
          {days.map((d) => (
            <div key={d} hidden={d !== day} className="grid gap-3">
              <p className="text-sm font-semibold text-white/60">
                {t.timeLegend} · {slots.find((s) => s.dateLabel === d)!.dayLong} {d}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {slots.filter((s) => s.dateLabel === d).map((s) => {
                  const full = s.seats <= 0;
                  const on = slot === s.id;
                  return (
                    <label
                      key={s.id}
                      className={`group flex min-h-20 items-center gap-4 rounded-2xl border px-5 py-4 transition duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-[#FDA85A] ${full ? "cursor-not-allowed border-white/5 opacity-45" : on ? "cursor-pointer border-[#FDA85A] bg-[#FDA85A]/10 shadow-[0_0_34px_-12px_#FF8319]" : "cursor-pointer border-white/10 bg-white/[.03] hover:-translate-y-0.5 hover:border-[#FDA85A]/50"}`}
                    >
                      <input type="radio" name="slot" value={s.id} checked={on} disabled={full} onChange={() => setSlot(s.id)} className="sr-only" />
                      <span aria-hidden="true" className={`grid size-6 flex-none place-items-center rounded-full border-2 transition ${on ? "border-[#FDA85A]" : "border-white/30 group-hover:border-[#FDA85A]/60"}`}>
                        {on && <span className="size-3 rounded-full bg-[#FDA85A] shadow-[0_0_8px_#FF8319]" />}
                      </span>
                      <span className="grid min-w-0 flex-1 gap-2">
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <b className="font-display text-2xl tabular-nums">{s.timeLabel}</b>
                          <span className={full ? "pill-miss" : s.seats <= 2 ? "pill-wait" : "pill-ok"}>{full ? t.full : t.left(s.seats)}</span>
                        </span>
                        <span className="flex flex-wrap gap-1.5 text-[13px]">
                          {[s.format === "online" ? t.online : t.onsite, s.group ?? t.allAges, s.note].filter(Boolean).map((x) => (
                            <span key={x} className="rounded-full bg-white/[.07] px-2.5 py-0.5 text-white/80">{x}</span>
                          ))}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </fieldset>

        {/* Step 2 appears only once a session is picked, rising in under step 1 */}
        {picked && (
          <section className={`${CARD} glow-card grid animate-[rise_0.6s_cubic-bezier(0.2,0.7,0.2,1)_backwards] gap-5`}>
            <StepHead n={2}>{t.step2}</StepHead>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="full_name">{t.name}</label>
                <input id="full_name" name="full_name" autoComplete="name" required maxLength={120} className="input" defaultValue={v?.full_name} aria-invalid={!!f.full_name} aria-describedby="full_name-err" />
                <Err id="full_name-err" msg={f.full_name} />
              </div>
              <div className="field">
                <label htmlFor="phone">{t.phone}</label>
                <input id="phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" required className="input" defaultValue={v?.phone} aria-invalid={!!f.phone} aria-describedby="phone-err" />
                <Err id="phone-err" msg={f.phone} />
              </div>
              <div className="field">
                <label htmlFor="nickname">{t.nickname}</label>
                <input id="nickname" name="nickname" required maxLength={40} className="input" defaultValue={v?.nickname} aria-invalid={!!f.nickname} aria-describedby="nickname-err" />
                <Err id="nickname-err" msg={f.nickname} />
              </div>
              <div className="field">
                <label htmlFor="age">{t.age}</label>
                <input id="age" name="age" type="number" inputMode="numeric" min={4} max={110} required className="input tabular-nums" defaultValue={v?.age} aria-invalid={!!f.age} aria-describedby="age-err" />
                <Err id="age-err" msg={f.age} />
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="note">{t.note}</label>
                <textarea id="note" name="note" rows={3} maxLength={500} className="input min-h-20 py-2.5" defaultValue={v?.note} placeholder={t.notePh} />
                <Err id="note-err" msg={f.note} />
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Summary: follows the page on wide screens; on phones it comes last, right above where the thumb is */}
      {picked && (
      <aside className={`${CARD} grid animate-[rise_0.6s_cubic-bezier(0.2,0.7,0.2,1)_backwards] gap-5 border-[#FDA85A]/25 lg:sticky lg:top-24`}>
        <h3 className="font-display text-sm font-semibold tracking-wide text-[#FDA85A]">{t.summary}</h3>
        <SlotSummary s={picked} t={t} />
        <p className="flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-white/65">
          <span aria-hidden="true" className="size-2 flex-none rounded-full bg-[#5ad1c4] shadow-[0_0_8px_#5ad1c4]" />
          {t.callNote}
        </p>
        <label htmlFor="consent" className="flex items-start gap-2.5 text-sm text-soft">
          <input id="consent" name="consent" type="checkbox" className="mt-0.5 size-5 flex-none accent-[#FF8319]" />
          <span>
            {t.consent}<Link href="/privacy" target="_blank" className="text-[#FDA85A] underline">{t.policy}</Link>{CONSENT_TAIL[l]}
          </span>
        </label>
        <Err id="consent-err" msg={f.consent} />
        <button className="btn-primary min-h-14 w-full rounded-full text-lg" disabled={pending}>{pending ? t.booking : t.submit}</button>
      </aside>
      )}
    </form>
  );
}
