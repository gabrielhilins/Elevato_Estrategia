"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import GradientText from "@/components/ui/GradientText";
import { RidgelineMountains } from "@/components/ui/RidgelineMountains";

interface SmoothTypedTextProps {
  text: string;
  startDelayMs: number;
  stepMs: number;
  active: boolean;
  instant?: boolean;
}

function tokenizeWithOffsets(text: string): Array<{
  token: string;
  isSpace: boolean;
  startIdx: number;
}> {
  const parts = text.split(/(\s+)/);
  const result: Array<{ token: string; isSpace: boolean; startIdx: number }> = [];
  let offset = 0;

  for (const token of parts) {
    if (!token) continue;
    result.push({
      token,
      isSpace: /^\s+$/.test(token),
      startIdx: offset,
    });
    offset += token.length;
  }

  return result;
}

function SmoothTypedText({
  text,
  startDelayMs,
  stepMs,
  active,
  instant = false,
}: SmoothTypedTextProps) {
  if (instant) {
    return <>{text}</>;
  }

  if (!active) {
    return (
      <>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="opacity-0">
          {text}
        </span>
      </>
    );
  }

  const tokens = tokenizeWithOffsets(text);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map(({ token, isSpace, startIdx }, tokenIdx) => {
          if (isSpace) {
            return <span key={`s-${tokenIdx}`}>{token}</span>;
          }

          return (
            <span key={`w-${tokenIdx}`} className="inline-block whitespace-nowrap">
              {Array.from(token).map((char, i) => (
                <span
                  key={i}
                  className="hero-type-char"
                  style={{
                    animationDelay: `${startDelayMs + (startIdx + i) * stepMs}ms`,
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}

export function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [actionsVisible, setActionsVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => {
        setReducedMotion(true);
        setIsReady(true);
        setActionsVisible(true);
        (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady = true;
        window.dispatchEvent(new CustomEvent("elevato:hero-ready"));
      });
      return () => window.cancelAnimationFrame(id);
    }

    let cancelled = false;
    let startRaf = 0;
    let actionsTimer = 0;
    let videosTimer = 0;

    const startChoreography = () => {
      if (cancelled) return;
      startRaf = window.requestAnimationFrame(() => {
        if (cancelled) return;
        setIsReady(true);

        actionsTimer = window.setTimeout(() => {
          setActionsVisible(true);
        }, 2680);

        videosTimer = window.setTimeout(() => {
          (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady = true;
          window.dispatchEvent(new CustomEvent("elevato:hero-ready"));
        }, 2780);
      });
    };

    // Aguarda a fonte Manrope (teto de 120ms) para iniciar todas as animações no mesmo relógio sem FOUT/glitch
    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();
    const maxWait = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 120);
    });

    Promise.race([fontsReady, maxWait]).then(startChoreography);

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
      cancelled = true;
      if (startRaf) window.cancelAnimationFrame(startRaf);
      if (actionsTimer) window.clearTimeout(actionsTimer);
      if (videosTimer) window.clearTimeout(videosTimer);
      window.removeEventListener("scroll", onScroll);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
    };
  }, []);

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
        {/* Headline Principal (H1) — Digitação sincronizada pós-hidratação, sem salto horizontal e sem glitch no GradientText */}
        <h1 className="min-h-[2.2em] w-full font-display text-[clamp(2.25rem,10vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-primary sm:min-h-[1.15em] sm:whitespace-nowrap sm:text-[clamp(2.1rem,5.4vw,4.5rem)] sm:leading-[1.08]">
          <SmoothTypedText
            text="O "
            startDelayMs={0}
            stepMs={58}
            active={isReady}
            instant={reducedMotion}
          />
          <span
            className={
              reducedMotion
                ? "inline-block"
                : isReady
                  ? "hero-type-word inline-block"
                  : "inline-block opacity-0"
            }
            style={!reducedMotion && isReady ? { animationDelay: "145ms" } : undefined}
          >
            <GradientText
              colors={["#C526FF", "#8A3FFC", "#6C2BFF", "#C526FF"]}
              animationSpeed={6}
              variant="flow"
              glow={0}
              className="inline-block"
            >
              próximo
            </GradientText>
          </span>{" "}
          <span
            className={
              reducedMotion
                ? "inline-block"
                : isReady
                  ? "hero-type-word inline-block"
                  : "inline-block opacity-0"
            }
            style={!reducedMotion && isReady ? { animationDelay: "430ms" } : undefined}
          >
            <GradientText
              colors={["#C526FF", "#8A3FFC", "#6C2BFF", "#C526FF"]}
              animationSpeed={6}
              variant="flow"
              glow={0}
              className="inline-block"
            >
              nível
            </GradientText>
          </span>
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          <SmoothTypedText
            text="começa aqui."
            startDelayMs={720}
            stepMs={52}
            active={isReady}
            instant={reducedMotion}
          />
        </h1>

        {/* Subtítulo — Velocidade média, em fluxo contínuo após o H1 */}
        <div className="w-full">
          <p className="relative mt-3 font-display text-[0.9375rem] font-medium leading-[1.35] tracking-[-0.015em] text-primary/90 sm:mt-4 sm:text-[1.25rem] md:text-[1.35rem] lg:text-[1.5rem]">
            <SmoothTypedText
              text="Marketing, posicionamento e performance."
              startDelayMs={1340}
              stepMs={22}
              active={isReady}
              instant={reducedMotion}
            />
          </p>
        </div>

        {/* Texto de apoio — Mais rápido, com quebra controlada no mobile e linha única em lg+ */}
        <div className="flex w-full justify-center">
          <p className="relative mt-2 max-w-[270px] font-sans text-[0.75rem] leading-[1.55] text-secondary sm:mt-2.5 sm:max-w-[540px] sm:text-[0.8125rem] md:max-w-[660px] md:text-[0.875rem] lg:max-w-none lg:whitespace-nowrap lg:text-[0.9375rem]">
            <SmoothTypedText
              text="Referência em produção de conteúdo para as redes sociais de empresas de diversos segmentos."
              startDelayMs={2160}
              stepMs={8}
              active={isReady}
              instant={reducedMotion}
            />
          </p>
        </div>

        {/* Ações principais + Indicador de rolagem — Entrada suave junto com os Vídeos após a copy */}
        <div
          className={`w-full transition-[opacity,transform] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            actionsVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-4 scale-[0.98] opacity-0"
          }`}
        >
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
            {/* CTA Primário chamativo estilo Noite Violeta (Resultados) com ícone circular branco e setinha subindo no hover */}
            <a
              href="#contato"
              className="group relative inline-flex min-h-[46px] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#8A3FFC]/35 bg-[linear-gradient(125deg,#1B0B33_0%,#2E1055_38%,#4C2F85_74%,#6C2BFF_100%)] py-2 pl-6 pr-2.5 text-[14.5px] font-semibold leading-none tracking-[-0.01em] text-white shadow-[0_14px_34px_-8px_rgba(46,16,85,0.62),0_0_24px_-6px_rgba(108,43,255,0.45)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:border-[#C526FF]/50 hover:shadow-[0_18px_42px_-8px_rgba(76,47,133,0.75),0_0_30px_-4px_rgba(138,63,252,0.55)] active:scale-[0.98] sm:min-h-[48px] sm:pl-7 sm:pr-3 sm:text-[15.5px]"
            >
              <span>Quero subir de nível</span>
              <span
                aria-hidden="true"
                className="relative grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-[#5B1EE6] shadow-sm sm:h-[30px] sm:w-[30px]"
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
            </a>

            {/* Ação secundária discreta ao lado para não competir com o CTA principal */}
            <a
              href="#servicos"
              className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-border-strong/75 bg-surface/55 px-5 py-2.5 text-[13.5px] font-medium leading-none tracking-[-0.01em] text-secondary backdrop-blur-sm transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:border-brand/35 hover:text-primary sm:min-h-[46px] sm:text-[14px] dark:bg-surface/40 dark:hover:border-brand-accent/45 dark:hover:text-white"
            >
              <span>Saiba mais</span>
              <FiArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 text-secondary transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:translate-y-0.5 group-hover:text-brand dark:group-hover:text-brand-lilac"
              />
            </a>
          </div>

          <p className="mt-3.5 text-center font-sans text-[11.5px] tracking-[0.02em] text-secondary dark:text-white/75 sm:text-[12px]">
            Deslize para conhecer mais sobre a agência
          </p>
        </div>
      </div>
    </section>
  );
}
