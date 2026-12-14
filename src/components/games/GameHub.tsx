"use client";

import { useRef, useState } from "react";
import { dict } from "@/lib/i18n";
import { type Age, type CardId, GAMES, GameCards } from "./BrainGym";
import { type EmbedRow, EmbeddedGame } from "./EmbeddedGame";
import { useLocale } from "../LocaleProvider";
import type { GameRun } from "./ui";

/** Every card plays the original game from public/brain-gym (EmbeddedGame), same look as the MeditSkillGame repo.
    Its score saves under this code. */
const CODE: Record<CardId, GameRun["code"]> = {
  memory: "memory_sequence", gonogo: "go_no_go", stroop: "stroop", breathing: "breathing_bubble", pattern: "pattern_next",
  spot: "spot_difference", emotion: "emotion_reader", switch: "rule_switch", nback: "n_back", tidy: "tidy_room", fish: "focus_fish", robot: "code_robot",
};
const clamp = (v: unknown, min: number, max: number) => Math.min(Math.max(Math.round(Number(v) || 0), min), max);
/** A static game's score row → a round for saveGameSession, which re-checks every field. */
const fromEmbed = (code: GameRun["code"], row: EmbedRow): GameRun => ({
  code,
  level: 1,
  score: clamp(row.score, 0, 10000),
  accuracy: Number(row.max_score) > 0 ? clamp((Number(row.score) / Number(row.max_score)) * 100, 0, 100) : null,
  reaction_ms: null,
  duration_s: clamp(row.duration_sec, 0, 3600),
});

const T = dict({
  th: { pick: "เลือกเกม", saving: "กำลังบันทึกคะแนน…", saveFail: "บันทึกคะแนนไม่สำเร็จ ลองใหม่อีกครั้ง" },
  en: { pick: "Choose a game", saving: "Saving score…", saveFail: "Couldn't save the score. Please try again" },
  zh: { pick: "选择游戏", saving: "正在保存分数…", saveFail: "分数保存失败，请重试" },
});

type Props = {
  /** Saves a finished round and returns a status line. Omit for the public demo. */
  onSave?: (run: GameRun) => Promise<{ ok: boolean; text: string }>;
  /** Shown instead of the game, e.g. when today's time limit is used up. */
  locked?: string | null;
  /** Static-game age group (g1…g6) for the games played from public/brain-gym. */
  age?: Age;
};

export function GameHub({ onSave, locked, age = "g5" }: Props) {
  const t = T[useLocale()];
  const [card, setCard] = useState<CardId>("memory");
  const [status, setStatus] = useState<string | null>(null);
  const meta = GAMES.find((g) => g.id === card)!;
  const panel = useRef<HTMLElement>(null);

  /** Saves a round; resolves to whether it was saved. */
  function report(run: GameRun) {
    if (!onSave) return Promise.resolve(false);
    setStatus(t.saving);
    return onSave(run).then(
      (r) => (setStatus(r.text), r.ok),
      () => (setStatus(t.saveFail), false),
    );
  }

  return (
    <div className="grid gap-6">
      <nav aria-label={t.pick}>
        <GameCards
          selected={card}
          onSelect={(c) => {
            setCard(c);
            setStatus(null);
            panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      </nav>
      <section ref={panel} className="panel scroll-mt-24" aria-live="polite">
        <div>
          <span className="inline-block rounded-full bg-sun-tint px-3 py-0.5 text-xs font-semibold text-sun">{meta.pillar}</span>
          <h2 className="mt-2 text-2xl font-semibold">{meta.name}</h2>
        </div>
        {locked ? (
          <p className="rounded-xl bg-sun-tint px-4 py-6 text-center font-medium text-sun">{locked}</p>
        ) : (
          // The original game has its own how-to and start screen.
          <EmbeddedGame key={card} page={card} age={age} title={meta.name} onScore={onSave ? (row) => report(fromEmbed(CODE[card], row)) : undefined} />
        )}
        {status && <p className="hint text-center" role="status">{status}</p>}
      </section>
    </div>
  );
}
