import type { Metadata } from "next";
import { Fragment, Suspense } from "react";
import { CursorGlow } from "@/components/CursorGlow";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { LINE_URL, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { AGE_GROUP_LABEL, TZ, fmtLongDate, fmtTime, type AgeGroup } from "@/lib/format";
import { INTL_LOCALE, dict, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createClient } from "@/lib/supabase/server";
import { TearStub } from "./TearStub";
import { TrialForm, type OpenSlot } from "./TrialForm";

const T = dict({
  th: {
    title: "จองคลาสทดลอง",
    desc: "จองคลาสทดลองหลักสูตร PAC'C ที่ศูนย์หรือออนไลน์ ได้ทุกวัย ไม่ต้องสมัครบัญชีก่อน",
    eyebrow: "คลาสทดลอง",
    hero: "ลองฝึกทักษะสมาธิกับเรา 1 คาบ ก่อนตัดสินใจ",
    heroText: "เลือกรอบที่สะดวก ที่ศูนย์หรือออนไลน์ผ่าน Google Meet ไม่ต้องสมัครบัญชีก่อน ทีมงานจะโทรยืนยันภายใน 1 วันทำการ",
    pass: "บัตรคลาสทดลอง", passTitle: "ลองเรียน 1 คาบ", admit: "สำหรับ 1 ท่าน",
    fields: [["รูปแบบ", "ที่ศูนย์ / ออนไลน์"], ["ผู้เรียน", "ทุกวัย"], ["สมัครบัญชี", "ไม่ต้องสมัครก่อน"], ["ยืนยัน", "โทรภายใน 1 วันทำการ"]],
    cta: "เลือกรอบเลย",
    bookKicker: "จองรอบของคุณ",
    bookTitle: "เลือกวัน เลือกเวลา กรอกข้อมูล จบในหน้าเดียว",
    loading: "กำลังโหลดรอบ",
    afterKicker: "หลังจองแล้ว",
    afterTitle: "3 ขั้นจากจองถึงได้ลองเรียน",
    after: [
      ["เลือกรอบ กรอกข้อมูล", "ใช้เวลาไม่ถึง 1 นาที ระบบจะกันที่นั่งให้ทันที"],
      ["ทีมงานโทรยืนยัน", "ภายใน 1 วันทำการ ที่เบอร์ที่ให้ไว้ พร้อมตอบคำถามที่สงสัย"],
      ["มาลองเรียน 1 คาบ", "มาที่ศูนย์ หรือเข้า Google Meet ตามลิงก์ที่ทีมงานแจ้ง"],
    ],
  },
  en: {
    title: "Book a trial class",
    desc: "Book a PAC'C trial class at the center or online, for any age, no account needed",
    eyebrow: "Trial class",
    hero: "Try one focus session with us before you decide",
    heroText: "Pick a time that suits you, at the center or online via Google Meet. No account needed. Our team will call to confirm within 1 business day.",
    pass: "Trial class pass", passTitle: "One session to try", admit: "Admits one",
    fields: [["Format", "Center / online"], ["Learner", "Any age"], ["Account", "Not needed"], ["Confirmed", "By phone in 1 business day"]],
    cta: "Choose a session",
    bookKicker: "Book your session",
    bookTitle: "Pick a day, a time, add your details. All on one page",
    loading: "Loading sessions",
    afterKicker: "After you book",
    afterTitle: "3 steps from booking to your first session",
    after: [
      ["Pick a session, add details", "Takes under a minute, and your seat is held right away"],
      ["Our team calls to confirm", "Within 1 business day, on the number you gave, and answers any questions"],
      ["Come for one session", "At the center, or join Google Meet with the link our team sends"],
    ],
  },
  zh: {
    title: "预约体验课",
    desc: "在中心或线上预约 PAC'C 体验课，各年龄段均可，无需先注册账户",
    eyebrow: "体验课",
    hero: "先跟我们体验 1 节专注力课，再做决定",
    heroText: "选择方便的时段，在中心或通过 Google Meet 线上上课，无需先注册账户。工作人员会在 1 个工作日内致电确认。",
    pass: "体验课券", passTitle: "体验 1 节课", admit: "限 1 人",
    fields: [["形式", "中心 / 线上"], ["学员", "所有年龄"], ["账户", "无需先注册"], ["确认", "1 个工作日内致电"]],
    cta: "立即选择时段",
    bookKicker: "预约你的时段",
    bookTitle: "选日期、选时间、填信息，一页完成",
    loading: "正在加载时段",
    afterKicker: "预约之后",
    afterTitle: "从预约到上课只需 3 步",
    after: [
      ["选时段、填信息", "不到 1 分钟，座位会立即为你保留"],
      ["工作人员致电确认", "1 个工作日内拨打你留下的号码，并解答疑问"],
      ["来上 1 节体验课", "到中心上课，或通过工作人员发送的链接进入 Google Meet"],
    ],
  },
});

const SPECKS = Array.from({ length: 18 }, (_, i) => ({ left: `${(i * 37) % 100}%`, size: 2 + (i % 3), dur: `${11 + ((i * 7) % 9)}s`, delay: `${-i * 1.3}s` }));
// shortcut: sample Unsplash photos (free license), hotlinked, same ones as the About page; swap in the center's own trial-class photos
// Ticket notches: half-bites on each side of the tear line, one mask per piece so the stub keeps its notches as it falls away
const notch = (x: string) => `radial-gradient(circle at ${x} 0, #0000 16px, #000 17px) top / 100% 51% no-repeat, radial-gradient(circle at ${x} 100%, #0000 16px, #000 17px) bottom / 100% 51% no-repeat`;
const MAIN_MASK = notch("100%");
const STUB_MASK = notch("0");

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

async function Slots({ l }: { l: Locale }) {
  const supabase = await createClient();
  const { data } = await supabase.rpc("trial_slots_open");
  const part = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(INTL_LOCALE[l], { timeZone: TZ, ...opts });
  const [wd, dn, mo] = [part({ weekday: "long" }), part({ day: "numeric" }), part({ month: "short" })];
  const slots: OpenSlot[] = ((data ?? []) as { id: string; starts_at: string; minutes: number; format: "onsite" | "online"; age_group: AgeGroup | null; note: string | null; seats_left: number }[]).map((s) => ({
    id: s.id,
    dateLabel: fmtLongDate(s.starts_at, l),
    dayLong: wd.format(new Date(s.starts_at)),
    dayNum: dn.format(new Date(s.starts_at)),
    monthShort: mo.format(new Date(s.starts_at)),
    timeLabel: `${fmtTime(s.starts_at, l)}–${fmtTime(new Date(Date.parse(s.starts_at) + s.minutes * 6e4), l)}`,
    format: s.format,
    group: s.age_group ? AGE_GROUP_LABEL[l][s.age_group] : null,
    note: s.note,
    seats: s.seats_left,
  }));
  return <TrialForm slots={slots} lineUrl={LINE_URL} />;
}

/** Hero visual: the trial class as an admission ticket, tilted and floating; the tear-off stub is the link down to the booking form. */
function Ticket({ t }: { t: (typeof T)["th"] }) {
  return (
    <div className="mx-auto mt-14 max-w-[900px] animate-[rise_1s_1s_cubic-bezier(0.2,0.7,0.2,1)_backwards] lg:mt-16">
      <div className="group relative animate-[orb-float_7s_ease-in-out_infinite]">
        <span aria-hidden="true" className="absolute inset-6 -z-10 rounded-[40px] bg-[#FF8319]/50 blur-3xl transition duration-500 group-hover:bg-[#FF8319]/70" />
        <div className="flex -rotate-2 text-left text-[#2a1600] transition duration-500 group-hover:rotate-0">
          <div className="min-w-0 flex-1 rounded-l-[28px] bg-[linear-gradient(135deg,#FFF4E1,#FFD5A3_55%,#FFBA77)] p-5 sm:p-9" style={{ mask: MAIN_MASK, WebkitMask: MAIN_MASK }}>
            <span className="flex items-center gap-2.5 text-xs font-bold tracking-[.08em] text-[#8a3c00] uppercase sm:text-sm sm:tracking-[.2em]">
              <span aria-hidden="true" className="size-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFF4E1,#FFBA77_45%,#FF8319)] shadow-[0_0_10px_#FF8319]" />
              MeditSkill · {t.pass}
            </span>
            <b className="mt-3 block font-display text-[clamp(26px,4.2vw,52px)] leading-tight">{t.passTitle}</b>
            <dl className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2 border-t-2 border-dashed border-[#2a1600]/20 pt-5 sm:mt-7 sm:gap-x-8">
              {t.fields.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[11px] font-semibold tracking-wider text-[#8a3c00]/80 uppercase sm:text-xs">{k}</dt>
                  <dd className="text-[15px] font-semibold sm:text-lg">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* Stub: a dashed tear line on its left edge, a barcode, and the way down to the form */}
          <TearStub
            style={{ mask: STUB_MASK, WebkitMask: STUB_MASK }}
            className="relative grid w-[104px] flex-none place-items-center content-center gap-3 rounded-r-[28px] border-l-2 border-dashed border-[#2a1600]/30 bg-[linear-gradient(160deg,#FFA14A,#FF8319)] p-3 text-center no-underline hover:brightness-110 focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none sm:w-[200px]"
          >
            <span className="text-[11px] font-bold uppercase sm:text-xs sm:tracking-[.2em]">{t.admit}</span>
            <span aria-hidden="true" className="h-10 w-[70%] bg-[repeating-linear-gradient(90deg,#2a1600_0_2px,transparent_2px_4px,#2a1600_4px_7px,transparent_7px_9px)] opacity-80 sm:h-14" />
            <span className="grid size-11 place-items-center rounded-full bg-[#2a1600] text-xl text-[#FFBA77] transition group-hover:translate-y-1 sm:size-14">↓</span>
            <span className="font-display text-sm font-bold sm:text-base">{t.cta}</span>
          </TearStub>
        </div>
      </div>
    </div>
  );
}

export default async function TrialPage() {
  const l = await getLocale();
  const t = T[l];
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <CursorGlow />
      <SiteHeader />

      <main>
        {/* Hero: headline word by word, the three promises as chips, and a preview of the picker floating on the right */}
        <section className="band-dark relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            {SPECKS.map((s) => (
              <span key={s.left + s.delay} className="absolute -bottom-4 animate-[speck-up_linear_infinite] rounded-full bg-[#FFBA77] shadow-[0_0_8px_#FF8319]" style={{ left: s.left, width: s.size, height: s.size, animationDuration: s.dur, animationDelay: s.delay }} />
            ))}
          </div>
          <div className="wrap-wide py-16 text-center lg:py-20">
            <span className="kicker animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{t.eyebrow}</span>
            <h1 className="mx-auto mt-6 max-w-[16em] text-[clamp(34px,5vw,68px)] leading-[1.25] font-bold">
              {t.hero.split(" ").map((w, i) => (
                <span key={w + i} className="text-gradient inline-block animate-[word-in_0.9s_cubic-bezier(0.2,0.7,0.2,1)_backwards]" style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
                  {w}&nbsp;
                </span>
              ))}
            </h1>
            <p className="mx-auto mt-6 max-w-[40em] animate-[rise_0.9s_0.9s_cubic-bezier(0.2,0.7,0.2,1)_backwards] text-lg text-white/75">
              {/* Each phrase kept whole: Chrome splits Thai mid-phrase (ทีม|งาน) and ignores keep-all for it */}
              {t.heroText.split(" ").map((w, i) => (
                <Fragment key={w + i}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">{w}</span>
                </Fragment>
              ))}
            </p>
            <Ticket t={t} />
          </div>
        </section>

        {/* Booking: no band-dark here, its overflow-hidden would stop the summary card from sticking */}
        <section id="book" className="scroll-mt-20 py-16 md:py-24">
          <div className="wrap-wide">
            <div className="reveal max-w-[46em]">
              <span className="kicker">{t.bookKicker}</span>
              <h2 className="mt-4 text-[clamp(28px,3.4vw,46px)] leading-[1.3] font-bold">{t.bookTitle}</h2>
            </div>
            <div className="mt-10">
              <Suspense fallback={<div className="h-80 animate-pulse rounded-3xl bg-white/[.05]" aria-label={t.loading} />}>
                <Slots l={l} />
              </Suspense>
            </div>
          </div>
        </section>

        {/* After booking: three steps on a line that draws itself in */}
        <section className="band-dark pb-24">
          <div className="wrap-wide reveal">
            <span className="kicker">{t.afterKicker}</span>
            <h2 className="mt-4 text-[clamp(28px,3.4vw,46px)] leading-[1.3] font-bold">{t.afterTitle}</h2>
            <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
              <span aria-hidden="true" className="draw-x absolute top-7 right-[16%] left-[16%] hidden h-px bg-[linear-gradient(90deg,#FDA85A,#7c8cff)] md:block" />
              {t.after.map(([h, d], i) => (
                <li key={h} className="relative grid justify-items-center gap-4 text-center">
                  <b className="grid size-14 place-items-center rounded-full bg-[linear-gradient(160deg,#FFBA77,#FF8319)] font-display text-xl text-[#2a1600] shadow-[0_0_30px_-4px_#FF8319]">{i + 1}</b>
                  <h3 className="text-xl font-semibold">{h}</h3>
                  <p className="max-w-[22em] text-white/65">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
