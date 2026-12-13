"use client";

import { useEffect, useRef } from "react";

export type SeasonName = "winter" | "summer" | "rainy" | "festive";

type P = { x: number; y: number; z: number; ph: number; sp: number };

// how many pieces each season draws on a wide screen (phones get about half)
const COUNT: Record<SeasonName, number> = { winter: 55, summer: 30, rainy: 150, festive: 42 };

/**
 * The weather over the whole page, chosen by the time of year:
 *  winter (Dec-Feb)  six-armed snowflakes that sway and turn as they fall
 *  summer (Mar-May)  a warm sun glow and yellow kanikkonna petals
 *  rainy  (Jun-Sep)  monsoon rain with ripples where it lands
 *  festive (Oct-Nov) lamp embers rising with a warm flicker
 * Colours adjust for day and night. Nothing moves if the visitor prefers reduced motion.
 */
/** One six-armed snowflake, drawn once and then stamped many times. */
function flake(color: string, glow: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const g = c.getContext("2d")!;
  g.translate(48, 48);
  g.strokeStyle = color;
  g.lineCap = "round";
  g.shadowColor = glow;
  g.shadowBlur = 6;
  for (let arm = 0; arm < 6; arm++) {
    g.lineWidth = 4.5;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -40);
    g.stroke();
    // two pairs of side branches on every arm
    g.lineWidth = 3.4;
    for (const [at, len] of [[18, 12], [30, 8]]) {
      g.beginPath();
      g.moveTo(-len * 0.8, -at - len * 0.7);
      g.lineTo(0, -at);
      g.lineTo(len * 0.8, -at - len * 0.7);
      g.stroke();
    }
    g.rotate(Math.PI / 3);
  }
  return c;
}

export default function Season() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const snowNight = flake("#f4f8ff", "rgba(190,215,255,0.9)");
    const snowDay = flake("#6f93cc", "rgba(140,175,230,0.55)");
    let season: SeasonName | "" = "";
    let parts: P[] = [];
    const ripples: { x: number; y: number; age: number }[] = [];
    let raf = 0;
    let last = 0;

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(48, time - last || 16) / 16; // steady speed on any screen
      last = time;
      const now = (document.documentElement.dataset.season || "winter") as SeasonName;
      const day = document.documentElement.dataset.theme === "day";
      if (now !== season) {
        season = now;
        ripples.length = 0;
        const n = Math.round(COUNT[now] * (innerWidth < 768 ? 0.5 : 1));
        parts = Array.from({ length: n }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          z: 0.35 + Math.random() * 0.65,
          ph: Math.random() * Math.PI * 2,
          sp: 0.6 + Math.random() * 0.8,
        }));
      }
      ctx.clearRect(0, 0, w, h);
      const t = time / 1000;

      if (season === "winter") {
        const sprite = day ? snowDay : snowNight;
        parts.forEach((p) => {
          // nearer flakes are bigger and fall faster; each sways and slowly turns as it drops
          p.y += p.z * p.sp * 0.75 * dt;
          p.x += Math.sin(t * p.sp * 0.8 + p.ph) * 0.55 * p.z * dt;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * w;
          }
          const size = 7 + p.z * p.z * 22;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.ph + t * 0.35 * (p.sp - 1));
          ctx.globalAlpha = 0.35 + p.z * 0.55;
          ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
          ctx.restore();
        });
      } else if (season === "summer") {
        // a breathing sun glow in the top corner
        const rad = Math.max(w, h) * (0.55 + 0.03 * Math.sin(t * 0.8));
        const g = ctx.createRadialGradient(w, 0, 0, w, 0, rad);
        g.addColorStop(0, day ? "rgba(255,190,70,0.30)" : "rgba(255,170,60,0.20)");
        g.addColorStop(1, "rgba(255,180,60,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        parts.forEach((p) => {
          p.y += p.z * p.sp * 1.1 * dt;
          p.x += (Math.sin(t * 0.9 + p.ph) * 0.9 + 0.25) * dt;
          if (p.y > h + 12 || p.x > w + 12) {
            p.y = -12;
            p.x = Math.random() * w;
          }
          const r = 3 + p.z * 4;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(t * p.sp + p.ph);
          ctx.scale(1, 0.55 + 0.4 * Math.abs(Math.sin(t * 2 * p.sp + p.ph)));
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = day ? "#e9a800" : "#ffd23f";
          ctx.beginPath();
          ctx.ellipse(0, 0, r, r * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      } else if (season === "rainy") {
        ctx.strokeStyle = day ? "#6f86b3" : "#b9ccf2";
        ctx.lineCap = "round";
        parts.forEach((p) => {
          const v = (9 + p.z * 9) * p.sp * dt;
          p.y += v;
          p.x -= v * 0.16;
          if (p.y > h) {
            if (p.z > 0.6 && ripples.length < 30) ripples.push({ x: p.x, y: h - 4 - Math.random() * 40, age: 0 });
            p.y = -30;
            p.x = Math.random() * (w * 1.2);
          }
          ctx.globalAlpha = 0.16 + p.z * 0.3;
          ctx.lineWidth = p.z * 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 3 * p.z, p.y - 18 * p.z);
          ctx.stroke();
        });
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.age += 0.035 * dt;
          if (r.age >= 1) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = (1 - r.age) * 0.5;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, 3 + r.age * 16, 1 + r.age * 4, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        parts.forEach((p, i) => {
          p.y -= p.z * p.sp * 0.7 * dt;
          p.x += Math.sin(t * p.sp + p.ph) * 0.4 * dt;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          const flicker = 0.55 + 0.45 * Math.sin(t * 5 * p.sp + p.ph);
          const r = 1.4 + p.z * 2.6;
          const color = i % 3 === 0 ? "255,110,80" : "255,184,60";
          ctx.fillStyle = `rgb(${color})`;
          ctx.globalAlpha = 0.18 * flicker;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.9 * flicker;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[44] h-full w-full" />;
}
