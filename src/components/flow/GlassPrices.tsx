"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "../icons";
import { serviceMenu, type ServiceKey } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The service menu (no prices). Tabs for Hair, Skin, Beauty, Nails and Men; switching tabs
 * flips the glass cards up in a staggered 3D wave. Tapping a card on the services ring
 * opens the matching tab.
 */
export default function ServiceMenu() {
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<ServiceKey>("hair");
  const first = useRef(true);
  const current = serviceMenu.find((g) => g.key === tab) ?? serviceMenu[0];

  useEffect(() => {
    const open = (e: Event) => setTab((e as CustomEvent<ServiceKey>).detail);
    window.addEventListener("menu-tab", open);
    return () => window.removeEventListener("menu-tab", open);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // the first wave waits until the menu scrolls into view; later ones play at once
        const scrollTrigger = first.current ? { trigger: ".sm-grid", start: "top 85%" } : undefined;
        gsap.from(".sm-card", { y: 60, rotateX: 22, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1, ease: "expo.out", stagger: 0.07, scrollTrigger });
        gsap.from(".sm-cover", { clipPath: "inset(0 100% 0 0 round 28px)", duration: 1.1, ease: "expo.inOut", scrollTrigger: first.current ? { trigger: ".sm-cover", start: "top 85%" } : undefined });
      });
      // the menu's height changes with the tab, so later scroll effects need re-measuring
      if (!first.current) ScrollTrigger.refresh();
      first.current = false;
    },
    { scope: root, dependencies: [tab], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="menu" className="relative z-10 overflow-hidden bg-ink-2 py-28 lg:py-40">
      <div className="blob top-[5%] right-[5%] h-[34vw] w-[34vw] bg-[var(--blob-b)]" />
      <div className="blob bottom-[5%] left-[0%] h-[30vw] w-[30vw] bg-[var(--blob-c)] opacity-30 [animation-delay:-5s]" />

      <div className="wrap relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Service menu</p>
            <h2 className="display mt-5 text-[clamp(2.8rem,5.6vw,5.4rem)]">
              Everything we do, <em>for you.</em>
            </h2>
          </div>
          <p className="max-w-[340px] text-silver/65">Choose a category to see the full list. Ask us for the price when you book.</p>
        </div>

        <div role="tablist" aria-label="Service categories" className="glass mt-12 flex w-full gap-1 overflow-x-auto rounded-full p-1.5 sm:w-fit">
          {serviceMenu.map((g) => (
            <button
              key={g.key}
              role="tab"
              aria-selected={tab === g.key}
              aria-controls="menu-panel"
              onClick={() => setTab(g.key)}
              className={`relative flex-1 shrink-0 rounded-full px-4 py-2.5 text-[0.9rem] whitespace-nowrap transition-all duration-300 sm:px-7 ${
                tab === g.key ? "bg-gradient-to-r from-[#e8b4b8] via-[#f1c9a9] to-[#d9a27e] font-medium text-[#2a1530]" : "text-silver/70 hover:text-silver"
              }`}
            >
              {g.group}
            </button>
          ))}
        </div>

        <div id="menu-panel" role="tabpanel" className="mt-8 grid items-start gap-6 lg:grid-cols-[320px_1fr]">
          <div className="sm-cover relative h-48 overflow-hidden rounded-[28px] lg:sticky lg:top-28 lg:h-[440px]">
            <Image key={current.img} src={current.img} alt="" fill sizes="(max-width: 1024px) 100vw, 320px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1b0f1f]/85 via-[#1b0f1f]/10 to-transparent" />
            <div className="absolute bottom-6 left-7 text-[#f6ece9]">
              <h3 className="font-serif text-4xl">{current.group}</h3>
              <p className="mt-1 text-[0.65rem] tracking-[0.3em] uppercase opacity-80">{current.note}</p>
            </div>
          </div>

          <div key={tab} className="sm-grid columns-1 gap-4 sm:columns-2">
            {current.sections.map((sec) => (
              <article key={sec.title} className="sm-card glass mb-4 break-inside-avoid rounded-[26px] p-6">
                <h4 className="font-serif text-xl">{sec.title}</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {sec.items.map((name) => (
                    <li key={name} className="rounded-full border border-line px-3.5 py-1.5 text-[0.85rem] text-silver/85 transition-colors duration-300 hover:border-rose hover:text-silver">
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#book" className="btn btn-solid">
            Book an appointment <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
