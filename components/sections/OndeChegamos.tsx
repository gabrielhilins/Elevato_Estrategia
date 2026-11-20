"use client";

import { GlobePulse } from "@/components/ui/GlobePulse";
import { ONDE_CHEGAMOS_CONTENT } from "@/data/onde-chegamos";

export function OndeChegamos() {
  return (
    <section
      id="onde-chegamos"
      aria-labelledby="onde-chegamos-heading"
      className="relative flex min-h-svh w-full scroll-mt-0 items-center justify-center overflow-x-clip border-b border-border-subtle bg-canvas py-14 sm:py-16"
    >
      {/* Atmosfera sutil da marca Elevato */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="dot-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_58%_58%_at_50%_54%,#000_22%,transparent_100%)] dark:opacity-35" />
        <div
          className="absolute left-1/2 top-[54%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl sm:h-[520px] sm:w-[520px] lg:h-[600px] lg:w-[600px]"
          style={{ background: "var(--glow-ambient)" }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center px-5 sm:px-8 lg:px-10">
        {/* Título monumental minimalista (abaixo do globo no mobile; acima no desktop) */}
        <h2
          id="onde-chegamos-heading"
          data-aos="fade-down"
          className="order-2 mt-7 text-center font-display text-[2.25rem] font-bold uppercase leading-[0.98] tracking-[0.08em] text-primary sm:order-1 sm:mt-0 sm:text-[3.5rem] sm:tracking-[0.1em] lg:text-[4.25rem] lg:tracking-[0.12em]"
        >
          {ONDE_CHEGAMOS_CONTENT.title}
        </h2>

        {/* Globo em rotação guiada: começa aproximado no Sudeste → afasta → EUA → Portugal */}
        <div
          data-aos="zoom-in"
          data-aos-duration="950"
          data-aos-delay="120"
          className="relative order-1 w-[min(90vw,62svh,440px)] sm:order-2 sm:mt-8 sm:w-[min(78vw,68svh,540px)] lg:mt-9 lg:w-[min(70vw,72svh,570px)]"
        >
          <GlobePulse />
        </div>
      </div>
    </section>
  );
}
