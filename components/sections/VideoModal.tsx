"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { VideoWork } from "@/data/videos";

const MODAL_TRANSITION_MS = 320;

interface VideoModalProps {
  videos: VideoWork[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

function ModalVideoPlayer({
  video,
  isClosing,
}: {
  video: VideoWork;
  isClosing: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isBuffering, setIsBuffering] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Pausa o áudio/vídeo imediatamente ao iniciar a animação de saída
  useEffect(() => {
    if (isClosing && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isClosing]);

  return (
    <div className="relative h-full w-full bg-black">
      {isBuffering && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/35 backdrop-blur-[2px]"
        >
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-brand-accent" />
        </div>
      )}

      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-white/80">
          <p className="font-sans text-sm font-medium">
            Não foi possível reproduzir este vídeo no navegador atual.
          </p>
        </div>
      ) : (
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          preload="auto"
          onLoadedData={() => setIsBuffering(false)}
          onCanPlay={() => setIsBuffering(false)}
          onPlaying={() => setIsBuffering(false)}
          onWaiting={() => setIsBuffering(true)}
          onError={() => {
            setIsBuffering(false);
            setHasError(true);
          }}
          className="h-full w-full bg-black object-contain"
        />
      )}
    </div>
  );
}

export function VideoModal({
  videos,
  activeIndex,
  onClose,
  onSelectIndex,
}: VideoModalProps) {
  const isOpen = activeIndex !== null;
  const [displayIndex, setDisplayIndex] = useState<number>(activeIndex ?? 0);
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Sincroniza montagem, entrada suave (rAF duplo) e saída suave (timeout)
  useEffect(() => {
    if (activeIndex !== null) {
      setDisplayIndex(activeIndex);
      setIsRendered(true);

      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });

      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    } else {
      setIsVisible(false);
      const timer = window.setTimeout(() => {
        setIsRendered(false);
      }, MODAL_TRANSITION_MS);

      return () => window.clearTimeout(timer);
    }
  }, [activeIndex]);

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + videos.length) % videos.length);
  }, [activeIndex, videos.length, onSelectIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % videos.length);
  }, [activeIndex, videos.length, onSelectIndex]);

  // Trava o scroll da página inteira enquanto o modal está montado
  useEffect(() => {
    if (!isRendered) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const prevHtmlOverscroll = html.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      html.style.overscrollBehavior = prevHtmlOverscroll;
    };
  }, [isRendered]);

  // Atalhos de teclado: ESC fecha, setas navegam
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handlePrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  const video = videos[displayIndex];
  if (typeof document === "undefined" || !isRendered || !video) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reprodutor de vídeo"
      onClick={onClose}
      className={`fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#060609]/92 p-4 backdrop-blur-xl transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Botão Anterior (Desktop/Tablet) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        aria-label="Vídeo anterior"
        className={`fixed left-5 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-brand-accent hover:bg-brand/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent md:inline-flex lg:left-8 ${
          isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      {/* Botão Próximo (Desktop/Tablet) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        aria-label="Próximo vídeo"
        className={`fixed right-5 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:border-brand-accent hover:bg-brand/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent md:inline-flex lg:right-8 ${
          isVisible ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Container Central do Player com entrada e saída fluidas */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-20 flex max-h-[94dvh] flex-col items-center justify-center transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.94] opacity-0"
        }`}
      >
        {/* Barra Superior: Contador + Fechar */}
        <div className="mb-3 flex w-full items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-3.5 py-1.5 font-editorial text-[11px] font-medium tabular-nums tracking-[0.14em] text-white/80 backdrop-blur-md">
            {String(displayIndex + 1).padStart(2, "0")} /{" "}
            {String(videos.length).padStart(2, "0")}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar player de vídeo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-brand-accent hover:bg-brand/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Moldura adaptativa (9:16 ou 16:9) do Player */}
        <div
          className={`relative overflow-hidden rounded-[24px] border border-white/18 bg-black shadow-[0_32px_90px_-14px_rgba(0,0,0,0.92),0_0_54px_-16px_rgba(108,43,255,0.45)] ${
            video.orientation === "landscape"
              ? "aspect-[16/9] w-[min(92vw,980px)] max-h-[82dvh]"
              : "aspect-[9/16] h-[min(78dvh,700px)] max-w-[90vw]"
          }`}
        >
          <ModalVideoPlayer
            key={video.id}
            video={video}
            isClosing={!isOpen}
          />
        </div>

        {/* Navegação Mobile */}
        <div className="mt-4 flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Vídeo anterior"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md active:scale-95"
          >
            <span aria-hidden="true">←</span>
            <span>Anterior</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo vídeo"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md active:scale-95"
          >
            <span>Próximo</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
