"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

function useTimeLeft(target: string) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

/** One digit that rolls down into place whenever its value changes. */
function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.62em] overflow-hidden text-center align-top leading-none">
      <span key={value} className="absolute inset-0 animate-[digit-in_0.55s_cubic-bezier(0.2,0.9,0.2,1)_both]">
        {value}
      </span>
    </span>
  );
}

function Unit({ value, label, compact }: { value: number; label: string; compact?: boolean }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className={`glass flex flex-col items-center rounded-2xl ${compact ? "min-w-[58px] px-2 py-2" : "min-w-[66px] px-3 py-2"}`}>
      <span className={`font-serif tabular-nums text-silver ${compact ? "text-[1.7rem]" : "text-[1.9rem]"}`}>
        {text.split("").map((c, i) => (
          <Digit key={i} value={c} />
        ))}
      </span>
      <span className="mt-1 text-[0.55rem] font-medium tracking-[0.25em] text-rose uppercase">{label}</span>
    </div>
  );
}

/**
 * Live countdown to the grand opening: days, hours, minutes and seconds in glass tiles,
 * each digit rolling in as it changes. Once the time arrives it says the salon is open.
 */
export default function OpeningCountdown({ target, compact }: { target: string; compact?: boolean }) {
  const left = useTimeLeft(target);
  if (left === null) return null;

  if (left === 0) {
    // After the opening: show whether the salon is open right now, in India time
    const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
    const open = hour >= site.openHour && hour < site.closeHour;
    return (
      <div className={`flex items-center gap-4 ${compact ? "panel-solid flex-col rounded-3xl px-6 py-4" : ""}`}>
        <span
          className={`flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${open ? "bg-[#1f7a4d] text-white" : "bg-[#f1c9a9] text-[#2a1530]"}`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${open ? "animate-pulse bg-[#8dffc0]" : "bg-[#8a4a2a]"}`} />
          {open ? "Open now" : "Closed now"}
        </span>
        <span className={compact ? "text-center" : "text-left"}>
          <span className="block font-medium text-silver">{site.hours[0].time}</span>
          <span className="block text-xs text-silver/80">All days · {open ? "Walk in or book" : "Book for your visit"}</span>
        </span>
      </div>
    );
  }

  const s = Math.floor(left / 1000);
  const units = [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hours" },
    { v: Math.floor((s % 3600) / 60), l: "Mins" },
    { v: s % 60, l: "Secs" },
  ];

  return (
    <div className={`flex items-center ${compact ? "flex-col gap-3" : "gap-4"}`}>
      <div className={compact ? "text-center" : "text-right"}>
        <p className="text-[0.6rem] font-medium tracking-[0.32em] text-rose uppercase">Grand opening</p>
        <p className="mt-0.5 font-serif text-lg text-silver">Sat, 12 December</p>
      </div>
      <div className="flex gap-2" role="timer" aria-label={`${units[0].v} days, ${units[1].v} hours and ${units[2].v} minutes until the grand opening`}>
        {units.map((u) => (
          <Unit key={u.l} value={u.v} label={u.l} compact={compact} />
        ))}
      </div>
    </div>
  );
}
