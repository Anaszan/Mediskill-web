import type { Metadata } from "next";
import Link from "next/link";
import { CursorGlow } from "@/components/CursorGlow";
import { BrainGym } from "@/components/games/BrainGym";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { dict } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const T = dict({
  th: {
    title: "เกมฝึกทักษะสมาธิ",
    desc: "ลองเล่นเกมฝึกทักษะสมาธิของ MeditSkill ฟรี: Breathing Bubble, Memory Sequence, Go/No-Go, Color-Word Stroop และ Pattern Next",
    heroText: "แต่ละเกมฝึกทักษะคนละด้านในรายงาน 6-I ลองเล่นได้เลยตรงนี้ หน้านี้ไม่บันทึกคะแนน",
    keep: "อยากเก็บคะแนนเข้ารายงานของคุณ?",
    keepLink: "เข้าสู่ระบบแล้วเล่นในแอป",
    designEyebrow: "ออกแบบให้ทุกวัย",
    designTitle: ["ออกแบบให้เล่น", "พอดี ไม่ติดจอ"],
    designCta: "สมัครแล้วเล่นในระบบ",
    rules: [
      "รอบละ 2–3 นาที และตั้งเวลาเล่นสูงสุดต่อวันได้",
      "ไม่มีโฆษณา ไม่มีการซื้อในเกม",
      "ไม่มีกระดานคะแนนแข่งกับคนแปลกหน้า แข่งกับตัวเองเมื่อวาน",
      "ความยากปรับเองอัตโนมัติ ถูก 3 ครั้งติดยากขึ้น ผิด 2 ครั้งติดง่ายลง",
    ],
  },
  en: {
    title: "Focus games",
    desc: "Try MeditSkill's focus games for free: Breathing Bubble, Memory Sequence, Go/No-Go, Color-Word Stroop and Pattern Next",
    heroText: "Each game trains a different area of the 6-I report. Try them right here. This page doesn't save scores.",
    keep: "Want your scores in your report?",
    keepLink: "Log in and play in the app",
    designEyebrow: "Designed for every age",
    designTitle: ["Designed for just enough play,", "not screen addiction"],
    designCta: "Sign up and play in the app",
    rules: [
      "2–3 minutes per round, with a daily maximum you can set",
      "No ads and no in-game purchases",
      "No leaderboards against strangers. Compete with yesterday's you",
      "Difficulty adapts automatically: 3 right in a row gets harder, 2 wrong in a row gets easier",
    ],
  },
  zh: {
    title: "专注力游戏",
    desc: "免费试玩 MeditSkill 专注力游戏：Breathing Bubble、Memory Sequence、Go/No-Go、Color-Word Stroop 和 Pattern Next",
    heroText: "每款游戏训练 6-I 报告中的不同维度。可以直接在这里试玩，本页不保存分数。",
    keep: "想把分数记入你的报告？",
    keepLink: "登录后在 App 中玩",
    designEyebrow: "为各年龄段设计",
    designTitle: ["适度游戏，", "不沉迷屏幕"],
    designCta: "注册后在系统中玩",
    rules: [
      "每轮 2–3 分钟，可设定每日最长游戏时间",
      "无广告，无游戏内购买",
      "没有与陌生人比拼的排行榜，只和昨天的自己比",
      "难度自动调整：连对 3 次变难，连错 2 次变简单",
    ],
  },
});

export async function generateMetadata(): Promise<Metadata> {
  const t = T[await getLocale()];
  return { title: t.title, description: t.desc };
}

// One stroke icon per rule (timer, no ads, no leaderboard, adaptive difficulty), drawn on a 24-unit grid
const RULE_ICONS = [
  "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 9v4l2.5 2M10 2h4",
  "M4 5h16v12H4zM4 5l16 12M8 21h8",
  "M4 20h16M7 16v-4M12 16V8M17 16v-6",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
];
const BULB = "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z";

function Icon({ d }: { d: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#FFBA77,#FF8319)] text-[#2a1600] shadow-[0_8px_24px_-8px_rgba(255,131,25,.8)]">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  );
}

export default async function GamesPage() {
  const t = T[await getLocale()];
  return (
    <div className="theme-dark page-glow flex-1 bg-bg text-ink">
      <CursorGlow />
      <RevealOnScroll />
      <SiteHeader />
      <main className="wrap">
        <BrainGym />
        {/* Under the game frame: this page doesn't save scores, with the way to the app that does */}
        <div className="reveal -mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface p-5 md:p-6">
          <Icon d={BULB} />
          <p className="min-w-[16rem] flex-1 text-[0.9375rem] text-soft">{t.heroText} {t.keep}</p>
          <Link href="/app/games" className="btn-primary">{t.keepLink}</Link>
        </div>

        <section className="grid items-center gap-10 py-16 md:grid-cols-[.8fr_1.2fr] md:py-24">
          <div className="reveal">
            <span className="kicker">{t.designEyebrow}</span>
            <h2 className="mt-4 text-[clamp(26px,3.2vw,38px)] font-bold">
              {t.designTitle.map((line) => <span key={line} className="block">{line}</span>)}
            </h2>
            <Link href="/register" className="btn-primary mt-6">{t.designCta}</Link>
          </div>
          <ul className="reveal-group grid gap-4 sm:grid-cols-2">
            {t.rules.map((r, i) => (
              <li key={r} className="grid content-start gap-4 rounded-2xl border border-line bg-surface p-5 text-[0.9375rem] text-pretty backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#FDA85A]/40 hover:shadow-[0_18px_40px_-18px_rgba(255,131,25,.5)]">
                <Icon d={RULE_ICONS[i]} />
                {r}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
