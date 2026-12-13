"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { scrollState } from "../motion/scrollState";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Photo = { src: string; w: number; h: number; caption: string };

const wide: Photo[] = [
  { src: "/images/opening/ribbon-family.jpg", w: 1800, h: 1071, caption: "Family and friends inside the new salon" },
  { src: "/images/opening/chenda-melam.jpg", w: 1800, h: 1011, caption: "Chenda melam to welcome everyone" },
];
const tall: Photo[] = [
  { src: "/images/opening/founders-with-guest.jpg", w: 1199, h: 1800, caption: "Rekha and Saranya with a guest" },
  { src: "/images/opening/with-guests.jpg", w: 1312, h: 1800, caption: "Celebrating with our guests" },
  { src: "/images/opening/chenda-drummer.jpg", w: 1199, h: 1800, caption: "The beat of the day" },
];
const all = [...wide, ...tall];

// rose and gold petals drifting down through the section
const petals = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 57 + 7) % 100}%`,
  size: 8 + ((i * 7) % 9),
  color: ["#e8b4b8", "#f1c9a9", "#f5b83d", "#d9667f"][i % 4],
}));

/**
 * Glimpses of the grand opening. The photos keep their full shape (nothing is cropped) in two
 * justified rows, open out with a wipe and a 3D tip as you scroll, and petals drift past.
 * Tap any photo to see it large; swipe or use the arrow keys to move through them.
 */
export default function OpeningDay() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef(0);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + all.length) % all.length)), []);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    scrollState.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      scrollState.lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, step]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".op-card").forEach((el, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%" }, delay: (i % 3) * 0.12 });
          tl.from(el, { y: 70, rotateX: 18, rotateY: i % 2 ? -8 : 8, transformPerspective: 1100, opacity: 0, duration: 1.3, ease: "expo.out" })
            .from(el.querySelector(".op-wipe"), { clipPath: "inset(100% 0 0 0)", duration: 1.2, ease: "expo.inOut" }, 0.05)
            .from(el.querySelector("img"), { scale: 1.25, duration: 1.8, ease: "power2.out" }, 0.1);
        });
        gsap.utils.toArray<HTMLElement>(".op-petal").forEach((el) => {
          const fall = gsap.utils.random(9, 17);
          gsap.fromTo(el, { top: "-5%", x: 0, rotate: 0 }, { top: "105%", x: gsap.utils.random(-90, 90), rotate: gsap.utils.random(180, 540), duration: fall, ease: "none", repeat: -1, delay: -gsap.utils.random(0, fall) });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const card = (p: Photo, i: number, className = "") => (
    <button
      key={p.src}
      onClick={() => setOpen(i)}
      aria-label={`View photo: ${p.caption}`}
      className={`op-card glass group relative block min-w-0 cursor-zoom-in rounded-[22px] p-1.5 text-left sm:rounded-[28px] sm:p-2 ${className}`}
      style={{ flex: `${p.w / p.h} 1 0%` }}
    >
      <span className="op-wipe relative block overflow-hidden rounded-[17px] sm:rounded-[22px]" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
        <Image src={p.src} alt={p.caption} fill loading="eager" sizes={p.w > p.h ? "(max-width: 768px) 100vw, 620px" : "(max-width: 768px) 75vw, 420px"} className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1b0f1f]/85 to-transparent px-4 pt-10 pb-3 text-[0.8rem] text-[#f6ece9] transition-all duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {p.caption}
        </span>
      </span>
    </button>
  );

  return (
    <section ref={root} id="opening" className="relative z-10 overflow-hidden bg-ink py-28 lg:py-40">
      <div className="blob top-[8%] left-[-8%] h-[36vw] w-[36vw] bg-[var(--blob-a)]" />
      <div className="blob right-[-10%] bottom-[6%] h-[34vw] w-[34vw] bg-[var(--blob-b)] [animation-delay:-7s]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
        {petals.map((p, i) => (
          <span key={i} className="op-petal absolute -top-6 opacity-70 motion-reduce:hidden" style={{ left: p.left, width: p.size, height: p.size * 1.4, background: p.color, borderRadius: "100% 0 100% 0" }} />
        ))}
      </div>

      <div className="wrap relative">
        <div className="text-center">
          <p className="eyebrow">12 December 2026</p>
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.8rem)]">
            The day we <em>opened our doors.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-silver/75">Drums, flowers, family and friends. A few glimpses from our grand opening. Tap a photo to see it large.</p>
        </div>

        <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-start md:gap-5">{wide.map((p, i) => card(p, i, "max-md:!flex-none"))}</div>
        <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-5 md:items-start md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {tall.map((p, i) => card(p, wide.length + i, "snap-center max-md:!flex-none max-md:w-[74vw]"))}
        </div>
        <p className="mt-6 text-center text-xs text-silver/45">Photography: Kochin Video Studio</p>
      </div>

      {open !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Opening day photo"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[rgba(12,6,15,0.95)] p-4 text-[#f6ece9] backdrop-blur-xl"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(d) > 50) step(d < 0 ? 1 : -1);
          }}
        >
          <div className="relative h-[76svh] w-full max-w-[1200px]">
            <Image key={all[open].src} src={all[open].src} alt={all[open].caption} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="mt-4 text-center text-sm">{all[open].caption}</p>
          <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => step(-1)} aria-label="Previous photo" className="h-11 w-11 rounded-full bg-white/10 text-xl hover:bg-white/20">
              ‹
            </button>
            <span className="min-w-[56px] text-center text-sm tabular-nums">
              {open + 1} / {all.length}
            </span>
            <button onClick={() => step(1)} aria-label="Next photo" className="h-11 w-11 rounded-full bg-white/10 text-xl hover:bg-white/20">
              ›
            </button>
            <button autoFocus onClick={() => setOpen(null)} className="h-11 rounded-full bg-white/10 px-5 text-sm hover:bg-white/20">
              Close
            </button>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}
