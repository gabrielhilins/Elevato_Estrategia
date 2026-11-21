import Image from "next/image";
import { FrameArrow } from "@/components/ui/FrameStrip";
import { SectionLockup } from "@/components/ui/SectionLockup";

export function Fundadores() {
  return (
    <section
      id="fundadores"
      aria-label="Fundadores da Elevato Estratégia"
      className="relative w-full overflow-x-clip bg-canvas py-[var(--section-y)]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Retrato vertical original em alta nitidez */}
          <div
            data-aos="fade-right"
            data-aos-duration="850"
            className="flex justify-center lg:col-span-5 lg:justify-start"
          >
            <div className="relative aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-[24px] border border-border-subtle bg-surface shadow-[0_20px_50px_-24px_rgba(8,8,10,0.2)] sm:max-w-[400px] lg:max-w-none dark:shadow-[0_26px_60px_-22px_rgba(0,0,0,0.72)]">
              <Image
                src="/img/fundadores/Retrato elegante dos fundadores.webp"
                alt="Palloma Spala e Ivan Boone, fundadores da Elevato Estratégia"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 400px, 480px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Nomes e subtítulo, ancorados por régua vertical e seta monumental em baixa opacidade */}
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            data-aos-duration="850"
            className="relative flex flex-col items-center py-6 text-center lg:col-span-7 lg:items-start lg:py-16 lg:pl-12 lg:text-left"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden w-px bg-gradient-to-b from-transparent via-border-strong to-transparent lg:block"
            />
            <FrameArrow className="pointer-events-none absolute -right-4 top-1/2 z-0 hidden h-[320px] w-[320px] -translate-y-1/2 text-brand opacity-[0.06] lg:block" />

            <SectionLockup label="Fundadores" className="relative z-10" />

            <h3 className="relative z-10 mt-5 text-[1.75rem] font-light leading-[1.12] tracking-[-0.03em] text-primary sm:text-[2.25rem] lg:text-[2.75rem]">
              Palloma Spala <span className="font-normal text-secondary">e</span>{" "}
              <em className="t-em">Ivan Boone</em>
            </h3>

            <p className="relative z-10 mt-3 text-[0.9375rem] font-normal tracking-[-0.005em] text-secondary sm:text-[1.0625rem]">
              Fundadores da Elevato Estratégia
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
