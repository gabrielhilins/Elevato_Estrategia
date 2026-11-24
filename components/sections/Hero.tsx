"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import GradientText from "@/components/ui/GradientText";
import { RidgelineMountains } from "@/components/ui/RidgelineMountains";

export function Hero() {
  const [entered, setEntered] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const markHeroReady = () => {
      setEntered(true);
      (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady = true;
      window.dispatchEvent(new CustomEvent("elevato:hero-ready"));
    };

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReduced ||
      (window as Window & { __elevatoPreloaderDone?: boolean }).__elevatoPreloaderDone
    ) {
      const id = window.requestAnimationFrame(markHeroReady);
      let scrollRafId = 0;
      const onScroll = () => {
        if (scrollRafId) return;
        scrollRafId = window.requestAnimationFrame(() => {
          scrollRafId = 0;
          const el = contentRef.current;
          if (!el) return;
          const y = Math.min(window.scrollY, 520);
          el.style.transform = `translate3d(0, ${y * 0.11}px, 0)`;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.cancelAnimationFrame(id);
        window.removeEventListener("scroll", onScroll);
        if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      };
    }

    const onPreloaderReveal = () => {
      window.removeEventListener("elevato:preloader-reveal", onPreloaderReveal);
      window.requestAnimationFrame(markHeroReady);
    };
    window.addEventListener("elevato:preloader-reveal", onPreloaderReveal, {
      once: true,
    });

    const fallbackTimer = window.setTimeout(() => {
      window.removeEventListener("elevato:preloader-reveal", onPreloaderReveal);
      markHeroReady();
    }, 16500);

    let scrollRafId = 0;
    const onScroll = () => {
      if (scrollRafId) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        const el = contentRef.current;
        if (!el) return;
        const y = Math.min(window.scrollY, 520);
        el.style.transform = `translate3d(0, ${y * 0.11}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("elevato:preloader-reveal", onPreloaderReveal);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("scroll", onScroll);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
    };
  }, []);

  const subtleSettleBase =
    "transition-transform duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none";
  const subtleSettleState = entered
    ? "translate-y-0 scale-100"
    : "translate-y-2.5 scale-[0.988]";

  return (
    <section
      id="hero"
      aria-label="Apresentação Elevato Estratégia"
      className="relative z-10 w-full overflow-hidden bg-canvas pt-[116px] pb-[196px] sm:pt-[132px] sm:pb-[224px] lg:pt-[140px] lg:pb-[244px] xl:pt-[152px] xl:pb-[256px]"
    >
      {/* ==================== CAMADA ATMOSFÉRICA & MONTANHAS ==================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Linhas editoriais verticais inspiradas nas peças oficiais da Elevato */}
        <div className="mx-auto flex h-full max-w-[1240px] justify-end px-5 sm:px-8 lg:px-10">
          <div className="hidden h-full grid-cols-5 gap-8 opacity-45 sm:grid dark:opacity-25">
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
          </div>
        </div>

        {/* Montanhas procedurais em dither (Light e Dark Mode sincronizados) */}
        <div className="absolute inset-x-0 bottom-0 h-[72%] sm:h-[78%] lg:h-[82%]">
          <RidgelineMountains
            seed={17}
            ridges={6}
            pixel={2}
            mist={0.78}
            drift={0.9}
            radius={150}
            interactive
            staticOnly
          />
          {/* Integração orgânica do céu com o canvas */}
          <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-canvas via-canvas/75 to-transparent" />
          {/* Névoa suave na base para transição fluida com a seção abaixo */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas via-canvas/40 to-transparent sm:h-36" />
        </div>

        {/* Fundo Grid Quadriculado em toda a área de fundo */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,10,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,8,10,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_92%_78%_at_50%_28%,#000_45%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(247,247,245,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,247,245,0.055)_1px,transparent_1px)]"
        />
      </div>

      {/* ==================== CONTEÚDO PRINCIPAL DO HERO ==================== */}
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex max-w-[1280px] flex-col items-center px-4 text-center will-change-transform sm:px-6 lg:px-8"
      >
        {/* Headline Principal (H1) — Sempre visível (sem opacity-0), com micro-assentamento sutil ao abrir o Preloader */}
        <h1
          className={`min-h-[2.2em] w-full font-display text-[clamp(2.25rem,10vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-primary sm:min-h-[1.15em] sm:whitespace-nowrap sm:text-[clamp(2.1rem,5.4vw,4.5rem)] sm:leading-[1.08] ${subtleSettleBase} ${subtleSettleState}`}
        >
          O{" "}
          <GradientText
            colors={["#C526FF", "#8A3FFC", "#6C2BFF", "#C526FF"]}
            animationSpeed={6}
            variant="flow"
            glow={0}
            className="inline-block"
          >
            próximo
          </GradientText>{" "}
          <GradientText
            colors={["#C526FF", "#8A3FFC", "#6C2BFF", "#C526FF"]}
            animationSpeed={6}
            variant="flow"
            glow={0}
            className="inline-block"
          >
            nível
          </GradientText>
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          começa aqui.
        </h1>

        {/* Subtítulo */}
        <div
          style={{ transitionDelay: entered ? "55ms" : "0ms" }}
          className={`w-full ${subtleSettleBase} ${subtleSettleState}`}
        >
          <p className="relative mt-3 font-display text-[0.9375rem] font-medium leading-[1.35] tracking-[-0.015em] text-primary/90 sm:mt-4 sm:text-[1.25rem] md:text-[1.35rem] lg:text-[1.5rem]">
            Marketing, posicionamento e performance.
          </p>
        </div>

        {/* Texto de apoio */}
        <div
          style={{ transitionDelay: entered ? "105ms" : "0ms" }}
          className={`flex w-full justify-center ${subtleSettleBase} ${subtleSettleState}`}
        >
          <p className="relative mt-2 max-w-[270px] font-sans text-[0.75rem] leading-[1.55] text-secondary sm:mt-2.5 sm:max-w-[540px] sm:text-[0.8125rem] md:max-w-[660px] md:text-[0.875rem] lg:max-w-none lg:whitespace-nowrap lg:text-[0.9375rem]">
            Referência em produção de conteúdo para as redes sociais de empresas de diversos segmentos.
          </p>
        </div>

        {/* Ação principal */}
        <div
          style={{ transitionDelay: entered ? "150ms" : "0ms" }}
          className={`w-full ${subtleSettleBase} ${subtleSettleState}`}
        >
          <div className="mt-7 flex w-full items-center justify-center sm:mt-8">
            <Link
              href="/contato"
              className="group relative inline-flex min-h-[46px] items-center justify-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(135deg,#C526FF_0%,#8A3FFC_48%,#6C2BFF_100%)] py-2 pl-6 pr-2.5 text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-white shadow-[0_14px_34px_-8px_rgba(138,63,252,0.55),0_0_24px_-6px_rgba(197,38,255,0.45)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-8px_rgba(138,63,252,0.72),0_0_32px_-4px_rgba(197,38,255,0.6)] active:scale-[0.98] sm:min-h-[48px] sm:pl-7 sm:pr-3 sm:text-[15.5px]"
            >
              <span>Quero saber mais informações</span>
              <span
                aria-hidden="true"
                className="relative grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-[#6C2BFF] shadow-sm sm:h-[30px] sm:w-[30px]"
              >
                <FiArrowUpRight
                  strokeWidth={2.5}
                  className="h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]"
                />
                <FiArrowUpRight
                  strokeWidth={2.5}
                  className="absolute h-4 w-4 -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:delay-100"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
