"use client";

import { useCallback, useMemo, useRef, type PointerEvent } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { ModalPortal } from "@/components/ui/ModalPortal";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { SWIPE_THRESHOLD_PX, type ActiveModalState } from "./portfolio-collage";

interface PortfolioLightboxModalProps {
  modal: ActiveModalState;
  onClose: () => void;
  onSelectPiece: (pieceIndex: number) => void;
  onStepSlide: (delta: number) => void;
}

export function PortfolioLightboxModal({
  modal,
  onClose,
  onSelectPiece,
  onStepSlide,
}: PortfolioLightboxModalProps) {
  const dragStartXRef = useRef<number | null>(null);

  const currentPiece =
    modal.niche.pieces[modal.pieceIndex] ?? modal.niche.pieces[0];
  const slides = useMemo(
    () =>
      currentPiece.images && currentPiece.images.length > 0
        ? currentPiece.images
        : currentPiece.image
          ? [currentPiece.image]
          : [],
    [currentPiece],
  );
  const totalSlides = slides.length;
  const safeSlideIdx =
    totalSlides > 0 ? Math.min(modal.slideIndex, totalSlides - 1) : 0;
  const currentSrc = slides[safeSlideIdx];

  const handleKeyDownExtra = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(-1);
      } else if (event.key === "ArrowRight" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(1);
      }
    },
    [onStepSlide, totalSlides],
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const diff = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(diff) > SWIPE_THRESHOLD_PX && totalSlides > 1) {
      onStepSlide(diff < 0 ? 1 : -1);
    }
  };

  return (
    <ModalPortal
      onClose={onClose}
      ariaLabel={`Artes do nicho ${modal.niche.niche}`}
      onKeyDownExtra={handleKeyDownExtra}
    >
      <div className="modal-card-in relative flex max-h-[92dvh] w-full max-w-[520px] flex-col items-center">
        {/* Barra superior do modal: Nicho + botão Fechar */}
        <div className="mb-3.5 flex w-full items-center justify-between gap-4 px-1">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-[#F7F7F5] sm:text-[1.25rem]">
              {modal.niche.niche}
            </h3>
            <p className="font-sans text-[12px] text-white/60">
              {currentPiece.type}
              {totalSlides > 1 ? ` · ${safeSlideIdx + 1} / ${totalSlides}` : ""}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/90 transition-colors duration-200 hover:border-white/35 hover:bg-white/15 hover:text-white"
          >
            <FiX aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Palco 4:5 da arte selecionada */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartXRef.current = null;
          }}
          className="relative aspect-[4/5] max-h-[68dvh] w-full cursor-grab overflow-hidden rounded-[22px] bg-[#111116] shadow-[0_28px_72px_-16px_rgba(0,0,0,0.85)] select-none active:cursor-grabbing"
        >
          {currentSrc && (
            <SkeletonImage
              key={currentSrc}
              src={currentSrc}
              alt={`${currentPiece.type} ${safeSlideIdx + 1} — ${modal.niche.niche}`}
              fill
              priority
              sizes="(max-width: 640px) 92vw, 520px"
              draggable={false}
              className="pointer-events-none object-cover object-center"
            />
          )}

          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStepSlide(-1);
                }}
                aria-label="Slide anterior"
                className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/80 active:scale-95"
              >
                <FiChevronLeft aria-hidden="true" className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onStepSlide(1);
                }}
                aria-label="Próximo slide"
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/80 active:scale-95"
              >
                <FiChevronRight aria-hidden="true" className="h-4.5 w-4.5" />
              </button>
            </>
          )}
        </div>

        {/* Seletor de carrosséis/formatos do nicho */}
        {modal.niche.pieces.length > 1 && (
          <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-1.5">
            {modal.niche.pieces.map((piece, idx) => {
              const isSelected = idx === modal.pieceIndex;
              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => onSelectPiece(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-white text-[#08080A]"
                      : "border border-white/15 bg-white/6 text-white/75 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {piece.type}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </ModalPortal>
  );
}
