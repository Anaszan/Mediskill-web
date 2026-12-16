"use client";

import { useEffect, useRef, useState } from "react";

/** The row public/brain-gym/js/save.js sends when a round ends; game_id is the static game's id (e.g. "spot"). */
export type EmbedRow = { game_id: string; score: number; max_score: number; duration_sec: number };

type Props = {
  /** Page in public/brain-gym without .html: "index" (the game hub) or "games/<id>". */
  path: string;
  /** Static-game age group, g1…g6. */
  age: string;
  title: string;
  /** Saves a finished round. Omit to play without saving (the games then hide their "saved" note). */
  onScore?: (row: EmbedRow) => Promise<boolean>;
};

/** A static brain-gym page in an iframe. With ?embed, js/save.js posts its height so the frame grows with it,
    and (embed=save) posts each score here to be saved. */
export function EmbeddedGame({ path, age, title, onScore }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const win = frame.current?.contentWindow;
      // Only this frame, same origin: anything else could post a fake score.
      if (!win || e.source !== win || e.origin !== location.origin) return;
      const d = e.data;
      if (d?.type === "meditskill:height" && typeof d.h === "number") setHeight(Math.min(Math.max(d.h, 400), 6000));
      if (d?.type === "meditskill:score" && onScore) {
        const reply = (ok: boolean) => win.postMessage({ type: "meditskill:saved", id: d.id, ok }, location.origin);
        onScore(d.row as EmbedRow).then(reply, () => reply(false));
      }
    }
    window.addEventListener("message", onMessage);
    // The frame can finish loading (and post its height) before this listener exists, leaving it stuck at 640px: measure it once now.
    const doc = frame.current?.contentDocument;
    if (doc?.readyState === "complete") setHeight(Math.min(Math.max(doc.documentElement.scrollHeight, 400), 6000));
    return () => window.removeEventListener("message", onMessage);
  }, [onScore]);

  return (
    <iframe
      ref={frame}
      src={`/brain-gym/${path}.html?age=${age}&embed=${onScore ? "save" : "1"}`}
      title={title}
      className="w-full scroll-mt-24 rounded-2xl border-0"
      style={{ height }}
      // Moving to another page inside the frame keeps the parent's scroll; bring the frame's top back into view.
      onLoad={(e) => {
        if (e.currentTarget.getBoundingClientRect().top < 0) e.currentTarget.scrollIntoView({ block: "start" });
      }}
    />
  );
}
