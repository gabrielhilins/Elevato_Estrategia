"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { FiArrowRight } from "react-icons/fi";
import { VIDEO_WORKS, type VideoWork } from "@/data/videos";
import { VideoModal } from "./VideoModal";

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 32;

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

interface VideoCardMediaProps {
  video: VideoWork;
  isActive: boolean;
  isVisible: boolean;
  isMobileViewport: boolean;
  allLoaded: boolean;
  shouldMountVideo: boolean;
  shouldPlay: boolean;
}

function VideoCardMedia({
  video,
  isActive,
  isVisible,
  isMobileViewport,
  allLoaded,
  shouldMountVideo,
  shouldPlay,
}: VideoCardMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const canMountCardVideo =
    shouldMountVideo && (isMobileViewport ? isActive : isVisible);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !canMountCardVideo) return;

    if (shouldPlay) {
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignora bloqueio temporário de autoplay pelo navegador
        });
      }
    } else {
      el.pause();
    }
  }, [shouldPlay, canMountCardVideo]);

  // Realce sutil de contraste/brilho mantendo as cores originais dos vídeos
  const mediaToneClass = isActive
    ? "brightness-100 group-hover:brightness-[1.04]"
    : "brightness-[0.82] group-hover:brightness-[0.95]";

  return (
    <>
      {/* Skeleton Loading sincronizado enquanto todas as capas carregam */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 bg-gradient-to-tr from-[#111116] via-[#22222c] to-[#111116] transition-opacity duration-700 ${
          allLoaded ? "pointer-events-none opacity-0" : "animate-pulse opacity-100"
        }`}
      />

      {/* Camada de Mídia (Capas WebP nas laterais + stream de vídeo exclusivo no card ativo central) */}
      <div
        className={`relative h-full w-full transition-opacity duration-500 ${
          allLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src={video.poster}
          alt="Capa do vídeo"
          fill
          sizes="(max-width: 640px) 292px, (max-width: 1024px) 420px, 576px"
          draggable={false}
          priority={isVisible}
          className={`pointer-events-none object-cover transition-[transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${mediaToneClass}`}
        />

        {canMountCardVideo && (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.poster}
            autoPlay={shouldPlay}
            loop
            muted
            playsInline
            preload={isActive ? "auto" : "metadata"}
            onLoadedData={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onPlaying={() => setIsVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${mediaToneClass} ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      {/* Vinheta cinematográfica sutil para realce do preto e branco e do botão play */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/25 transition-opacity duration-300 group-hover:from-black/35 group-hover:via-black/5 group-hover:to-black/15"
      />
    </>
  );
}

export function Videos() {
  const total = VIDEO_WORKS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isSectionInView, setIsSectionInView] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  // Controle de carregamento das 5 capas inicialmente visíveis (sem re-renders em cascata durante o Hero)
  const [allLoaded, setAllLoaded] = useState(false);

  const dragStartXRef = useRef<number | null>(null);
  const dragDeltaXRef = useRef(0);
  const hasPointerCaptureRef = useRef(false);
  const suppressNextClickRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    syncMotion();
    mediaQuery.addEventListener("change", syncMotion);

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setIsMobileViewport(mobileQuery.matches);
    syncMobile();
    mobileQuery.addEventListener("change", syncMobile);

    const onVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
      mobileQuery.removeEventListener("change", syncMobile);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const reveal = () => setIsRevealed(true);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.scrollY > 120 ||
      (window as Window & { __elevatoHeroReady?: boolean }).__elevatoHeroReady
    ) {
      const id = window.requestAnimationFrame(reveal);
      return () => window.cancelAnimationFrame(id);
    }

    const onScroll = () => {
      if (window.scrollY > 120) reveal();
    };

    window.addEventListener("elevato:hero-ready", reveal, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const fallbackTimer = window.setTimeout(reveal, 10000);

    return () => {
      window.removeEventListener("elevato:hero-ready", reveal);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isRevealed) return;
    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() => setHasEntered(true));
      return () => window.cancelAnimationFrame(id);
    }
    const timer = window.setTimeout(() => setHasEntered(true), 450);
    return () => window.clearTimeout(timer);
  }, [isRevealed, prefersReducedMotion]);

  // Preload leve apenas das 5 capas inicialmente visíveis com atualização única de estado
  useEffect(() => {
    const initialVideos = VIDEO_WORKS.filter(
      (_, index) => Math.abs(getCircularOffset(index, 0, total)) <= 2,
    );
    let cancelled = false;
    let done = 0;

    const finishIfReady = () => {
      if (cancelled) return;
      done += 1;
      if (done >= initialVideos.length) {
        setAllLoaded(true);
      }
    };

    initialVideos.forEach((video) => {
      const img = new window.Image();
      img.onload = finishIfReady;
      img.onerror = finishIfReady;
      img.src = video.poster;
    });

    const timer = window.setTimeout(() => {
      if (!cancelled) setAllLoaded(true);
    }, 1500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [total]);

  // Troca automática do vídeo central a cada 5s (pausa quando fora da viewport para economizar dados e CPU)
  const isAutoplayRunning =
    isRevealed &&
    isSectionInView &&
    !isDragging &&
    modalIndex === null &&
    isPageVisible &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoplayRunning) return;
    const id = window.setTimeout(goNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [isAutoplayRunning, activeIndex, goNext]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragStartXRef.current = event.clientX;
    dragDeltaXRef.current = 0;
    hasPointerCaptureRef.current = false;
    suppressNextClickRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = event.clientX - dragStartXRef.current;
    dragDeltaXRef.current = delta;

    // Só ativa o modo arraste depois de mover além do limiar (maior para toque no mobile, evitando bloquear cliques)
    const dragActivationThreshold = event.pointerType === "mouse" ? 10 : 24;
    if (Math.abs(delta) > dragActivationThreshold) {
      if (!hasPointerCaptureRef.current) {
        hasPointerCaptureRef.current = true;
        suppressNextClickRef.current = true;
        setIsDragging(true);
        try {
          stageRef.current?.setPointerCapture?.(event.pointerId);
        } catch {
          // Ignora caso não suporte pointer capture
        }
      }
      setDragOffset(delta);
    }
  };

  const finishDrag = (event?: PointerEvent<HTMLDivElement>) => {
    if (event && hasPointerCaptureRef.current) {
      try {
        stageRef.current?.releasePointerCapture?.(event.pointerId);
      } catch {
        // Ignora
      }
    }

    if (dragStartXRef.current === null) return;
    const delta = dragDeltaXRef.current;

    if (hasPointerCaptureRef.current) {
      if (delta <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (delta >= SWIPE_THRESHOLD_PX) {
        goPrev();
      }
    }

    dragStartXRef.current = null;
    dragDeltaXRef.current = 0;
    hasPointerCaptureRef.current = false;
    setIsDragging(false);
    setDragOffset(0);

    if (suppressNextClickRef.current) {
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 80);
    }
  };

  const handleCardClick = (index: number) => {
    if (suppressNextClickRef.current) return;
    setActiveIndex(index);
    setModalIndex(index);
  };

  const aspectDimensions =
    "h-[354px] w-[199px] sm:h-[404px] sm:w-[227px] lg:h-[434px] lg:w-[244px] xl:h-[452px] xl:w-[254px]";

  const shouldPlayCarouselVideos =
    isRevealed &&
    isSectionInView &&
    allLoaded &&
    modalIndex === null &&
    isPageVisible &&
    !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="videos"
      aria-label="Vídeos em destaque"
      aria-roledescription="carousel"
      className={`relative z-20 -mt-[140px] w-full pb-16 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:-mt-[160px] sm:pb-20 lg:-mt-[180px] lg:pb-24 xl:-mt-[190px] ${
        isRevealed ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onKeyDown={(event) => {
        if (modalIndex !== null) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goNext();
        }
      }}
    >
      {/* Ponte atmosférica (S0 Canvas -> S1 Névoa) e trilho orbital de 1px */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        {/* Dissolve inferior para a superfície S1 Névoa de Serviços */}
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-transparent via-canvas-alt/65 to-canvas-alt" />

        {/* Arco orbital horizontal de 1px ancorando os vídeos suspensos */}
        <div className="absolute left-1/2 top-[52%] h-[220px] w-[min(1260px,94vw)] -translate-x-1/2 -translate-y-1/2 rounded-[100%] border border-brand/20 opacity-75 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)] sm:h-[270px] dark:border-brand-accent/25" />

        {/* Linha de horizonte na fronteira inferior */}
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1240px] items-center justify-center px-5 sm:px-8 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-border-strong to-transparent" />
        </div>
      </div>

      {/* Palco 3D Coverflow */}
      <div className="relative mx-auto w-full max-w-[1440px] overflow-x-clip px-2 sm:px-6 lg:px-10">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          style={{ perspective: "1400px", touchAction: "pan-y" }}
          className={`coverflow-stage relative mx-auto flex h-[370px] w-full select-none items-center justify-center sm:h-[420px] lg:h-[450px] xl:h-[468px] ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {VIDEO_WORKS.map((video, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = absOffset <= 2;

            const x1Var = "var(--cf-x1-portrait)";
            const x2Var = "var(--cf-x2-portrait)";

            let baseTranslateX = "0px";
            let scale = 1;
            let rotateY = 0;
            let opacity = 1;
            let zIndex = 30;

            if (absOffset === 1) {
              const sign = offset > 0 ? 1 : -1;
              baseTranslateX = `calc(${sign} * ${x1Var})`;
              scale = 0.84;
              rotateY = prefersReducedMotion ? 0 : offset > 0 ? -16 : 16;
              opacity = 0.84;
              zIndex = 20;
            } else if (absOffset === 2) {
              const sign = offset > 0 ? 1 : -1;
              baseTranslateX = `calc(${sign} * ${x2Var})`;
              scale = 0.69;
              rotateY = prefersReducedMotion ? 0 : offset > 0 ? -24 : 24;
              opacity = 0.48;
              zIndex = 10;
            } else if (absOffset > 2) {
              const sign = offset > 0 ? 1 : -1;
              baseTranslateX = `calc(${sign} * ${x2Var})`;
              scale = 0.56;
              rotateY = 0;
              opacity = 0;
              zIndex = 0;
            }

            const liveDragX = isDragging ? dragOffset * 0.45 : 0;
            const liveRotateY = isDragging ? rotateY + dragOffset * 0.04 : rotateY;

            const enterY = isRevealed ? 0 : 28;
            const enterScale = isRevealed ? scale : Number((scale * 0.94).toFixed(3));
            const enterOpacity = isRevealed ? opacity : 0;
            const cardDelay =
              !hasEntered && isRevealed && !prefersReducedMotion
                ? `${Math.min(absOffset, 2) * 90}ms`
                : "0ms";
            const cardTransition = isDragging
              ? "none"
              : !hasEntered
                ? `transform 820ms cubic-bezier(0.16, 1, 0.3, 1) ${cardDelay}, opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) ${cardDelay}, box-shadow 360ms ease, border-color 360ms ease`
                : "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 360ms ease, border-color 360ms ease";

            const cardStyle: CSSProperties = {
              transform: `translate3d(calc(${baseTranslateX} + ${liveDragX}px), ${enterY}px, 0) scale(${enterScale}) rotateY(${liveRotateY}deg)`,
              opacity: enterOpacity,
              zIndex,
              transition: cardTransition,
              willChange: "transform, opacity",
            };

            return (
              <div
                key={video.id}
                style={cardStyle}
                aria-hidden={!isVisible}
                className={`absolute flex items-center justify-center ${
                  !isVisible ? "pointer-events-none" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(index)}
                  aria-label="Reproduzir vídeo"
                  className={`group relative cursor-pointer touch-manipulation overflow-hidden rounded-[22px] border bg-[#111116] text-left focus-visible:outline-2 focus-visible:outline-offset-4 ${aspectDimensions} ${
                    isActive
                      ? "border-white/45 shadow-[0_24px_54px_-16px_rgba(8,8,10,0.55),0_0_40px_-10px_rgba(108,43,255,0.45)] ring-1 ring-white/35 dark:ring-[#D9C7FF]/25"
                      : "border-white/20 shadow-[0_18px_38px_-14px_rgba(8,8,10,0.38)] hover:border-brand-accent/60 dark:border-white/10"
                  }`}
                >
                  <VideoCardMedia
                    video={video}
                    isActive={isActive}
                    isVisible={isVisible}
                    isMobileViewport={isMobileViewport}
                    allLoaded={allLoaded}
                    shouldMountVideo={hasEntered}
                    shouldPlay={shouldPlayCarouselVideos}
                  />

                  {/* Cantoneiras técnicas de seta (⌝ / ⌞) exclusivas no card central ativo */}
                  {isActive && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
                      <span className="absolute right-3 top-3 h-2.5 w-2.5 border-r-[1.5px] border-t-[1.5px] border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b-[1.5px] border-l-[1.5px] border-white/45 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
                    </div>
                  )}

                  {/* Botão de ação na parte inferior: Clique para ver em tela cheia (sem fundo) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center px-2 sm:bottom-4">
                    <span className="inline-flex items-center gap-1.5 bg-transparent px-2 py-1 text-[10.5px] font-medium tracking-tight text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] [transform:translateZ(0)] [-webkit-font-smoothing:subpixel-antialiased] transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:scale-105 group-hover:text-white sm:text-[11.5px]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
                      </svg>
                      <span className="whitespace-nowrap">clique para ver em tela cheia</span>
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Botão para abrir a página completa de vídeos (/videos) — texto roxo, sem fundo, apenas borda */}
        <div
          className={`mt-7 flex w-full items-center justify-center transition-[opacity,transform] duration-900 delay-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mt-8 ${
            isRevealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <Link
            href="/videos"
            className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-brand bg-transparent px-6 py-2.5 font-sans text-[13.5px] font-semibold leading-none tracking-[-0.01em] text-brand transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:border-brand-hover hover:text-brand-hover sm:text-[14px] dark:border-brand-accent dark:text-brand-lilac dark:hover:border-brand-lilac dark:hover:text-white"
          >
            <span>Ver todos os vídeos</span>
            <FiArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-current transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {/* Modal de Reprodução em Portal (entrada/saída suaves, centralizado e travando o fundo) */}
      <VideoModal
        videos={VIDEO_WORKS}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(nextIndex) => {
          setModalIndex(nextIndex);
          setActiveIndex(nextIndex);
        }}
      />
    </section>
  );
}
