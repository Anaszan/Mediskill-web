"use client";

import { useState } from "react";
import { dict } from "@/lib/i18n";
import { type Age, type CardId } from "./BrainGym";
import { type EmbedRow, EmbeddedGame } from "./EmbeddedGame";
import { useLocale } from "../LocaleProvider";
import type { GameRun } from "./ui";

/** The game hub of the MeditSkillGame repo (public/brain-gym/index.html) plays here as it looks there; each game's
    score saves under the code for its id (row.game_id). */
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
  th: { title: "เกมฝึกใจให้สมอง", saving: "กำลังบันทึกคะแนน…", saveFail: "บันทึกคะแนนไม่สำเร็จ ลองใหม่อีกครั้ง" },
  en: { title: "Brain games", saving: "Saving score…", saveFail: "Couldn't save the score. Please try again" },
  zh: { title: "脑力游戏", saving: "正在保存分数…", saveFail: "分数保存失败，请重试" },
});

type Props = {
  /** Saves a finished round and returns a status line. */
  onSave: (run: GameRun) => Promise<{ ok: boolean; text: string }>;
  /** Shown instead of the games, e.g. when today's time limit is used up. */
  locked?: string | null;
  /** Static-game age group (g1…g6), from the learner's age. */
  age: Age;
};

export function GameHub({ onSave, locked, age }: Props) {
  const t = T[useLocale()];
  const [status, setStatus] = useState<string | null>(null);

  /** Saves a round; resolves to whether it was saved. */
  function report(row: EmbedRow) {
    const code = CODE[row.game_id as CardId];
    if (!code) return Promise.resolve(false);
    setStatus(t.saving);
    return onSave(fromEmbed(code, row)).then(
      (r) => (setStatus(r.text), r.ok),
      () => (setStatus(t.saveFail), false),
    );
  }

  if (locked) return <p className="rounded-xl bg-sun-tint px-4 py-6 text-center font-medium text-sun">{locked}</p>;
  return (
    <section className="grid gap-3">
      <EmbeddedGame path="index" age={age} title={t.title} onScore={report} />
      {status && <p className="hint text-center" role="status">{status}</p>}
    </section>
  );
}
