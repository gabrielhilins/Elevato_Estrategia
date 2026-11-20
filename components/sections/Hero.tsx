"use client";

import { useEffect, useState } from "react";
import { FiArrowDown } from "react-icons/fi";
import { ReactTyped } from "react-typed";
import GradientText from "@/components/ui/GradientText";
import { RidgelineMountains } from "@/components/ui/RidgelineMountains";

export function Hero() {
  const [titleStep, setTitleStep] = useState<0 | 1 | 2 | 3>(0);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [supportVisible, setSupportVisible] = useState(false);
  const [actionsVisible, setActionsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => {
        setTitleStep(3);
        setSubtitleVisible(true);
        setSupportVisible(true);
        setActionsVisible(true);
        (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady = true;
        window.dispatchEvent(new CustomEvent("elevato:hero-ready"));
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const revealActionsAndVideos = () => {
    setActionsVisible(true);
    window.setTimeout(() => {
      (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady = true;
      window.dispatchEvent(new CustomEvent("elevato:hero-ready"));
    }, 120);
  };

  return (
    <section
      id="hero"
      aria-label="Apresentação Elevato Estratégia"
      className="relative z-10 w-full overflow-hidden bg-canvas pt-[116px] pb-[168px] sm:pt-[132px] sm:pb-[192px] lg:pt-[140px] lg:pb-[210px] xl:pt-[152px] xl:pb-[218px]"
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
      <div className="relative z-20 mx-auto flex max-w-[1280px] flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Headline Principal (H1) — Digitação sequencial preservando GradientText */}
        <h1 className="min-h-[2.2em] w-full font-display text-[clamp(2.25rem,10vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.035em] text-primary sm:min-h-[1.15em] sm:whitespace-nowrap sm:text-[clamp(2.1rem,5.4vw,4.5rem)] sm:leading-[1.08]">
          {titleStep === 0 ? (
            <ReactTyped
              strings={["O "]}
              typeSpeed={16}
              showCursor={false}
              onComplete={() => setTitleStep(1)}
            />
          ) : (
            "O "
          )}
          {titleStep >= 1 && (
            <GradientText
              colors={["#C526FF", "#8A3FFC", "#6C2BFF", "#C526FF"]}
              animationSpeed={6}
              variant="flow"
              glow={0}
              className="inline-block"
            >
              {titleStep === 1 ? (
                <ReactTyped
                  strings={["próximo nível"]}
                  typeSpeed={16}
                  showCursor={false}
                  onComplete={() => setTitleStep(2)}
                />
              ) : (
                "próximo nível"
              )}
            </GradientText>
          )}
          {titleStep >= 2 && (
            <>
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>
              {titleStep === 2 ? (
                <ReactTyped
                  strings={["começa aqui."]}
                  typeSpeed={16}
                  showCursor={false}
                  onComplete={() => {
                    setTitleStep(3);
                    setSubtitleVisible(true);
                  }}
                />
              ) : (
                "começa aqui."
              )}
            </>
          )}
        </h1>

        {/* Subtítulo — Espaço reservado para manter a montanha fixa; surge e digita após o H1 */}
        <div
          className={`w-full transition-[opacity,transform] duration-700 ease-[var(--ease-elevato)] ${
            subtitleVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}
        >
          <p className="relative mt-3 font-display text-[0.9375rem] font-medium leading-[1.35] tracking-[-0.015em] text-primary/90 sm:mt-4 sm:text-[1.25rem] md:text-[1.35rem] lg:text-[1.5rem]">
            <span aria-hidden="true" className="invisible">
              Marketing, posicionamento e performance.
            </span>
            {subtitleVisible && (
              <span className="absolute inset-0">
                <ReactTyped
                  strings={["Marketing, posicionamento e performance."]}
                  typeSpeed={12}
                  showCursor={false}
                  onComplete={() => setSupportVisible(true)}
                />
              </span>
            )}
          </p>
        </div>

        {/* Texto de apoio — Espaço reservado; surge e digita após o subtítulo */}
        <div
          className={`flex w-full justify-center transition-[opacity,transform] duration-700 ease-[var(--ease-elevato)] ${
            supportVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-3 opacity-0"
          }`}
        >
          <p className="relative mt-2 max-w-[300px] font-sans text-[0.71875rem] leading-[1.55] text-secondary sm:mt-2.5 sm:max-w-[540px] sm:text-[0.8125rem] md:max-w-[660px] md:text-[0.875rem] lg:max-w-none lg:whitespace-nowrap lg:text-[0.9375rem]">
            <span aria-hidden="true" className="invisible">
              Referência em produção de conteúdo para as redes sociais de empresas de diversos segmentos.
            </span>
            {supportVisible && (
              <span className="absolute inset-0 lg:whitespace-nowrap">
                <ReactTyped
                  strings={[
                    "Referência em produção de conteúdo para as redes sociais de empresas de diversos segmentos.",
                  ]}
                  typeSpeed={2}
                  showCursor={false}
                  onComplete={revealActionsAndVideos}
                />
              </span>
            )}
          </p>
        </div>

        {/* Botão indicador de rolagem — Espaço reservado; surge junto com os Vídeos após toda a copy */}
        <div
          className={`w-full transition-[opacity,transform,filter] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            actionsVisible
              ? "translate-y-0 opacity-100 blur-0"
              : "pointer-events-none translate-y-6 opacity-0 blur-[3px]"
          }`}
        >
          <div className="mt-7 flex w-full items-center justify-center sm:mt-8">
            <a
              href="#videos"
              className="liquid-glass group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-[13.5px] font-medium leading-none tracking-[-0.01em] text-secondary transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:border-[var(--glass-border-hover)] hover:text-primary hover:shadow-[0_8px_24px_-6px_rgba(108,43,255,0.22)] sm:text-[14.5px]"
            >
              <span>conheça mais sobre a agência</span>
              <FiArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 text-brand transition-transform duration-300 group-hover:translate-y-0.5 dark:text-brand-lilac"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
