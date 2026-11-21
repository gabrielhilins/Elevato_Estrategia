"use client";

import { useEffect, useRef, useState } from "react";
import Grainient from "@/components/ui/Grainient";
import {
  RESULTADOS_CONTENT,
  RESULTADOS_GRAINIENT_COLORS,
  RESULTADOS_METRICS,
} from "@/data/resultados";

function formatPtBrNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function easeOutQuart(progress: number): number {
  return 1 - Math.pow(1 - progress, 4);
}

export function Resultados() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    RESULTADOS_METRICS.map(() => 0),
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let rafId: number | null = null;
    let activeInView = false;

    const cancelAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startCountUp = () => {
      cancelAnimation();
      setIsVisible(true);

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        setCounts(RESULTADOS_METRICS.map((metric) => metric.target));
        return;
      }

      setCounts(RESULTADOS_METRICS.map(() => 0));
      const startTime = performance.now();
      const maxDuration = Math.max(
        ...RESULTADOS_METRICS.map((metric) => metric.duration),
      );

      const tick = (now: number) => {
        const elapsed = now - startTime;

        setCounts(
          RESULTADOS_METRICS.map((metric) => {
            const progress = Math.min(elapsed / metric.duration, 1);
            return Math.round(metric.target * easeOutQuart(progress));
          }),
        );

        if (elapsed < maxDuration) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setCounts(RESULTADOS_METRICS.map((metric) => metric.target));
          rafId = null;
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const resetCountUp = () => {
      cancelAnimation();
      setIsVisible(false);
      setCounts(RESULTADOS_METRICS.map(() => 0));
    };

    if (typeof IntersectionObserver === "undefined") {
      rafId = window.requestAnimationFrame(startCountUp);
      return cancelAnimation;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.25 && !activeInView) {
          activeInView = true;
          startCountUp();
        } else if (!entry.isIntersecting && activeInView) {
          activeInView = false;
          resetCountUp();
        }
      },
      { threshold: [0, 0.25] },
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      cancelAnimation();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resultados"
      aria-labelledby="resultados-heading"
      className="relative flex min-h-screen w-full items-center overflow-hidden bridge-top bg-[var(--night-900)] py-20 text-[#F7F7F5] selection:bg-white selection:text-[var(--night-900)] sm:py-24 lg:py-28"
    >
      {/* Fundo interativo Grainient nas cores da Elevato (roxo em modo claro e escuro) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <Grainient
          colors={RESULTADOS_GRAINIENT_COLORS}
          angle={75}
          flow={0.85}
          silk={0.35}
          speed={0.85}
          grainAmount={0.07}
          grainSize={1.2}
          interactive
          clickSwirl
          lightMode={false}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Título em linha única (regular + bold) */}
        <h2
          id="resultados-heading"
          className={`whitespace-nowrap text-center font-display text-[clamp(2.85rem,11.5vw,7.5rem)] leading-[0.98] tracking-[-0.03em] text-[#F7F7F5] transition-[opacity,transform] duration-700 ease-[var(--ease-elevato)] motion-reduce:transform-none motion-reduce:transition-none sm:text-left ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="font-normal">{RESULTADOS_CONTENT.titlePrefix}</span>{" "}
          <span className="font-bold">{RESULTADOS_CONTENT.titleSuffix}</span>
        </h2>

        {/* Métricas com efeito count up */}
        <ul
          className={`mt-10 flex flex-col items-center gap-9 transition-[opacity,transform] delay-100 duration-700 ease-[var(--ease-elevato)] motion-reduce:transform-none motion-reduce:transition-none sm:mt-12 sm:flex-row sm:flex-wrap sm:items-start sm:gap-x-12 sm:gap-y-10 lg:mt-14 lg:gap-x-14 xl:gap-x-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {RESULTADOS_METRICS.map((metric, index) => (
            <li key={metric.id} className="flex flex-col items-center sm:items-start">
              <span className="sr-only">{metric.srText}</span>
              <span
                aria-hidden="true"
                className="relative inline-block font-display text-[3rem] font-bold leading-none tracking-[-0.03em] text-[#F7F7F5] tabular-nums sm:text-[3.75rem] lg:text-[4.5rem] xl:text-[5.25rem]"
              >
                <span className="invisible">
                  + {formatPtBrNumber(metric.target)}
                </span>
                <span className="absolute left-0 top-0 whitespace-nowrap">
                  + {formatPtBrNumber(counts[index])}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="mt-2 font-sans text-[1.125rem] font-medium tracking-[-0.01em] text-white/90 sm:mt-3 sm:text-[1.25rem] lg:text-[1.375rem]"
              >
                {metric.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Texto de apoio */}
        <p
          className={`mx-auto mt-10 max-w-[58ch] border-t border-white/20 pt-7 text-justify font-sans text-[0.875rem] leading-[1.6] text-white/90 transition-[opacity,transform] delay-200 duration-700 ease-[var(--ease-elevato)] motion-reduce:transform-none motion-reduce:transition-none sm:mx-0 sm:text-left sm:pt-8 sm:text-[1.25rem] lg:mt-14 lg:text-[1.4375rem] xl:text-[1.5rem] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="block">{RESULTADOS_CONTENT.supportText}</span>
          <strong className="mt-2 block text-center font-semibold text-[#F7F7F5] sm:text-left">
            {RESULTADOS_CONTENT.supportHighlight}
          </strong>
        </p>
      </div>
    </section>
  );
}
