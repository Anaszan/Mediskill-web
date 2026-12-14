"use client";

import { dict } from "@/lib/i18n";
import { useLocale } from "../LocaleProvider";
import { EmbeddedGame } from "./EmbeddedGame";

const T = dict({
  th: { title: "เกมฝึกสมอง" },
  en: { title: "Brain games" },
  zh: { title: "脑力游戏" },
});

/** Public /games: the MeditSkillGame hub (public/brain-gym/index.html) as it looks there, with its own age chips,
    cards and effects. Scores are not saved here; /app/games shows the same hub and saves them (GameHub). */
export function BrainGym() {
  const t = T[useLocale()];
  return (
    <section className="py-12 md:py-16">
      <h1 className="sr-only">{t.title}</h1>
      <EmbeddedGame path="index" age="g5" title={t.title} />
    </section>
  );
}
