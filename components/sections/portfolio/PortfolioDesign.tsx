"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import AOS from "aos";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { VideoModal } from "@/components/sections/VideoModal";
import {
  BRAND_IDENTITY_PROJECTS,
  PORTFOLIO_DESIGN_CONTENT,
  PORTFOLIO_NICHES,
  type BrandIdentityProject,
  type PortfolioCategory,
  type PortfolioNicheCluster,
} from "@/data/portfolio";
import { INSTITUCIONAL_VIDEO_WORKS } from "@/data/videos";
import { BrandIdentityGrid } from "./BrandIdentityGrid";
import { BrandIdentityLightboxModal } from "./BrandIdentityLightboxModal";
import { InstitutionalVideosGrid } from "./InstitutionalVideosGrid";
import { PortfolioArtesGrid } from "./PortfolioArtesGrid";
import { PortfolioLightboxModal } from "./PortfolioLightboxModal";
import type { ActiveBrandModalState, ActiveModalState } from "./portfolio-collage";

const DESKTOP_ITEMS_PER_PAGE = 6;
const MOBILE_ITEMS_PER_PAGE = 4;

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

  const totalPages = Math.ceil(PORTFOLIO_NICHES.length / itemsPerPage);
  const safeCurrentPage =
    totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  // Recalcula triggers do AOS ao trocar aba ou paginação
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

  const handleCloseModal = useCallback(() => setActiveModal(null), []);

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

  const handleCloseBrandModal = useCallback(() => setActiveBrandModal(null), []);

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

  const handlePageChange = useCallback((newPage: number) => {
    setCurrentPage(newPage);
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative w-full scroll-mt-20 overflow-x-clip bg-canvas-alt py-[var(--section-y)]"
    >
      {/* Continuação das linhas verticais vindas de FeedsClientes, encerrando exatamente nos projetos */}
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

          <div
            role="radiogroup"
            aria-labelledby={`portfolio-category-legend-${radioGroupId}`}
            className="mt-8 w-full max-w-[480px] sm:mt-10"
          >
            <span
              id={`portfolio-category-legend-${radioGroupId}`}
              className="sr-only"
            >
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

        {selectedCategory === "artes" && (
          <PortfolioArtesGrid
            key="artes"
            niches={currentNiches}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onOpenModal={handleOpenModal}
            onPageChange={handlePageChange}
          />
        )}

        {selectedCategory === "identidade-visual" && (
          <BrandIdentityGrid
            key="identidade-visual"
            projects={BRAND_IDENTITY_PROJECTS}
            onOpenBrandModal={handleOpenBrandModal}
          />
        )}

        {selectedCategory === "videos-institucionais" && (
          <InstitutionalVideosGrid
            key="videos-institucionais"
            videos={INSTITUCIONAL_VIDEO_WORKS}
            onSelectVideo={setActiveVideoIndex}
          />
        )}
      </div>

      {activeVideoIndex !== null && (
        <VideoModal
          videos={INSTITUCIONAL_VIDEO_WORKS}
          activeIndex={activeVideoIndex}
          onClose={() => setActiveVideoIndex(null)}
          onSelectIndex={setActiveVideoIndex}
        />
      )}

      {activeModal && (
        <PortfolioLightboxModal
          modal={activeModal}
          onClose={handleCloseModal}
          onSelectPiece={handleModalSelectPiece}
          onStepSlide={handleModalStepSlide}
        />
      )}

      {activeBrandModal && (
        <BrandIdentityLightboxModal
          modal={activeBrandModal}
          onClose={handleCloseBrandModal}
          onSelectSlide={handleBrandSelectSlide}
          onStepSlide={handleBrandStepSlide}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-canvas sm:h-24"
      />
    </section>
  );
}
