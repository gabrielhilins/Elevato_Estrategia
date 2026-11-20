"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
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
  allLoaded: boolean;
  shouldPlay: boolean;
}

function VideoCardMedia({
  video,
  isActive,
  isVisible,
  allLoaded,
  shouldPlay,
}: VideoCardMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !isVisible) return;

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
  }, [shouldPlay, isVisible]);

  // Filtro editorial preto e branco com destaque de contraste no card central
  const bwFilterClass = isActive
    ? "grayscale contrast-[1.14] brightness-[0.94] group-hover:contrast-[1.18] group-hover:brightness-[1.04]"
    : "grayscale contrast-[1.06] brightness-[0.76] group-hover:contrast-[1.12] group-hover:brightness-[0.92]";

  return (
    <>
      {/* Skeleton Loading sincronizado enquanto todas as capas carregam */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-0 bg-gradient-to-tr from-[#111116] via-[#22222c] to-[#111116] transition-opacity duration-700 ${
          allLoaded ? "pointer-events-none opacity-0" : "animate-pulse opacity-100"
        }`}
      />

      {/* Camada de Mídia (Primeiro Frame + Vídeo em Loop Mudo) */}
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
          className={`pointer-events-none object-cover transition-[transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${bwFilterClass}`}
        />

        {isVisible && (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setIsVideoReady(true)}
            onPlaying={() => setIsVideoReady(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03] ${bwFilterClass} ${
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  // Controle de carregamento sincronizado das capas (skeleton loading)
  const [loadedCount, setLoadedCount] = useState(0);
  const allLoaded = loadedCount >= total;

  const dragStartXRef = useRef<number | null>(null);
  const dragDeltaXRef = useRef(0);
  const hasPointerCaptureRef = useRef(false);
  const suppressNextClickRef = useRef(false);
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

    const onVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mediaQuery.removeEventListener("change", syncMotion);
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

  // Preload simultâneo de todos os primeiros frames
  useEffect(() => {
    let count = 0;

    VIDEO_WORKS.forEach((video) => {
      const img = new window.Image();
      img.src = video.poster;
      const onDone = () => {
        count++;
        setLoadedCount(count);
      };
      img.onload = onDone;
      img.onerror = onDone;
    });

    const timer = window.setTimeout(() => {
      setLoadedCount(total);
    }, 2500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [total]);

  // Troca automática do vídeo central a cada 5s (reinicia o timer após interação manual)
  const isAutoplayRunning =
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

    // Só ativa o modo arraste depois de mover mais de 10px, garantindo que cliques abram o modal sem interferência
    if (Math.abs(delta) > 10) {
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
    allLoaded && modalIndex === null && isPageVisible && !prefersReducedMotion;

  return (
    <section
      id="videos"
      aria-label="Vídeos em destaque"
      aria-roledescription="carousel"
      className={`relative z-20 -mt-[140px] w-full pb-16 transition-[opacity,transform,filter] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] sm:-mt-[160px] sm:pb-20 lg:-mt-[180px] lg:pb-24 xl:-mt-[190px] ${
        isRevealed
          ? "translate-y-0 opacity-100 blur-0"
          : "pointer-events-none translate-y-7 opacity-0 blur-[4px]"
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

            const cardStyle: CSSProperties = {
              transform: `translate3d(calc(${baseTranslateX} + ${liveDragX}px), 0, 0) scale(${scale}) rotateY(${liveRotateY}deg)`,
              opacity,
              zIndex,
              transition: isDragging
                ? "none"
                : "transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 360ms ease, border-color 360ms ease",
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
                  className={`group relative cursor-pointer overflow-hidden rounded-[22px] border bg-[#111116] text-left focus-visible:outline-2 focus-visible:outline-offset-4 ${aspectDimensions} ${
                    isActive
                      ? "border-white/45 shadow-[0_24px_54px_-16px_rgba(8,8,10,0.55),0_0_40px_-10px_rgba(108,43,255,0.45)] ring-1 ring-white/35 dark:ring-[#D9C7FF]/25"
                      : "border-white/20 shadow-[0_18px_38px_-14px_rgba(8,8,10,0.38)] hover:border-brand-accent/60 dark:border-white/10"
                  }`}
                >
                  <VideoCardMedia
                    video={video}
                    isActive={isActive}
                    isVisible={isVisible}
                    allLoaded={allLoaded}
                    shouldPlay={shouldPlayCarouselVideos}
                  />

                  {/* Botão de ação na parte inferior: Clique para ver em tela cheia */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center px-2 sm:bottom-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#08080A]/75 px-3 py-1.5 text-[10.5px] font-medium tracking-tight text-white/95 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.6)] backdrop-blur-sm [transform:translateZ(0)] [-webkit-font-smoothing:subpixel-antialiased] transition-all duration-300 ease-[var(--ease-elevato)] group-hover:scale-105 group-hover:border-white/55 group-hover:bg-brand/90 group-hover:text-white sm:text-[11.5px]">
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
