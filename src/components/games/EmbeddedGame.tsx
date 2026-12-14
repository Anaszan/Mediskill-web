"use client";

import { useEffect, useRef, useState } from "react";

/** The row public/brain-gym/js/save.js sends when a round ends. */
export type EmbedRow = { score: number; max_score: number; duration_sec: number };

type Props = {
  /** File name in public/brain-gym/games, without .html. */
  page: string;
  /** Static-game age group, g1…g6. */
  age: string;
  title: string;
  /** Saves a finished round. Omit to play without saving (the game then hides its "saved" note). */
  onScore?: (row: EmbedRow) => Promise<boolean>;
};

/** A static brain-gym game in an iframe on the page. With ?embed, js/save.js hides the game's own header and age
    chips, posts its height so the frame grows with it, and (embed=save) posts each score here to be saved. */
export function EmbeddedGame({ page, age, title, onScore }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const win = frame.current?.contentWindow;
      // Only this frame, same origin: anything else could post a fake score.
      if (!win || e.source !== win || e.origin !== location.origin) return;
      const d = e.data;
      if (d?.type === "meditskill:height" && typeof d.h === "number") setHeight(Math.min(Math.max(d.h, 400), 4000));
      if (d?.type === "meditskill:score" && onScore) {
        const reply = (ok: boolean) => win.postMessage({ type: "meditskill:saved", id: d.id, ok }, location.origin);
        onScore(d.row as EmbedRow).then(reply, () => reply(false));
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onScore]);

  return (
    <iframe
      ref={frame}
      src={`/brain-gym/games/${page}.html?age=${age}&embed=${onScore ? "save" : "1"}`}
      title={title}
      className="w-full rounded-2xl border-0"
      style={{ height }}
    />
  );
}
