"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { useModalScrollLock } from "@/components/scroll/useModalScrollLock";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import AOS from "aos";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiPlay,
  FiX,
} from "react-icons/fi";
import {
  BRAND_IDENTITY_PROJECTS,
  PORTFOLIO_DESIGN_CONTENT,
  PORTFOLIO_NICHES,
  type BrandIdentityProject,
  type PortfolioCategory,
  type PortfolioNicheCluster,
} from "@/data/portfolio";
import { INSTITUCIONAL_VIDEO_WORKS, type VideoWork } from "@/data/videos";
import { VideoModal } from "@/components/sections/VideoModal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const DESKTOP_ITEMS_PER_PAGE = 6;
const MOBILE_ITEMS_PER_PAGE = 4;
const SWIPE_THRESHOLD_PX = 35;

/** Slides visualmente idênticos ou repetidos entre carrosséis do mesmo nicho — mantidos no lightbox, mas ignorados na capa 3×3 do card. */
const EXCLUDED_DUPLICATE_GRID_TILES = new Set<string>([
  "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 C.webp",
  "/img/portfolio/arte/Transportadora/Carrossel 2/18-11 D.webp",
  "/img/portfolio/arte/USA - Treinamento Canino/Carrossel 4/[CARROSSEL]-Vacation-coming-up-Nikko_s-Way_06.webp",
  "/img/portfolio/arte/Corretora Imobiliária/Carrossel/b6.webp",
  "/img/portfolio/arte/Corretora Imobiliária/Carrossel/c4.webp",
  "/img/portfolio/arte/Segurança/Carrossel 4/24-11- F.webp",
  "/img/portfolio/arte/Segurança/Carrossel 4/24-11 -D.webp",
  "/img/portfolio/arte/Tecnologia/Carrossel 4/23-11 - B-100.webp",
  "/img/portfolio/arte/Imobiliária/Carrossel/Slide 7(1).webp",
  "/img/portfolio/arte/Imobiliária/Artes 01/Carrossel/a07.webp",
  "/img/portfolio/arte/Imobiliária/Carrossel/Slide 9.webp",
  "/img/portfolio/arte/E-commerce/Artes para anúncios/Anúncio 1/Campanha 08_08 - Anúncio STORY.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/DESKTOP.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/MOBILE.webp",
  "/img/portfolio/arte/E-commerce/Banners Site/BANNER.webp",
]);

interface CollageTile {
  src: string;
  pieceIndex: number;
  slideIndex: number;
  pieceType: string;
}

interface ActiveModalState {
  niche: PortfolioNicheCluster;
  pieceIndex: number;
  slideIndex: number;
}

interface ActiveBrandModalState {
  project: BrandIdentityProject;
  slideIndex: number;
}

function getCollageTiles(niche: PortfolioNicheCluster): CollageTile[] {
  const tiles: CollageTile[] = [];
  const seenSrc = new Set<string>();
  const seenNorm = new Set<string>();

  // Normalizador para evitar imagens equivalentes ou variações de caminho/cópia
  const normalizeSrc = (src: string) => {
    const filename = src.split("/").pop() ?? src;
    return filename.replace(/\s*\(\d+\)/g, "").toLowerCase();
  };

  const maxSlides = Math.max(
    ...niche.pieces.map((piece) => piece.images?.length ?? (piece.image ? 1 : 0)),
    0,
  );

  // 1ª Passagem: Prioriza capas de peças/carrosséis distintos do nicho
  // 2ª Passagem em diante: Slides subsequentes para completar os 9 slots sem repetição
  for (let slideIdx = 0; slideIdx < maxSlides && tiles.length < 9; slideIdx++) {
    for (
      let pieceIdx = 0;
      pieceIdx < niche.pieces.length && tiles.length < 9;
      pieceIdx++
    ) {
      const piece = niche.pieces[pieceIdx];
      const list = piece.images ?? (piece.image ? [piece.image] : []);
      const src = list[slideIdx];
      if (!src) continue;

      const norm = normalizeSrc(src);
      if (
        EXCLUDED_DUPLICATE_GRID_TILES.has(src) ||
        seenSrc.has(src) ||
        seenNorm.has(norm)
      ) {
        continue;
      }

      seenSrc.add(src);
      seenNorm.add(norm);
      tiles.push({
        src,
        pieceIndex: pieceIdx,
        slideIndex: slideIdx,
        pieceType: piece.type,
      });
    }
  }

  // Fallback de segurança para garantir fechamento perfeito de 9 tiles
  if (tiles.length < 9) {
    for (
      let pieceIdx = 0;
      pieceIdx < niche.pieces.length && tiles.length < 9;
      pieceIdx++
    ) {
      const piece = niche.pieces[pieceIdx];
      const list = piece.images ?? (piece.image ? [piece.image] : []);
      for (
        let slideIdx = 0;
        slideIdx < list.length && tiles.length < 9;
        slideIdx++
      ) {
        const src = list[slideIdx];
        if (
          !src ||
          EXCLUDED_DUPLICATE_GRID_TILES.has(src) ||
          seenSrc.has(src)
        ) {
          continue;
        }
        seenSrc.add(src);
        tiles.push({
          src,
          pieceIndex: pieceIdx,
          slideIndex: slideIdx,
          pieceType: piece.type,
        });
      }
    }
  }

  return tiles;
}

function PortfolioLightboxModal({
  modal,
  onClose,
  onSelectPiece,
  onStepSlide,
}: {
  modal: ActiveModalState;
  onClose: () => void;
  onSelectPiece: (pieceIndex: number) => void;
  onStepSlide: (delta: number) => void;
}) {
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

  useModalScrollLock(true);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(-1);
      } else if (event.key === "ArrowRight" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onStepSlide, totalSlides]);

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

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Artes do nicho ${modal.niche.niche}`}
      data-lenis-prevent
      onClick={onClose}
      className="modal-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-card-in relative flex max-h-[92dvh] w-full max-w-[520px] flex-col items-center"
      >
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
    </div>,
    document.body,
  );
}

function BrandIdentityLightboxModal({
  modal,
  onClose,
  onSelectSlide,
  onStepSlide,
}: {
  modal: ActiveBrandModalState;
  onClose: () => void;
  onSelectSlide: (slideIndex: number) => void;
  onStepSlide: (delta: number) => void;
}) {
  const dragStartXRef = useRef<number | null>(null);
  const applications = modal.project.applications.filter((app) => Boolean(app.image));
  const totalSlides = applications.length;
  const safeSlideIdx =
    totalSlides > 0 ? Math.min(modal.slideIndex, totalSlides - 1) : 0;
  const currentApp = applications[safeSlideIdx];

  useModalScrollLock(true);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(-1);
      } else if (event.key === "ArrowRight" && totalSlides > 1) {
        event.preventDefault();
        onStepSlide(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onStepSlide, totalSlides]);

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

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Identidade visual — ${modal.project.client}`}
      data-lenis-prevent
      onClick={onClose}
      className="modal-backdrop-in fixed inset-0 z-[90] flex items-center justify-center bg-black/84 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-card-in relative flex max-h-[92dvh] w-full max-w-[920px] flex-col items-center"
      >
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
    </div>,
    document.body,
  );
}

export function PortfolioDesign() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>("artes");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(DESKTOP_ITEMS_PER_PAGE);
  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);
  const [activeBrandModal, setActiveBrandModal] =
    useState<ActiveBrandModalState | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const radioGroupId = useId();

  useEffect(() => {
    const updateItemsPerPage = () => {
      // Telas mobile (abaixo de 640px - sm breakpoint) mostram 4 projetos por página
      const isMobile = window.innerWidth < 640;
      setItemsPerPage(
        isMobile ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE,
      );
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const isBrandTab = selectedCategory === "identidade-visual";

  const totalPages = Math.ceil(PORTFOLIO_NICHES.length / itemsPerPage);
  const safeCurrentPage =
    totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  // Recalcula triggers do AOS ao trocar aba ou paginação (refreshHard garante detecção imediata de nós recém-montados)
  useEffect(() => {
    const id = window.setTimeout(() => {
      AOS.refreshHard();
      AOS.refresh();
    }, 60);
    return () => window.clearTimeout(id);
  }, [selectedCategory, safeCurrentPage]);

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const currentNiches = PORTFOLIO_NICHES.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handleOpenModal = useCallback(
    (niche: PortfolioNicheCluster, pieceIndex = 0, slideIndex = 0) => {
      setActiveModal({ niche, pieceIndex, slideIndex });
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const handleModalSelectPiece = useCallback((pieceIndex: number) => {
    setActiveModal((prev) =>
      prev ? { ...prev, pieceIndex, slideIndex: 0 } : null,
    );
  }, []);

  const handleModalStepSlide = useCallback((delta: number) => {
    setActiveModal((prev) => {
      if (!prev) return null;
      const piece = prev.niche.pieces[prev.pieceIndex] ?? prev.niche.pieces[0];
      const total = piece.images?.length ?? (piece.image ? 1 : 0);
      if (total <= 1) return prev;
      return {
        ...prev,
        slideIndex: (prev.slideIndex + delta + total) % total,
      };
    });
  }, []);

  const handleOpenBrandModal = useCallback(
    (project: BrandIdentityProject, slideIndex = 0) => {
      setActiveBrandModal({ project, slideIndex });
    },
    [],
  );

  const handleCloseBrandModal = useCallback(() => {
    setActiveBrandModal(null);
  }, []);

  const handleBrandSelectSlide = useCallback((slideIndex: number) => {
    setActiveBrandModal((prev) => (prev ? { ...prev, slideIndex } : null));
  }, []);

  const handleBrandStepSlide = useCallback((delta: number) => {
    setActiveBrandModal((prev) => {
      if (!prev) return null;
      const total = prev.project.applications.filter((app) =>
        Boolean(app.image),
      ).length;
      if (total <= 1) return prev;
      return {
        ...prev,
        slideIndex: (prev.slideIndex + delta + total) % total,
      };
    });
  }, []);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    const section = document.getElementById("portfolio");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-canvas-alt py-[var(--section-y)]"
    >
      {/* Continuação das linhas verticais vindas de FeedsClientes, encerrando exatamente nos projetos (sem linha no fim da seção) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] select-none overflow-hidden sm:h-[330px] lg:h-[390px]"
      >
        <div className="mx-auto flex h-full max-w-[1240px] justify-between px-5 sm:px-8 lg:px-10">
          <span className="hidden h-full w-px bg-gradient-to-b from-border-strong via-border-subtle to-transparent lg:block" />
          <span className="hidden h-full w-px bg-gradient-to-b from-border-strong via-border-subtle to-transparent lg:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        {/* Cabeçalho monumental centralizado */}
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <SectionTitle id="portfolio-heading">
            {PORTFOLIO_DESIGN_CONTENT.title}
          </SectionTitle>
          <p className="mt-3 max-w-[58ch] font-sans text-[0.875rem] leading-[1.6] text-secondary sm:mt-4 sm:text-[0.9375rem] lg:text-[1rem]">
            {PORTFOLIO_DESIGN_CONTENT.subtitle}
          </p>

          {/* Seletor de categoria acessível (role="radiogroup" + buttons nativos para toque instantâneo no mobile) */}
          <div
            role="radiogroup"
            aria-labelledby={`portfolio-category-legend-${radioGroupId}`}
            className="mt-8 w-full max-w-[480px] sm:mt-10"
          >
            <span id={`portfolio-category-legend-${radioGroupId}`} className="sr-only">
              Escolher categoria do portfólio de design
            </span>

            <div className="relative grid grid-cols-3 items-stretch gap-1 rounded-2xl border border-border-subtle bg-surface-alt/70 p-1 sm:rounded-full">
              {PORTFOLIO_DESIGN_CONTENT.tabs.map((tab) => {
                const isChecked = selectedCategory === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="radio"
                    aria-checked={isChecked}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`relative z-10 flex min-h-[44px] cursor-pointer touch-manipulation items-center justify-center rounded-xl px-2 py-2 text-center text-[0.75rem] font-semibold leading-tight tracking-[-0.01em] transition-all duration-200 select-none sm:rounded-full sm:px-4 sm:text-[0.84rem] ${
                      isChecked
                        ? "bg-brand text-on-brand shadow-sm dark:bg-brand"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* ==================== GRADE MINIMALISTA: COLAGEM 3×3 POR NICHO (SEM CARD) ==================== */}
        {selectedCategory === "artes" && (
          <div key="artes" className="mt-10 sm:mt-12 lg:mt-14">
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
              {currentNiches.map((nicheCluster, nicheIdx) => {
                const collageTiles = getCollageTiles(nicheCluster);

                return (
                  <div
                    key={nicheCluster.id}
                    data-aos="fade-up"
                    data-aos-delay={(nicheIdx % 2) * 90}
                  >
                    <article className="group flex flex-col">
                      {/* Mosaico 3×3 contínuo com cantos arredondados e sem cor de borda/fundo */}
                      <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px]">
                        <div className="grid grid-cols-3 gap-0">
                          {collageTiles.map((tile, tileIdx) => (
                            <button
                              key={`${nicheCluster.id}-${tile.src}-${tileIdx}`}
                              type="button"
                              onClick={() =>
                                handleOpenModal(
                                  nicheCluster,
                                  tile.pieceIndex,
                                  tile.slideIndex,
                                )
                              }
                              aria-label={`Ampliar ${tile.pieceType} de ${nicheCluster.niche}`}
                              className="group/tile relative aspect-[4/5] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:z-10"
                            >
                              <SkeletonImage
                                src={tile.src}
                                alt={`${tile.pieceType} — ${nicheCluster.niche}`}
                                fill
                                sizes="(max-width: 768px) 32vw, 195px"
                                draggable={false}
                                skeletonTone="theme"
                                className="pointer-events-none object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover/tile:scale-[1.06]"
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Rodapé minimalista fora do bloco: Título à esquerda + botão fixo "Ver mais" à direita */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-0.5 sm:mt-5">
                        <h3 className="font-display text-[1.1875rem] font-semibold leading-[1.2] tracking-[-0.025em] text-primary sm:text-[1.3125rem]">
                          <button
                            type="button"
                            onClick={() => handleOpenModal(nicheCluster, 0, 0)}
                            className="cursor-pointer text-left transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac"
                          >
                            {nicheCluster.niche}
                          </button>
                        </h3>

                        <button
                          type="button"
                          onClick={() => handleOpenModal(nicheCluster, 0, 0)}
                          aria-label={`Ver mais artes de ${nicheCluster.niche}`}
                          className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-4 py-1.5 font-sans text-[0.8125rem] font-medium leading-none tracking-[-0.01em] text-primary shadow-[0_1px_3px_rgba(8,8,10,0.06)] transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:border-brand/45 hover:text-brand dark:border-white/15 dark:bg-white/[0.06] dark:text-[#F7F7F5] dark:shadow-none dark:hover:border-brand-accent/55 dark:hover:bg-white/[0.1] dark:hover:text-brand-lilac"
                        >
                          <span>Ver mais</span>
                          <FiArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          />
                        </button>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Paginação Limpa e Editorial */}
            {totalPages > 1 && (
              <nav
                aria-label="Paginação do portfólio de artes"
                className="mt-12 flex items-center justify-center gap-2 sm:mt-14"
              >
                <button
                  type="button"
                  onClick={() =>
                    handlePageChange(Math.max(1, safeCurrentPage - 1))
                  }
                  disabled={safeCurrentPage === 1}
                  aria-label="Página anterior"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-transparent px-2 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-brand disabled:pointer-events-none disabled:opacity-35 dark:hover:text-brand-lilac"
                >
                  <FiArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => {
                      const isCurrent = page === safeCurrentPage;
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          aria-current={isCurrent ? "page" : undefined}
                          aria-label={`Ir para página ${page}`}
                          className={`h-9 w-9 cursor-pointer rounded-full font-sans text-[0.8125rem] font-semibold transition-colors duration-200 ${
                            isCurrent
                              ? "bg-brand text-on-brand shadow-xs"
                              : "text-secondary hover:text-primary"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    },
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePageChange(Math.min(totalPages, safeCurrentPage + 1))
                  }
                  disabled={safeCurrentPage === totalPages}
                  aria-label="Próxima página"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-transparent px-2 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-brand disabled:pointer-events-none disabled:opacity-35 dark:hover:text-brand-lilac"
                >
                  <span className="hidden sm:inline">Próxima</span>
                  <FiArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </nav>
            )}
          </div>
        )}

        {/* ==================== GRADE: IDENTIDADE VISUAL (MINIMALISTA SEM CARD) ==================== */}
        {selectedCategory === "identidade-visual" && (
          <div
            key="identidade-visual"
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:gap-x-10 lg:gap-y-14"
          >
            {BRAND_IDENTITY_PROJECTS.map((project, projectIdx) => {
              const [heroApp, ...restApps] = project.applications;
              const previewApps = restApps.slice(0, 3);

              return (
                <div
                  key={project.id}
                  data-aos="fade-up"
                  data-aos-delay={(projectIdx % 2) * 90}
                >
                  <article className="group flex flex-col">
                    {/* Colagem limpa com cantos arredondados e sem cor de borda/fundo */}
                    <div className="overflow-hidden rounded-[22px] sm:rounded-[26px]">
                      {/* Imagem principal (Hero do projeto) */}
                      {heroApp?.image && (
                        <button
                          type="button"
                          onClick={() => handleOpenBrandModal(project, 0)}
                          aria-label={`Ampliar ${heroApp.label} — ${project.client}`}
                          className="group/tile relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:z-10"
                        >
                          <SkeletonImage
                            src={heroApp.image}
                            alt={`${project.client} — ${heroApp.label}`}
                            fill
                            sizes="(max-width: 768px) 94vw, 560px"
                            draggable={false}
                            skeletonTone="theme"
                            className="pointer-events-none object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover/tile:scale-[1.03]"
                          />
                        </button>
                      )}

                      {/* Faixa de 3 aplicações em colagem contínua */}
                      <div className="grid grid-cols-3 gap-0">
                        {previewApps.map((app, idx) =>
                          app.image ? (
                            <button
                              key={app.id}
                              type="button"
                              onClick={() =>
                                handleOpenBrandModal(project, idx + 1)
                              }
                              aria-label={`Ampliar ${app.label} — ${project.client}`}
                              className="group/tile relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 focus-visible:z-10"
                            >
                              <SkeletonImage
                                src={app.image}
                                alt={`${project.client} — ${app.label}`}
                                fill
                                sizes="(max-width: 768px) 32vw, 195px"
                                draggable={false}
                                skeletonTone="theme"
                                className="pointer-events-none object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover/tile:scale-[1.06]"
                              />
                            </button>
                          ) : null,
                        )}
                      </div>
                    </div>

                    {/* Rodapé minimalista fora da colagem */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-0.5 sm:mt-5">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-[1.1875rem] font-semibold leading-[1.2] tracking-[-0.025em] text-primary sm:text-[1.3125rem]">
                          <button
                            type="button"
                            onClick={() => handleOpenBrandModal(project, 0)}
                            className="cursor-pointer text-left transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac"
                          >
                            {project.client}
                          </button>
                        </h3>
                        <div
                          aria-label={`Paleta de cores de ${project.client}`}
                          className="flex items-center gap-1"
                        >
                          {project.palette.map((color) => (
                            <span
                              key={color}
                              title={color}
                              className="h-3 w-3 rounded-full border border-border-strong"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenBrandModal(project, 0)}
                        aria-label={`Ver projeto completo de ${project.client}`}
                        className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-white px-4 py-1.5 font-sans text-[0.8125rem] font-medium leading-none tracking-[-0.01em] text-primary shadow-[0_1px_3px_rgba(8,8,10,0.06)] transition-all duration-200 ease-[var(--ease-elevato)] hover:-translate-y-px hover:border-brand/45 hover:text-brand dark:border-white/15 dark:bg-white/[0.06] dark:text-[#F7F7F5] dark:shadow-none dark:hover:border-brand-accent/55 dark:hover:bg-white/[0.1] dark:hover:text-brand-lilac"
                      >
                        <span>Ver mais</span>
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}

        {/* ==================== VÍDEOS INSTITUCIONAIS / CAMPANHAS (16:9) ==================== */}
        {selectedCategory === "videos-institucionais" && (
          <div key="videos-institucionais" className="mt-10 sm:mt-12 lg:mt-14">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
              {INSTITUCIONAL_VIDEO_WORKS.map((video, index) => (
                <article
                  key={video.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 120}
                  className="flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideoIndex(index)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHoveredVideoId(video.id);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHoveredVideoId(null);
                    }}
                    aria-label={`Reproduzir ${video.title} em tela cheia`}
                    className="group relative aspect-[16/9] w-full cursor-pointer touch-manipulation overflow-hidden rounded-[22px] border-0 bg-[#111116] text-left shadow-[0_14px_34px_-14px_rgba(8,8,10,0.28)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(108,43,255,0.32)] focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <SkeletonImage
                      src={video.poster}
                      alt={video.title || ""}
                      fill
                      sizes="(max-width: 640px) 96vw, (max-width: 1024px) 48vw, 600px"
                      className="object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover:scale-[1.03]"
                    />

                    {/* Carrega o stream do vídeo APENAS se o usuário estiver com o cursor sobre ele */}
                    {hoveredVideoId === video.id && (
                      <video
                        src={video.videoUrl}
                        poster={video.poster}
                        muted
                        loop
                        autoPlay
                        playsInline
                        preload="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
                    />

                    {/* Botão de ação na parte inferior: clique para ver em tela cheia (sem fundo) */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex items-center justify-center px-2 sm:bottom-4">
                      <span className="inline-flex items-center gap-1.5 bg-transparent px-2 py-1 text-[11px] font-medium tracking-tight text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] [transform:translateZ(0)] [-webkit-font-smoothing:subpixel-antialiased] transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:scale-105 group-hover:text-white sm:text-[12px]">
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

                  <div className="mt-3.5 px-1">
                    <h3 className="font-display text-[1.0625rem] font-semibold leading-tight text-primary sm:text-[1.125rem]">
                      {video.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal lightbox para explorar vídeos institucionais */}
      {activeVideoIndex !== null && (
        <VideoModal
          videos={INSTITUCIONAL_VIDEO_WORKS}
          activeIndex={activeVideoIndex}
          onClose={() => setActiveVideoIndex(null)}
          onSelectIndex={(nextIdx) => setActiveVideoIndex(nextIdx)}
        />
      )}

      {/* Modal lightbox para explorar todos os carrosséis e slides do nicho */}
      {activeModal && (
        <PortfolioLightboxModal
          modal={activeModal}
          onClose={handleCloseModal}
          onSelectPiece={handleModalSelectPiece}
          onStepSlide={handleModalStepSlide}
        />
      )}

      {/* Modal lightbox para explorar todas as lâminas de Identidade Visual */}
      {activeBrandModal && (
        <BrandIdentityLightboxModal
          modal={activeBrandModal}
          onClose={handleCloseBrandModal}
          onSelectSlide={handleBrandSelectSlide}
          onStepSlide={handleBrandStepSlide}
        />
      )}

      {/* Degradê suave no fim da seção caindo para o canvas de Posicionamento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-canvas sm:h-24"
      />
    </section>
  );
}
