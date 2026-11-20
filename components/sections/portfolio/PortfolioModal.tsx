"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import type { BrandIdentityProject, PortfolioNicheCluster } from "@/data/portfolio";
import { ArtVisual, BrandApplicationVisual } from "./PortfolioArtworkPreview";

const MODAL_TRANSITION_MS = 280;

export type PortfolioModalState =
  | { kind: "art"; nicheIndex: number; pieceIndex: number }
  | { kind: "brand"; projectIndex: number; applicationIndex: number }
  | null;

interface PortfolioModalProps {
  state: PortfolioModalState;
  niches: readonly PortfolioNicheCluster[];
  brands: readonly BrandIdentityProject[];
  onClose: () => void;
  onChangeState: (next: NonNullable<PortfolioModalState>) => void;
}

export function PortfolioModal({
  state,
  niches,
  brands,
  onClose,
  onChangeState,
}: PortfolioModalProps) {
  const isOpen = state !== null;
  const [prevState, setPrevState] = useState<PortfolioModalState>(state);
  const [displayState, setDisplayState] = useState<NonNullable<PortfolioModalState> | null>(
    state,
  );
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  if (state !== prevState) {
    setPrevState(state);
    if (state !== null) {
      setDisplayState(state);
      setIsRendered(true);
    } else {
      setIsVisible(false);
    }
  }

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (state !== null) {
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
    }

    if (!isRendered) return;
    const timer = window.setTimeout(() => {
      setIsRendered(false);
    }, MODAL_TRANSITION_MS);

    return () => window.clearTimeout(timer);
  }, [state, isRendered]);

  const handlePrev = useCallback(() => {
    if (!state) return;
    if (state.kind === "art") {
      const currentNiche = niches[state.nicheIndex];
      if (!currentNiche) return;
      if (state.pieceIndex > 0) {
        onChangeState({
          kind: "art",
          nicheIndex: state.nicheIndex,
          pieceIndex: state.pieceIndex - 1,
        });
      } else {
        const prevNicheIdx = (state.nicheIndex - 1 + niches.length) % niches.length;
        const prevNiche = niches[prevNicheIdx];
        onChangeState({
          kind: "art",
          nicheIndex: prevNicheIdx,
          pieceIndex: Math.max(0, (prevNiche?.pieces.length ?? 1) - 1),
        });
      }
    } else {
      const project = brands[state.projectIndex];
      if (!project) return;
      if (state.applicationIndex > 0) {
        onChangeState({
          kind: "brand",
          projectIndex: state.projectIndex,
          applicationIndex: state.applicationIndex - 1,
        });
      } else {
        const prevProjectIdx = (state.projectIndex - 1 + brands.length) % brands.length;
        const prevProject = brands[prevProjectIdx];
        onChangeState({
          kind: "brand",
          projectIndex: prevProjectIdx,
          applicationIndex: Math.max(0, (prevProject?.applications.length ?? 1) - 1),
        });
      }
    }
  }, [state, niches, brands, onChangeState]);

  const handleNext = useCallback(() => {
    if (!state) return;
    if (state.kind === "art") {
      const currentNiche = niches[state.nicheIndex];
      if (!currentNiche) return;
      if (state.pieceIndex < currentNiche.pieces.length - 1) {
        onChangeState({
          kind: "art",
          nicheIndex: state.nicheIndex,
          pieceIndex: state.pieceIndex + 1,
        });
      } else {
        onChangeState({
          kind: "art",
          nicheIndex: (state.nicheIndex + 1) % niches.length,
          pieceIndex: 0,
        });
      }
    } else {
      const project = brands[state.projectIndex];
      if (!project) return;
      if (state.applicationIndex < project.applications.length - 1) {
        onChangeState({
          kind: "brand",
          projectIndex: state.projectIndex,
          applicationIndex: state.applicationIndex + 1,
        });
      } else {
        onChangeState({
          kind: "brand",
          projectIndex: (state.projectIndex + 1) % brands.length,
          applicationIndex: 0,
        });
      }
    }
  }, [state, niches, brands, onChangeState]);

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

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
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

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (typeof document === "undefined" || !isRendered || !displayState) return null;

  const activeNiche = displayState.kind === "art" ? niches[displayState.nicheIndex] : null;
  const activePiece =
    activeNiche && displayState.kind === "art"
      ? activeNiche.pieces[displayState.pieceIndex] ?? activeNiche.pieces[0]
      : null;

  const activeProject =
    displayState.kind === "brand" ? brands[displayState.projectIndex] : null;
  const activeApplication =
    activeProject && displayState.kind === "brand"
      ? activeProject.applications[displayState.applicationIndex] ??
        activeProject.applications[0]
      : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        displayState.kind === "art"
          ? `${activeNiche?.client ?? ""} — ${activePiece?.type ?? "Arte"}`
          : `Projeto de identidade visual ${activeProject?.client ?? ""}`
      }
      onClick={onClose}
      className={`fixed inset-0 z-[9999] flex h-[100dvh] w-screen items-center justify-center overflow-y-auto bg-[#060609]/92 p-4 backdrop-blur-xl transition-opacity duration-300 ease-[var(--ease-elevato)] sm:p-6 ${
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
        aria-label="Item anterior"
        className={`fixed left-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 ease-[var(--ease-elevato)] hover:scale-105 hover:border-brand-accent hover:bg-brand/30 md:inline-flex lg:left-7 ${
          isVisible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
        }`}
      >
        <FiChevronLeft aria-hidden="true" className="h-5 w-5" />
      </button>

      {/* Botão Próximo (Desktop/Tablet) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        aria-label="Próximo item"
        className={`fixed right-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 ease-[var(--ease-elevato)] hover:scale-105 hover:border-brand-accent hover:bg-brand/30 md:inline-flex lg:right-7 ${
          isVisible ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
        }`}
      >
        <FiChevronRight aria-hidden="true" className="h-5 w-5" />
      </button>

      {/* Container Central */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-20 flex w-full flex-col transition-[opacity,transform] duration-300 ease-[var(--ease-elevato)] ${
          displayState.kind === "art" ? "max-w-[560px]" : "max-w-[920px]"
        } ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-4 scale-[0.96] opacity-0"
        }`}
      >
        {/* Barra Superior */}
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-3.5 py-1.5 font-editorial text-[11px] font-medium uppercase tabular-nums tracking-[0.14em] text-white/85 backdrop-blur-md">
            {displayState.kind === "art"
              ? `${activeNiche?.niche ?? ""} · ${activePiece?.type ?? ""} (${String(displayState.pieceIndex + 1).padStart(2, "0")} / ${String(activeNiche?.pieces.length ?? 0).padStart(2, "0")})`
              : `${activeProject?.client ?? ""} · ${String(displayState.applicationIndex + 1).padStart(2, "0")} / ${String(activeProject?.applications.length ?? 0).padStart(2, "0")}`}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-brand-accent hover:bg-brand/30"
          >
            <FiX aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo: Arte por Nicho com Seletores dos formatos */}
        {displayState.kind === "art" && activeNiche && activePiece && (
          <div className="overflow-hidden rounded-[24px] border border-white/16 bg-[#111116] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),0_0_54px_-16px_rgba(108,43,255,0.4)]">
            {/* Visual da Peça */}
            <div className="group relative aspect-[4/3] max-h-[60dvh] w-full overflow-hidden bg-black sm:aspect-[16/10]">
              <ArtVisual
                piece={activePiece}
                client={activeNiche.client}
                accent={activeNiche.accent}
                surfaceTint={activeNiche.surfaceTint}
                sizes="(max-width: 640px) 92vw, 560px"
                priority
              />
            </div>

            {/* Informações da Peça */}
            <div className="border-t border-white/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-editorial text-[11px] font-medium uppercase tracking-[0.16em] text-brand-lilac">
                  {activeNiche.niche} · {activeNiche.client}
                </span>
                <span className="font-editorial text-[10.5px] uppercase tracking-[0.14em] text-white/50">
                  {activePiece.type}
                </span>
              </div>

              <h4 className="mt-1 font-display text-lg font-bold text-white">
                {activePiece.title}
              </h4>
              {activePiece.description && (
                <p className="mt-1 font-sans text-xs leading-[1.5] text-white/70">
                  {activePiece.description}
                </p>
              )}

              {/* Botões para alternar os formatos dentro deste nicho */}
              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="mb-2 font-editorial text-[10px] uppercase tracking-[0.14em] text-white/45">
                  Formatos disponíveis neste nicho:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeNiche.pieces.map((piece, pIdx) => {
                    const isPieceActive = pIdx === displayState.pieceIndex;
                    return (
                      <button
                        key={piece.id}
                        type="button"
                        onClick={() =>
                          onChangeState({
                            kind: "art",
                            nicheIndex: displayState.nicheIndex,
                            pieceIndex: pIdx,
                          })
                        }
                        className={`cursor-pointer rounded-full px-3 py-1 font-sans text-xs font-semibold transition-all duration-200 ${
                          isPieceActive
                            ? "bg-brand text-white shadow-xs"
                            : "border border-white/15 bg-white/6 text-white/75 hover:border-white/35 hover:text-white"
                        }`}
                      >
                        {piece.type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Conteúdo: Identidade Visual (Marca + Aplicações agrupadas) */}
        {displayState.kind === "brand" && activeProject && activeApplication && (
          <div className="overflow-hidden rounded-[24px] border border-white/16 bg-[#111116] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),0_0_54px_-16px_rgba(108,43,255,0.4)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Palco Principal da Aplicação */}
              <div className="group/slot relative aspect-[4/3] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
                <BrandApplicationVisual
                  application={activeApplication}
                  client={activeProject.client}
                  palette={activeProject.palette}
                  sizes="(max-width: 1024px) 92vw, 540px"
                />
                <div className="pointer-events-none absolute left-4 top-4 z-10">
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-black/50 px-3 py-1 font-editorial text-[10px] font-medium uppercase tracking-[0.15em] text-white/90 backdrop-blur-md">
                    {activeApplication.label}
                  </span>
                </div>
              </div>

              {/* Painel Lateral de Contexto + Conjunto de Aplicações */}
              <div className="flex flex-col justify-between border-t border-white/10 p-5 sm:p-6 lg:col-span-5 lg:border-l lg:border-t-0">
                <div>
                  <span className="font-editorial text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand-lilac">
                    {activeProject.segment}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
                    {activeProject.client}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm leading-[1.6] text-white/75">
                    {activeProject.summary}
                  </p>

                  {/* Descrição da aplicação ativa */}
                  <div className="mt-4 rounded-[14px] border border-white/10 bg-white/5 p-3.5">
                    <p className="font-editorial text-[10px] font-medium uppercase tracking-[0.16em] text-white/55">
                      Aplicação em destaque · {activeApplication.label}
                    </p>
                    <p className="mt-1 font-sans text-xs leading-[1.5] text-white/85">
                      {activeApplication.caption}
                    </p>
                  </div>

                  {/* Paleta + Entregáveis */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-editorial text-[10px] uppercase tracking-[0.14em] text-white/50">
                        Paleta
                      </span>
                      <div className="flex items-center gap-1.5">
                        {activeProject.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="h-4 w-4 rounded-full ring-1 ring-white/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="font-sans text-xs text-white/70">
                      {activeProject.deliverables.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Seletor do Conjunto (Marca + Aplicações) */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="mb-2.5 font-editorial text-[10px] font-medium uppercase tracking-[0.16em] text-white/55">
                    Conjunto do projeto ({activeProject.applications.length} peças)
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {activeProject.applications.map((app, appIndex) => {
                      const isSelected = appIndex === displayState.applicationIndex;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() =>
                            onChangeState({
                              kind: "brand",
                              projectIndex: displayState.projectIndex,
                              applicationIndex: appIndex,
                            })
                          }
                          aria-label={`Ver ${app.label} de ${activeProject.client}`}
                          aria-pressed={isSelected}
                          className={`group/slot relative aspect-square overflow-hidden rounded-[10px] border transition-all duration-200 ${
                            isSelected
                              ? "border-brand-accent ring-2 ring-brand-accent/60"
                              : "border-white/12 opacity-65 hover:border-white/35 hover:opacity-100"
                          }`}
                        >
                          <BrandApplicationVisual
                            application={app}
                            client={activeProject.client}
                            palette={activeProject.palette}
                            compact
                            sizes="96px"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navegação Mobile */}
        <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Anterior"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md active:scale-95"
          >
            <FiChevronLeft aria-hidden="true" className="h-4 w-4" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md active:scale-95"
          >
            <span>Próximo</span>
            <FiChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
