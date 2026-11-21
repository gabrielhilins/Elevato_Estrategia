"use client";

import { useEffect, useRef } from "react";
import { GlobePulse } from "@/components/ui/GlobePulse";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ONDE_CHEGAMOS_CONTENT } from "@/data/onde-chegamos";

export function OndeChegamos() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitRingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const section = sectionRef.current;
        const rings = orbitRingsRef.current;
        if (!section || !rings) return;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom < 0 || rect.top > vh) return;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        rings.style.transform = `translate3d(0, ${centerOffset * -22}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="onde-chegamos"
      aria-labelledby="onde-chegamos-heading"
      className="relative flex min-h-svh w-full scroll-mt-0 flex-col items-center justify-center overflow-x-clip bg-canvas-tint pt-[var(--section-y)] pb-24 sm:pb-28"
    >
      {/* Atmosfera sutil + Diagrama Orbital de 1px */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="dot-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_58%_58%_at_50%_54%,#000_22%,transparent_100%)] dark:opacity-35" />
        <div
          className="absolute left-1/2 top-[54%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 sm:h-[520px] sm:w-[520px] lg:h-[600px] lg:w-[600px]"
          style={{ background: "var(--glow-ambient)" }}
        />

        {/* Anéis orbitais concêntricos de 1px + linha de equador técnico com leve parallax */}
        <div
          ref={orbitRingsRef}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <span className="h-[520px] w-[520px] rounded-full border border-brand/15 sm:h-[680px] sm:w-[680px] lg:h-[780px] lg:w-[780px] dark:border-white/10" />
          <span className="absolute h-[660px] w-[660px] rounded-full border border-brand/10 sm:h-[860px] sm:w-[860px] lg:h-[980px] lg:w-[980px] dark:border-white/7" />
          <span className="absolute inset-x-0 mx-auto h-px max-w-[1180px] bg-gradient-to-r from-transparent via-brand/20 to-transparent dark:via-white/12" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho: Título + Subtítulo (abaixo do globo no mobile; acima no desktop) */}
        <header
          data-aos="fade-up"
          data-aos-duration="700"
          className="order-2 mt-7 flex flex-col items-center text-center sm:order-1 sm:mt-0"
        >
          <SectionTitle id="onde-chegamos-heading">
            {ONDE_CHEGAMOS_CONTENT.title}
          </SectionTitle>
          <p className="mt-2 font-sans text-[0.9375rem] font-light italic tracking-[0.01em] text-secondary sm:mt-2.5 sm:text-[1rem] lg:text-[1.0625rem]">
            Do Espírito Santo para o Mundo
          </p>
        </header>

        {/* Globo em rotação guiada */}
        <div
          data-aos="fade-up"
          data-aos-duration="750"
          data-aos-delay="80"
          className="relative order-1 flex w-full items-center justify-center sm:order-2 sm:mt-8 lg:mt-9"
        >
          <div className="relative w-[min(90vw,62svh,440px)] sm:w-[min(78vw,68svh,540px)] lg:w-[min(70vw,72svh,570px)]">
            <GlobePulse />
          </div>
        </div>
      </div>

      {/* Divisor Curvo Orbital na base (transição suave para S0 Canvas de FeedsClientes) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full overflow-hidden sm:h-20"
      >
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 96V24C480 88 960 88 1440 24V96H0Z"
            className="fill-canvas"
          />
          <path
            d="M0 24C480 88 960 88 1440 24"
            stroke="currentColor"
            strokeWidth="1"
            className="text-brand/25 dark:text-brand-accent/30"
          />
        </svg>
      </div>
    </section>
  );
}
