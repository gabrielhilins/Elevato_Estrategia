"use client";

import { GlobePulse } from "@/components/ui/GlobePulse";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ONDE_CHEGAMOS_CONTENT } from "@/data/onde-chegamos";

export function OndeChegamos() {
  return (
    <section
      id="onde-chegamos"
      aria-labelledby="onde-chegamos-heading"
      className="relative flex min-h-svh w-full scroll-mt-0 items-center justify-center overflow-x-clip bg-canvas-alt py-[var(--section-y)]"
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 sm:px-8 lg:px-10">
        {/* Título (abaixo do globo no mobile; acima no desktop) */}
        <SectionTitle
          id="onde-chegamos-heading"
          data-aos="fade-up"
          data-aos-duration="700"
          className="order-2 mt-7 text-center sm:order-1 sm:mt-0"
        >
          {ONDE_CHEGAMOS_CONTENT.title}
        </SectionTitle>

        {/* Globo em rotação guiada: começa aproximado no Sudeste → afasta → EUA → Portugal */}
        <div
          data-aos="fade-up"
          data-aos-duration="750"
          data-aos-delay="80"
          className="relative order-1 w-[min(90vw,62svh,440px)] sm:order-2 sm:mt-8 sm:w-[min(78vw,68svh,540px)] lg:mt-9 lg:w-[min(70vw,72svh,570px)]"
        >
          <GlobePulse />
        </div>

        {/* Metadados editoriais nas laterais do globo (apenas desktop) */}
        <dl className="absolute bottom-0 left-10 order-3 hidden max-w-[16rem] lg:block">
          <dt className="t-meta text-muted">Origem</dt>
          <dd className="mt-2 text-[0.9375rem] font-medium leading-snug tracking-[-0.01em] text-primary">
            Vitória, ES
            <span className="tnum mt-1 block text-[0.8125rem] font-normal text-secondary">
              -20.320446, -40.336963
            </span>
          </dd>
        </dl>
        <dl className="absolute bottom-0 right-10 order-3 hidden max-w-[16rem] text-right lg:block">
          <dt className="t-meta text-muted">Alcance</dt>
          <dd className="mt-2 text-[0.9375rem] font-medium leading-snug tracking-[-0.01em] text-primary">
            Brasil · EUA · Portugal
          </dd>
        </dl>
      </div>
    </section>
  );
}
