import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CursorGlow } from "@/components/CursorGlow";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "รายงาน 6-I",
    desc: "รายงานพัฒนาการ 6 ด้าน (IQ, EF, EQ, AQ, MQ, SQ) รายเดือน จากคะแนนเกมและบันทึกของครู",
    eyebrow: "วัดผลได้จริง",
    hero: "รายงาน 6-I เห็นพัฒนาการเป็นตัวเลขทุกเดือน",
    heroText: "รวมคะแนนจากเกม บันทึกของครู และภารกิจที่บ้าน แล้วสรุปเป็น 6 ด้าน เทียบกับเดือนก่อน ไม่เทียบกับเด็กคนอื่น",
    sample: "ตัวอย่างรายงาน",
    sampleTitle: "น้องมะลิ · ระดับ 1 เดือนที่ 2",
    sampleText: "แถบจางคือเดือนก่อน แถบสีคือเดือนนี้ ตัวเลขด้านขวาคือคะแนนที่เพิ่มขึ้น (เต็ม 100)",
    sampleNote: "ข้อมูลตัวอย่าง ไม่ใช่ผลของผู้เรียนจริง",
    sampleLabel: "ตัวอย่างคะแนน 6-I เดือนนี้เทียบเดือนก่อน",
    sixTitle: "6 ด้านวัดจากอะไร",
    sixText: "ทุกด้านมาจากข้อมูลที่เก็บได้จริง ไม่ใช่การเดา",
    six: [
      ["ตรรกะและความจำ", "คะแนน Memory Sequence และ Pattern Next"],
      ["การยับยั้งตัวเอง ความยืดหยุ่นของความคิด และความจำใช้งาน", "Go/No-Go, Stroop และ Task Switch"],
      ["รู้จักและคุมอารมณ์ตัวเอง", "เช็กอินอารมณ์ต้นคาบ และแบบสังเกตของครู"],
      ["ความอดทน และลุกขึ้นใหม่หลังทำพลาด", "จำนวนครั้งที่เล่นซ้ำหลังแพ้ และเวลาจดจ่อ"],
      ["วินัยและคุณธรรม", "streak การฝึก และภารกิจ Seiso ที่บ้านที่ยืนยันในแอป"],
      ["ทักษะสังคมและภาวะผู้นำ", "peer coaching และกิจกรรมกลุ่ม ครูเป็นผู้ให้คะแนน"],
    ],
    from: "วัดจาก:",
    srcTitle: "ข้อมูลมาจาก 3 ทาง",
    srcText: "ครูและที่ปรึกษาสุ่มตรวจรายงานทุกเดือน",
    sources: [
      ["เกมในแอป", "คะแนน ความแม่นยำ และความไวจากทุกรอบที่เล่น"],
      ["ครูประจำคลาส", "บันทึกพฤติกรรมและคะแนนจดจ่อหลังทุกคาบ ทั้งที่ศูนย์และออนไลน์"],
      ["ผู้เรียนและครอบครัว", "ยืนยันภารกิจที่บ้าน และตอบแบบประเมินสั้น ๆ"],
    ],
    stepsTitle: "รายงานเดินทางยังไง",
    stepsText: "ตั้งแต่วันแรกจนจบระดับ",
    step: (n: number) => `ขั้นที่ ${n}`,
    steps: [
      ["ต้นคอร์ส", "pre-test ด้วยชุดเกมวัดผล และวัดคลื่นสมองด้วย Muse S ที่ศูนย์"],
      ["ทุกเดือน", "ระบบรวมคะแนนเป็นรายงาน เทียบเดือนก่อนกับเดือนนี้ เปิดดูได้ในแอป"],
      ["ประชุมติดตามผล", "ครูอธิบายผลผ่าน Google Meet และแนะนำสิ่งที่ฝึกต่อที่บ้าน"],
      ["จบระดับ", "post-test ชุดเดิม รับใบประกาศ และคำแนะนำระดับถัดไป"],
    ],
    whoTitle: "ใครเห็นข้อมูลของผู้เรียนได้บ้าง",
    whoText: "เจ้าของบัญชีเห็นเฉพาะผู้เรียนในบัญชีตัวเอง และขอลบได้ ครูเห็นเฉพาะผู้เรียนในคลาสที่สอน ที่ปรึกษาเห็นแบบไม่ระบุตัวตน เว้นแต่ผู้เรียนหรือครอบครัวยินยอมให้ปรึกษาเป็นรายเคส ฝ่ายการเงินเห็นยอดชำระแต่ไม่เห็นคะแนน",
    cta: "เริ่มวัดผลของคุณ",
    seeSample: "ดูตัวอย่างรายงาน",
    legend: ["เดือนก่อน", "เดือนนี้"],
    avgGain: "คะแนนเฉลี่ยเพิ่มขึ้น",
  },
  en: {
    title: "6-I report",
    desc: "A monthly progress report across 6 areas (IQ, EF, EQ, AQ, MQ, SQ) from game scores and teacher notes",
    eyebrow: "Measurable results",
    hero: "The 6-I report shows progress in numbers every month",
    heroText: "Combines game scores, teacher notes and home missions into 6 areas, compared with last month, never with other children",
    sample: "Sample report",
    sampleTitle: "Mali · Level 1, month 2",
    sampleText: "Faint bars are last month, coloured bars are this month. The number on the right is the gain (out of 100)",
    sampleNote: "Sample data, not a real learner's results",
    sampleLabel: "Sample 6-I scores, this month vs last month",
    sixTitle: "What each area measures",
    sixText: "Every area comes from real data, not guesswork",
    six: [
      ["Logic and memory", "Memory Sequence and Pattern Next scores"],
      ["Inhibition, cognitive flexibility and working memory", "Go/No-Go, Stroop and Task Switch"],
      ["Knowing and managing your emotions", "Start-of-class mood check-in and teacher observation"],
      ["Perseverance and bouncing back after mistakes", "Retries after a loss and time spent focused"],
      ["Discipline and character", "Practice streaks and Seiso home missions confirmed in the app"],
      ["Social skills and leadership", "Peer coaching and group activities, scored by the teacher"],
    ],
    from: "Measured by:",
    srcTitle: "Data from 3 sources",
    srcText: "Teachers and advisors spot-check reports every month",
    sources: [
      ["In-app games", "Score, accuracy and speed from every round played"],
      ["Class teacher", "Behaviour notes and focus scores after every session, at the center and online"],
      ["Learners and families", "Confirm home missions and answer short check-ins"],
    ],
    stepsTitle: "How the report comes together",
    stepsText: "From day one to the end of the level",
    step: (n: number) => `Step ${n}`,
    steps: [
      ["Start of course", "Pre-test with the game set, and brainwave measurement with Muse S at the center"],
      ["Every month", "Scores are combined into a report comparing this month with last month, viewable in the app"],
      ["Progress meeting", "The teacher explains results on Google Meet and suggests what to practise at home"],
      ["End of level", "Same post-test, a certificate and a recommendation for the next level"],
    ],
    whoTitle: "Who can see a learner's data",
    whoText: "Account holders see only the learners in their own account and can ask for deletion. Teachers see only learners in the classes they teach. Advisors see anonymised data unless the learner or family agrees to a case consultation. Finance sees payments but not scores.",
    cta: "Start measuring your progress",
    seeSample: "See a sample report",
    legend: ["Last month", "This month"],
    avgGain: "Average gain",
  },
  zh: {
    title: "6-I 报告",
    desc: "根据游戏分数与老师记录生成的 6 维度（IQ、EF、EQ、AQ、MQ、SQ）月度成长报告",
    eyebrow: "效果可衡量",
    hero: "6-I 报告，每月用数字呈现成长",
    heroText: "汇总游戏分数、老师记录与居家任务，归纳为 6 个维度，与上月对比，不与其他孩子比较",
    sample: "报告示例",
    sampleTitle: "小茉莉 · Level 1 第 2 个月",
    sampleText: "浅色条为上月，彩色条为本月，右侧数字为提升分数（满分 100）",
    sampleNote: "示例数据，并非真实学员成绩",
    sampleLabel: "6-I 分数示例：本月对比上月",
    sixTitle: "6 个维度测量什么",
    sixText: "每个维度都来自真实收集的数据，而非猜测",
    six: [
      ["逻辑与记忆", "Memory Sequence 与 Pattern Next 分数"],
      ["抑制力、思维灵活性与工作记忆", "Go/No-Go、Stroop 与 Task Switch"],
      ["认识并管理自己的情绪", "课前情绪签到与老师观察表"],
      ["毅力与失误后重新振作", "失败后重玩次数与专注时长"],
      ["自律与品德", "练习连续打卡与在 App 中确认的居家 Seiso 任务"],
      ["社交能力与领导力", "同伴互助与小组活动，由老师评分"],
    ],
    from: "数据来源：",
    srcTitle: "数据来自 3 个渠道",
    srcText: "老师与顾问每月抽查报告",
    sources: [
      ["App 游戏", "每一轮的分数、准确率与反应速度"],
      ["班级老师", "每节课后的行为记录与专注评分，线下和线上皆有"],
      ["学员与家庭", "确认居家任务并填写简短问卷"],
    ],
    stepsTitle: "报告如何生成",
    stepsText: "从第一天到级别结业",
    step: (n: number) => `第 ${n} 步`,
    steps: [
      ["课程开始", "用测评游戏组做前测，并在中心用 Muse S 测量脑电波"],
      ["每个月", "系统将分数汇总成报告，对比本月与上月，可在 App 中查看"],
      ["进度跟进会议", "老师通过 Google Meet 讲解结果，并建议在家继续练习的内容"],
      ["级别结业", "相同的后测，颁发证书，并推荐下一级别"],
    ],
    whoTitle: "谁能看到学员数据",
    whoText: "账户持有人只能看到自己账户内的学员，并可申请删除。老师只能看到所教班级的学员。顾问看到的是匿名数据，除非学员或家庭同意个案咨询。财务部门能看到付款金额，但看不到分数。",
    cta: "开始测量你的成长",
    seeSample: "查看报告示例",
    legend: ["上月", "本月"],
    avgGain: "平均提升",
  },
});

const KEYS = ["IQ", "EF", "EQ", "AQ", "MQ", "SQ"] as const;
const SAMPLE: [string, number, number][] = [
  ["IQ", 62, 70], ["EF", 55, 66], ["EQ", 68, 72], ["AQ", 50, 58], ["MQ", 60, 64], ["SQ", 58, 67],
];
const KEY_COLOR = ["#FDA85A", "#7c8cff", "#5ad1c4", "#f58ab0", "#FFC94D", "#8fd16a"];
const AVG_GAIN = SAMPLE.reduce((a, [, prev, now]) => a + now - prev, 0) / SAMPLE.length;
const HEX = "polygon(50% 0, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)";
// shortcut: sample Unsplash photos (free license), hotlinked, one per area in KEYS order; swap in the center's own photos
const SIX_PHOTOS = ["1777301498237-576a26e10986", "1780006393664-142ed57a1593", "1524503033411-c9566986fc8f", "1677739232343-9460b8a3bccd", "1758687125687-512a331f6a0a", "1517164850305-99a3e65bb47e"];
// Gain chips floating round the hero radar: [index into SAMPLE, position]
const CHIPS: [number, string][] = [[0, "top-[4%] left-[6%]"], [1, "top-[38%] -right-[2%]"], [5, "bottom-[6%] left-[2%]"]];
const SPECKS = Array.from({ length: 18 }, (_, i) => ({ left: `${(i * 37) % 100}%`, size: 2 + (i % 3), dur: `${11 + ((i * 7) % 9)}s`, delay: `${-i * 1.3}s` }));

// Radar geometry: axis i starts at 12 o'clock and steps 60° clockwise; v is 0–100
const C = 150;
const R = 112;
const pt = (i: number, v: number) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return [C + Math.cos(a) * R * (v / 100), C + Math.sin(a) * R * (v / 100)] as const;
};
const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

/** Big hero radar: last month (dashed) and this month (glowing orange) grow out of the centre on load. */
function Radar({ label }: { label: string }) {
  const grow = "origin-center [transform-box:fill-box] animate-[age-open_1.4s_cubic-bezier(0.2,0.7,0.2,1)_backwards]";
  return (
    <svg viewBox="0 0 300 300" className="relative w-full overflow-visible" role="img" aria-label={label}>
      <defs>
        <radialGradient id="radar-fill">
          <stop offset="0" stopColor="#FFC94D" stopOpacity=".55" />
          <stop offset="1" stopColor="#F27A12" stopOpacity=".25" />
        </radialGradient>
      </defs>
      {[25, 50, 75, 100].map((r) => (
        <polygon key={r} points={poly(KEYS.map(() => r))} fill={r === 100 ? "rgb(255 255 255 / .03)" : "none"} stroke="rgb(255 255 255 / .12)" />
      ))}
      {KEYS.map((k, i) => {
        const [x, y] = pt(i, 100);
        return <line key={k} x1={C} y1={C} x2={x} y2={y} stroke="rgb(255 255 255 / .12)" />;
      })}
      <polygon points={poly(SAMPLE.map(([, prev]) => prev))} fill="none" stroke="rgb(255 255 255 / .55)" strokeWidth="1.5" strokeDasharray="4 4" className={grow} style={{ animationDelay: "0.6s" }} />
      <polygon points={poly(SAMPLE.map(([, , now]) => now))} fill="url(#radar-fill)" stroke="#FDA85A" strokeWidth="2.5" strokeLinejoin="round" className={grow} style={{ animationDelay: "1s", filter: "drop-shadow(0 0 10px rgb(242 122 18 / .8))" }} />
      {SAMPLE.map(([k, , now], i) => {
        const [x, y] = pt(i, now);
        return <circle key={k} cx={x} cy={y} r="4.5" fill={KEY_COLOR[i]} className="animate-[fade-in_0.6s_backwards]" style={{ animationDelay: `${1.6 + i * 0.1}s`, filter: `drop-shadow(0 0 6px ${KEY_COLOR[i]})` }} />;
      })}
      {KEYS.map((k, i) => {
        const [x, y] = pt(i, 124);
        return (
          <text key={k} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill={KEY_COLOR[i]} fontSize="15" fontWeight="700" fontFamily="var(--font-display)">
            {k}
          </text>
        );
      })}
    </svg>
  );
}

export default async function ReportPage() {
  const t = T[await getLocale()];
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <CursorGlow />
      <SiteHeader />

      <main>
        {/* Hero: headline arrives word by word; the radar grows out of its centre inside orbiting rings, with gain chips floating round it */}
        <section className="band-dark relative isolate overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            {SPECKS.map((s) => (
              <span key={s.left + s.delay} className="absolute -bottom-4 animate-[speck-up_linear_infinite] rounded-full bg-[#FFBA77] shadow-[0_0_8px_#FF8319]" style={{ left: s.left, width: s.size, height: s.size, animationDuration: s.dur, animationDelay: s.delay }} />
            ))}
          </div>
          <div className="wrap-wide grid min-h-[calc(100svh-73px)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <span className="kicker animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]">{t.eyebrow}</span>
              <h1 className="mt-6 text-[clamp(34px,5vw,68px)] leading-[1.25] font-bold">
                {t.hero.split(" ").map((w, i) => (
                  <span key={w + i} className="text-gradient inline-block animate-[word-in_0.9s_cubic-bezier(0.2,0.7,0.2,1)_backwards]" style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
                    {w}&nbsp;
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-[34em] animate-[rise_0.9s_0.9s_cubic-bezier(0.2,0.7,0.2,1)_backwards] text-lg text-white/75">{t.heroText}</p>
              <div className="mt-8 flex animate-[rise_0.9s_1.1s_cubic-bezier(0.2,0.7,0.2,1)_backwards] flex-wrap gap-3">
                <Link href="/register" className="btn-primary">{t.cta}</Link>
                <a href="#sample" className="btn-ghost">{t.seeSample}</a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px] animate-[fade-in_1.2s_ease-out_both] p-8">
              <span aria-hidden="true" className="absolute inset-[8%] animate-[orb-breathe_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.35),transparent)]" />
              <span aria-hidden="true" className="absolute inset-0 animate-[orbit_40s_linear_infinite] rounded-full border border-dashed border-[#FDA85A]/25" />
              <span aria-hidden="true" className="absolute inset-[6%] animate-[orbit_26s_linear_infinite_reverse] rounded-full border border-[#FFC94D]/15 border-t-[#FFC94D]/60" />
              <Radar label={t.sampleLabel} />
              {CHIPS.map(([i, pos], n) => {
                const [k, prev, now] = SAMPLE[i];
                return (
                  <span key={k} aria-hidden="true" className={`absolute ${pos} animate-[rise_0.8s_cubic-bezier(0.2,0.7,0.2,1)_backwards]`} style={{ animationDelay: `${1.8 + n * 0.2}s` }}>
                    <span className="flex animate-[orb-float_5s_ease-in-out_infinite] items-center gap-2 rounded-full border border-white/15 bg-[#0b1036]/80 px-3 py-1.5 font-display text-sm font-semibold backdrop-blur" style={{ animationDelay: `${n * -1.6}s` }}>
                      <i className="size-2 rounded-full" style={{ background: KEY_COLOR[i], boxShadow: `0 0 8px ${KEY_COLOR[i]}` }} />
                      {k} <b className="text-[#a6e27f]">+{now - prev}</b>
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sample: a report card; each bar draws last month, then this month over it, then the gain pops in */}
        <section id="sample" className="band-dark scroll-mt-20 py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(160deg,rgb(255_255_255/.07),rgb(255_255_255/.02))] p-6 shadow-[0_40px_120px_-40px_rgba(242,122,18,.45)] md:p-10">
              <span aria-hidden="true" className="absolute -top-32 -right-32 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.3),transparent)]" />
              <div className="relative grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
                <div className="flex flex-col">
                  <span className="kicker">{t.sample}</span>
                  <div className="mt-6 flex items-center gap-4">
                    <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_38%_30%,#FFF4E6,#FDA85A_45%,#F27A12)] font-display text-2xl font-bold text-[#2a1600] shadow-[0_0_30px_rgba(242,122,18,.55)]">
                      6-I
                    </span>
                    <h2 className="text-[clamp(22px,2.6vw,30px)] leading-snug font-semibold">{t.sampleTitle}</h2>
                  </div>
                  <p className="mt-5 text-white/70">{t.sampleText}</p>
                  <div className="mt-8 rounded-2xl border border-[#8fd16a]/30 bg-[#8fd16a]/10 p-5">
                    <span className="text-sm text-white/70">{t.avgGain}</span>
                    <p className="mt-1 font-display text-[clamp(44px,5vw,64px)] leading-none font-bold text-[#a6e27f] tabular-nums">+{AVG_GAIN.toFixed(1)}</p>
                  </div>
                  <p className="mt-auto pt-6 text-sm text-white/50">{t.sampleNote}</p>
                </div>

                <div role="img" aria-label={t.sampleLabel} className="grid content-center gap-5">
                  {SAMPLE.map(([k, prev, now], i) => (
                    <div key={k} className="grid grid-cols-[48px_1fr_56px] items-center gap-4 tabular-nums">
                      <span className="grid size-12 place-items-center font-display text-sm font-bold text-[#070b24]" style={{ background: KEY_COLOR[i], clipPath: HEX }}>{k}</span>
                      <div className="relative h-5 overflow-hidden rounded-full bg-white/[.06]">
                        <span className="draw-x absolute inset-y-0 left-0 rounded-full bg-white/20" style={{ width: `${prev}%`, animationDelay: `${0.3 + i * 0.12}s` }} />
                        <span className="draw-x absolute inset-y-0 left-0 rounded-full" style={{ width: `${now}%`, background: `linear-gradient(90deg, ${KEY_COLOR[i]}55, ${KEY_COLOR[i]})`, boxShadow: `0 0 16px ${KEY_COLOR[i]}88`, animationDelay: `${0.9 + i * 0.12}s` }} />
                        <span className="absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-white/80">{now}</span>
                      </div>
                      <b className="rounded-full bg-[#8fd16a]/15 py-1 text-center text-sm text-[#a6e27f] [.is-in_&]:animate-[age-open_0.5s_backwards]" style={{ animationDelay: `${1.6 + i * 0.12}s` }}>+{now - prev}</b>
                    </div>
                  ))}
                  <div className="mt-2 flex gap-5 pl-16 text-sm text-white/60">
                    <span><i className="mr-2 inline-block size-3 rounded bg-white/25 align-[-1px]" />{t.legend[0]}</span>
                    <span><i className="mr-2 inline-block size-3 rounded bg-[#FDA85A] align-[-1px]" />{t.legend[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Six areas: hexagon badges in each area's colour; a giant faint outlined key sits behind every card */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.sixTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.sixText}</p>
            </div>
            <div className="reveal-group grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {KEYS.map((k, i) => {
                const [mean, src] = t.six[i];
                return (
                  <article key={k} className="group relative isolate flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[.03] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-[var(--c)] hover:shadow-[0_30px_70px_-30px_var(--c)]" style={{ "--c": KEY_COLOR[i] } as CSSProperties}>
                    <span aria-hidden="true" className="absolute -right-3 -bottom-8 -z-10 font-display text-[120px] leading-none font-bold text-transparent opacity-40 transition duration-500 [-webkit-text-stroke:1px_var(--c)] group-hover:opacity-80">{k}</span>
                    {/* Masked (not overlaid) so the photo fades into the translucent card without a seam line */}
                    <div className="relative -mx-6 -mt-6 h-44 overflow-hidden [mask-image:linear-gradient(180deg,#000_45%,transparent)]">
                      {/* eslint-disable-next-line @next/next/no-img-element -- remote sample photo, no next/image config for it */}
                      <img src={`https://images.unsplash.com/photo-${SIX_PHOTOS[i]}?w=720&h=420&fit=crop&auto=format&q=72`} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
                    </div>
                    <div className="relative -mt-12 flex items-end gap-4">
                      <span className="grid size-14 shrink-0 place-items-center font-display text-lg font-bold text-[#070b24]" style={{ background: KEY_COLOR[i], clipPath: HEX, filter: `drop-shadow(0 0 10px ${KEY_COLOR[i]})` }}>{k}</span>
                      <h3 className="text-[1.0625rem] leading-snug font-semibold">{mean}</h3>
                    </div>
                    <p className="mt-auto border-t border-dashed border-white/15 pt-4 text-sm text-white/65">
                      <b className="font-medium" style={{ color: KEY_COLOR[i] }}>{t.from}</b> {src}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sources: three cards whose lines draw down and meet in the 6-I orb */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.srcTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.srcText}</p>
            </div>
            <div className="reveal-group grid gap-5 md:grid-cols-3">
              {t.sources.map(([who, what], i) => (
                <article key={who} className="rounded-3xl border border-white/10 bg-white/[.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#FDA85A]/45">
                  <span className="font-display text-sm font-semibold text-[#FDA85A] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{who}</h3>
                  <p className="mt-2 text-[0.9375rem] text-white/65">{what}</p>
                </article>
              ))}
            </div>
            <svg aria-hidden="true" viewBox="0 0 600 110" preserveAspectRatio="none" className="hidden h-28 w-full md:block">
              {[100, 300, 500].map((x, i) => (
                <path key={x} d={`M${x} 0 C${x} 60, 300 50, 300 110`} pathLength={1} fill="none" stroke="#FDA85A" strokeWidth="2" vectorEffect="non-scaling-stroke" className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1.4s] ease-out [.is-in_&]:[stroke-dashoffset:0]" style={{ transitionDelay: `${0.6 + i * 0.2}s`, filter: "drop-shadow(0 0 4px #F27A12)" }} />
              ))}
            </svg>
            <div className="mt-8 grid place-items-center md:mt-0">
              <span className="relative grid size-32 place-items-center rounded-full bg-[radial-gradient(circle_at_38%_30%,#FFF4E6,#FDA85A_42%,#F27A12_72%,#8a3400)] font-display text-3xl font-bold text-[#2a1600] shadow-[0_0_70px_rgba(242,122,18,.6)]">
                <span aria-hidden="true" className="absolute inset-0 animate-[ring-pulse_2.4s_ease-out_infinite] rounded-full border-2 border-[#FDA85A]" />
                6-I
              </span>
            </div>
          </div>
        </section>

        {/* Steps: a track draws across, each stop lights up in turn */}
        <section className="band-dark py-20 md:py-28">
          <div className="wrap-wide reveal">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(28px,3.6vw,48px)] leading-[1.35] font-semibold">{t.stepsTitle}</h2>
              <p className="max-w-[30em] text-white/65">{t.stepsText}</p>
            </div>
            <ol className="relative grid gap-8 md:grid-cols-4 md:gap-5">
              <span aria-hidden="true" className="draw-x absolute top-7 right-[12.5%] left-[12.5%] hidden h-0.5 bg-[linear-gradient(90deg,#FDA85A,#FFC94D,#8fd16a)] shadow-[0_0_10px_#F27A12] md:block" />
              {t.steps.map(([title, d], i) => (
                <li key={title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border-2 border-[#FDA85A] bg-[#0b1036] font-display text-lg font-bold text-[#FFC994] shadow-[0_0_24px_rgba(242,122,18,.5)] [.is-in_&]:animate-[age-open_0.6s_cubic-bezier(0.2,0.7,0.2,1)_backwards]" style={{ animationDelay: `${0.4 + i * 0.35}s` }}>
                    {i + 1}
                  </span>
                  <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#FDA85A]/45 md:w-full">
                    <span className="font-display text-xs font-semibold tracking-widest text-[#FDA85A] uppercase">{t.step(i + 1)}</span>
                    <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-white/65">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Privacy + CTA: a shield card in front of a breathing glow */}
        <section className="band-dark relative isolate py-20 md:py-28">
          <div className="wrap-wide reveal relative">
            <span aria-hidden="true" className="absolute top-1/2 left-1/2 -z-10 size-[460px] -translate-1/2 animate-[orb-breathe_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.3),transparent)]" />
            <div className="grid gap-8 rounded-[28px] border border-white/10 bg-[#0b1036]/80 p-6 backdrop-blur md:grid-cols-[auto_1fr_auto] md:items-center md:p-10">
              <span aria-hidden="true" className="grid size-20 place-items-center rounded-2xl bg-[#FDA85A]/12 text-[#FDA85A]">
                <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
                  <rect x="9" y="10.5" width="6" height="5" rx="1" />
                  <path d="M10 10.5V9a2 2 0 0 1 4 0v1.5" />
                </svg>
              </span>
              <div>
                <h2 className="text-[clamp(22px,2.6vw,30px)] font-semibold">{t.whoTitle}</h2>
                <p className="mt-3 text-[0.9375rem] text-white/70">{t.whoText}</p>
              </div>
              <Link href="/register" className="btn-primary whitespace-nowrap">{t.cta}</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
