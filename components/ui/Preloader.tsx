"use client";

import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import {
  PRELOADER_ARROW_SLOT,
  PRELOADER_BRAND_ASSETS,
  PRELOADER_ICON_ASSET,
  PRELOADER_TIMINGS,
} from "@/data/preloader";

type PreloaderPhase =
  | "loading"
  | "locked"
  | "docking"
  | "docked"
  | "reveal"
  | "done";

declare global {
  interface Window {
    __elevatoPreloaderDone?: boolean;
    __elevatoHeroReady?: boolean;
    __elevatoVideosPostersReady?: boolean;
  }
}

/**
 * Flag em memória do módulo JS:
 * - Em todo carregamento inicial ou reload (F5), inicia `false` e executa o preloader.
 * - Em navegações internas de retorno via `<Link href="/">`, evita re-executar o bloqueio de tela.
 */
let hasPlayedInMemory = false;

function waitForDecodedImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

function waitForWindowLoad(): Promise<void> {
  if (typeof document === "undefined" || document.readyState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const onLoad = () => {
      window.removeEventListener("load", onLoad);
      resolve();
    };
    window.addEventListener("load", onLoad, { once: true });
  });
}

function waitForVideosPosters(): Promise<void> {
  if (typeof window === "undefined" || window.__elevatoVideosPostersReady) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const onReady = () => {
      window.removeEventListener("elevato:videos-posters-ready", onReady);
      resolve();
    };
    window.addEventListener("elevato:videos-posters-ready", onReady, {
      once: true,
    });
  });
}

export function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("loading");
  const [lettersVisible, setLettersVisible] = useState(false);
  const pulseImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const notifySiteReveal = () => {
      if (typeof window === "undefined") return;
      if (!window.__elevatoPreloaderDone) {
        window.__elevatoPreloaderDone = true;
        window.dispatchEvent(new CustomEvent("elevato:preloader-reveal"));
      }
    };

    if (hasPlayedInMemory) {
      const id = window.requestAnimationFrame(() => {
        notifySiteReveal();
        setPhase("done");
      });
      return () => window.cancelAnimationFrame(id);
    }

    if (window.scrollY < 40) {
      window.scrollTo(0, 0);
    }

    // Trava rolagem via eventos sem alterar `overflow` do html/body
    let scrollLocked = true;
    const preventScroll = (e: Event) => {
      if (scrollLocked) {
        e.preventDefault();
      }
    };
    const preventScrollKeys = (e: KeyboardEvent) => {
      if (!scrollLocked) return;
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, { passive: false });

    const unlockScroll = () => {
      scrollLocked = false;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };

    let cancelled = false;
    let assetsReady = false;
    let pulseRaf = 0;
    let holdTimer = 0;
    let lettersTimer = 0;
    let dockTimer = 0;
    let logoTimer = 0;
    let siteTriggerTimer = 0;
    let doneTimer = 0;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const {
      requiredPulses,
      pulseCycleMs,
      holdAtFullOpacityMs,
      dockingDurationMs,
      lettersRevealDelayMs,
      logoHoldMs,
      siteRevealTriggerDelayMs,
      curtainDurationMs,
      maxAssetWaitMs,
    } = PRELOADER_TIMINGS;

    const startDockingSequence = () => {
      if (cancelled) return;
      // Setinha estática em 100% antes e durante toda a transição para a Logo 2
      if (pulseImgRef.current) {
        pulseImgRef.current.style.opacity = "1";
      }
      setPhase("locked");

      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("docking");

        lettersTimer = window.setTimeout(() => {
          if (cancelled) return;
          setLettersVisible(true);
        }, lettersRevealDelayMs);

        dockTimer = window.setTimeout(() => {
          if (cancelled) return;
          setPhase("docked");

          logoTimer = window.setTimeout(() => {
            if (cancelled) return;
            unlockScroll();
            setPhase("reveal");

            siteTriggerTimer = window.setTimeout(() => {
              if (cancelled) return;
              notifySiteReveal();
            }, siteRevealTriggerDelayMs);

            doneTimer = window.setTimeout(() => {
              if (cancelled) return;
              hasPlayedInMemory = true;
              notifySiteReveal();
              setPhase("done");
              AOS.refresh();
            }, curtainDurationMs);
          }, logoHoldMs);
        }, dockingDurationMs);
      }, holdAtFullOpacityMs);
    };

    let pulseStart: number | null = null;

    // Executa no mínimo `requiredPulses` (1) pulsação completa e suave (1.0 -> 0.25 -> 1.0).
    // Se a página ainda estiver carregando (internet lenta / celular), continua pulsando ciclos inteiros
    // e só trava estático em 100% no fim do ciclo em que os conteúdos terminarem de carregar.
    const animatePulse = (now: number) => {
      if (cancelled) return;
      const el = pulseImgRef.current;

      // Aguarda a setinha estar pronta no DOM antes de ancorar o relógio da pulsação,
      // evitando salto inicial caso `rAF` dispare antes do `performance.now()` do mount ou da decodificação.
      if (el && !el.complete) {
        el.style.opacity = "1";
        pulseRaf = window.requestAnimationFrame(animatePulse);
        return;
      }

      if (pulseStart === null) {
        pulseStart = now;
      }

      if (prefersReducedMotion) {
        if (el) el.style.opacity = "1";
        if (assetsReady && now - pulseStart >= requiredPulses * pulseCycleMs) {
          startDockingSequence();
        } else {
          pulseRaf = window.requestAnimationFrame(animatePulse);
        }
        return;
      }

      const elapsed = Math.max(0, now - pulseStart);
      const completedCycles = Math.floor(elapsed / pulseCycleMs);

      if (completedCycles >= requiredPulses && assetsReady) {
        if (el) el.style.opacity = "1";
        startDockingSequence();
        return;
      }

      const cycleProgress = (elapsed % pulseCycleMs) / pulseCycleMs;
      // Onda cosseno suave: inicia em 1.0, desce lentamente até 0.25 no meio do ciclo e volta exatamente a 1.0 no fim
      const opacity = 0.625 + 0.375 * Math.cos(cycleProgress * Math.PI * 2);
      if (el) el.style.opacity = opacity.toFixed(3);

      pulseRaf = window.requestAnimationFrame(animatePulse);
    };

    pulseRaf = window.requestAnimationFrame(animatePulse);

    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const realAssetsPromise = Promise.all([
      waitForWindowLoad(),
      fontsReady,
      waitForVideosPosters(),
      waitForDecodedImage(PRELOADER_ICON_ASSET.src),
      waitForDecodedImage(PRELOADER_BRAND_ASSETS.light.src),
      waitForDecodedImage(PRELOADER_BRAND_ASSETS.dark.src),
    ]);

    const maxWaitPromise = new Promise<void>((resolve) => {
      window.setTimeout(resolve, maxAssetWaitMs);
    });

    Promise.race([realAssetsPromise, maxWaitPromise]).then(() => {
      assetsReady = true;
    });

    return () => {
      cancelled = true;
      unlockScroll();
      if (pulseRaf) window.cancelAnimationFrame(pulseRaf);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (lettersTimer) window.clearTimeout(lettersTimer);
      if (dockTimer) window.clearTimeout(dockTimer);
      if (logoTimer) window.clearTimeout(logoTimer);
      if (siteTriggerTimer) window.clearTimeout(siteTriggerTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  const isCenteredArrow = phase === "loading" || phase === "locked";
  const isRevealing = phase === "reveal";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Carregando Elevato Estratégia"
      className={`fixed inset-0 z-[100] h-[100dvh] w-full overflow-visible touch-none overscroll-none select-none ${
        isRevealing ? "pointer-events-none" : ""
      }`}
    >
      {/* Cortina única de 136dvh (100dvh sólido + 36dvh de cauda degradê aveludada) */}
      <div
        className={`relative h-[136dvh] w-full will-change-transform transition-transform duration-[950ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isRevealing ? "-translate-y-[136dvh]" : "translate-y-0"
        }`}
      >
        <div className="relative flex h-[100dvh] w-full items-center justify-center bg-canvas px-6">
          <div
            className={`relative aspect-[1207/344] w-[236px] will-change-[transform,opacity] transition-[opacity,transform] duration-[520ms] ease-out sm:w-[280px] lg:w-[320px] ${
              isRevealing ? "scale-[0.98] opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {/* Camada 1: Tipografia da Logo 2 (Light e Dark SVG) estática em 100% após revelada */}
            <div
              aria-hidden="true"
              style={{ clipPath: PRELOADER_ARROW_SLOT.wordmarkClipPath }}
              className={`pointer-events-none absolute inset-0 will-change-[transform,opacity] transition-[opacity,transform] duration-[580ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                lettersVisible
                  ? "translate-x-0 scale-100 opacity-100"
                  : "-translate-x-2.5 scale-[0.97] opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PRELOADER_BRAND_ASSETS.light.src}
                alt=""
                width={PRELOADER_BRAND_ASSETS.light.width}
                height={PRELOADER_BRAND_ASSETS.light.height}
                decoding="sync"
                loading="eager"
                draggable={false}
                className="block h-full w-full select-none dark:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PRELOADER_BRAND_ASSETS.dark.src}
                alt=""
                width={PRELOADER_BRAND_ASSETS.dark.width}
                height={PRELOADER_BRAND_ASSETS.dark.height}
                decoding="sync"
                loading="eager"
                draggable={false}
                className="hidden h-full w-full select-none dark:block"
              />
            </div>

            {/* Camada 2: Setinha oficial (`setinha.svg`) — mínimo de 1 pulsação, trava estática em 100% e encaixa na Logo 2 */}
            <div
              style={{
                left: PRELOADER_ARROW_SLOT.left,
                top: PRELOADER_ARROW_SLOT.top,
                width: PRELOADER_ARROW_SLOT.width,
                height: PRELOADER_ARROW_SLOT.height,
                transform: isCenteredArrow
                  ? PRELOADER_ARROW_SLOT.centeredTransform
                  : PRELOADER_ARROW_SLOT.dockedTransform,
              }}
              className="pointer-events-none absolute will-change-transform transition-transform duration-[740ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={pulseImgRef}
                src={PRELOADER_ICON_ASSET.src}
                alt={PRELOADER_ICON_ASSET.alt}
                width={PRELOADER_ICON_ASSET.width}
                height={PRELOADER_ICON_ASSET.height}
                decoding="sync"
                loading="eager"
                draggable={false}
                style={{ opacity: 1 }}
                className="animate-elevato-loader-pulse h-full w-full select-none"
              />
            </div>
          </div>
        </div>

        {/* Cauda degradê aveludada de 36dvh para revelar a página de baixo para cima */}
        <div
          aria-hidden="true"
          className="h-[36dvh] w-full"
          style={{
            background:
              "linear-gradient(to bottom, var(--bg-canvas) 0%, color-mix(in srgb, var(--bg-canvas) 78%, transparent) 38%, color-mix(in srgb, var(--bg-canvas) 22%, transparent) 74%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}
