"use client";

import { useSyncExternalStore } from "react";
import type { SeasonName } from "./Season";

const order: SeasonName[] = ["winter", "summer", "rainy", "festive"];
const label: Record<SeasonName, string> = {
  winter: "❄︎ Winter chill",
  summer: "✿ Summer bloom",
  rainy: "☂︎ Monsoon mood",
  festive: "✦ Festive glow",
};

const subscribe = (cb: () => void) => {
  window.addEventListener("seasonchange", cb);
  return () => window.removeEventListener("seasonchange", cb);
};
const current = () => (document.documentElement.dataset.season || "winter") as SeasonName;

/** Names the season on screen. Tapping it previews the next one until the page is reloaded. */
export default function SeasonBadge() {
  const season = useSyncExternalStore(subscribe, current, () => "winter" as SeasonName);
  const next = () => {
    document.documentElement.dataset.season = order[(order.indexOf(season) + 1) % order.length];
    window.dispatchEvent(new Event("seasonchange"));
  };

  return (
    <button onClick={next} title="Tap to see the other seasons" className="glass rounded-full px-4 py-2 text-[0.78rem] tracking-[0.08em] text-silver transition-transform duration-300 hover:scale-105">
      {label[season]} <span className="text-silver/60">· tap to change</span>
    </button>
  );
}
