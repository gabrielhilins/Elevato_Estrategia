"use client";

import { useCallback, useRef, type PointerEvent } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { ModalPortal } from "@/components/ui/ModalPortal";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import {
  SWIPE_THRESHOLD_PX,
  type ActiveBrandModalState,
} from "./portfolio-collage";

interface BrandIdentityLightboxModalProps {
  modal: ActiveBrandModalState;
  onClose: () => void;
  onSelectSlide: (slideIndex: number) => void;
  onStepSlide: (delta: number) => void;
}

export function BrandIdentityLightboxModal({
  modal,
  onClose,
  onSelectSlide,
  onStepSlide,
}: BrandIdentityLightboxModalProps) {
  const dragStartXRef = useRef<number | null>(null);
  const applications = modal.project.applications.filter((app) =>
    Boolean(app.image),
  );
  const totalSlides = applications.length;
  const safeSlideIdx =
    totalSlides > 0 ? Math.min(modal.slideIndex, totalSlides - 1) : 0;
  const currentApp = applications[safeSlideIdx];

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
      ariaLabel={`Identidade visual — ${modal.project.client}`}
      backdropClassName="modal-backdrop-in fixed inset-0 bg-black/84 backdrop-blur-xl"
      onKeyDownExtra={handleKeyDownExtra}
    >
      <div className="modal-card-in relative flex max-h-[92dvh] w-full max-w-[920px] flex-col items-center">
        {/* Barra superior do modal */}
        <div className="mb-3.5 flex w-full items-center justify-between gap-4 px-1">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-[#F7F7F5] sm:text-[1.25rem]">
              {modal.project.client}
            </h3>
            <p className="truncate font-sans text-[12px] text-white/65">
              {currentApp?.label}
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

        {/* Palco flexível (suporta tanto 16:9 Matte Club quanto 4:5 BUBU sem cortes) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartXRef.current = null;
          }}
          className="relative flex h-[62dvh] w-full cursor-grab items-center justify-center overflow-hidden rounded-[22px] bg-[#0B0B0F] shadow-[0_28px_72px_-16px_rgba(0,0,0,0.85)] select-none sm:h-[68dvh] active:cursor-grabbing"
        >
          {currentApp?.image && (
            <SkeletonImage
              key={currentApp.image}
              src={currentApp.image}
              alt={`${modal.project.client} — ${currentApp.label}`}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 920px"
              draggable={false}
              className="pointer-events-none object-contain object-center"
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
                aria-label="Imagem anterior"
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
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-white/40 hover:bg-black/80 active:scale-95"
              >
                <FiChevronRight aria-hidden="true" className="h-4.5 w-4.5" />
              </button>
            </>
          )}
        </div>

        {/* Miniaturas para navegar direto entre todas as lâminas do projeto */}
        {totalSlides > 1 && (
          <div className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1">
            {applications.map((app, idx) => {
              const isSelected = idx === safeSlideIdx;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onSelectSlide(idx)}
                  aria-label={`Ver ${app.label}`}
                  className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-200 sm:h-14 sm:w-20 ${
                    isSelected
                      ? "opacity-100 ring-2 ring-white"
                      : "opacity-50 hover:opacity-85"
                  }`}
                >
                  {app.image && (
                    <SkeletonImage
                      src={app.image}
                      alt={app.label}
                      fill
                      sizes="80px"
                      className="object-cover object-center"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </ModalPortal>
  );
}
