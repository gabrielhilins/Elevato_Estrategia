"use client";

import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";
import AOS from "aos";
import {
  FiArrowLeft,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import {
  BRAND_IDENTITY_PROJECTS,
  PORTFOLIO_DESIGN_CONTENT,
  PORTFOLIO_NICHES,
  type PortfolioCategory,
} from "@/data/portfolio";
import { ArtVisual, BrandApplicationVisual } from "./PortfolioArtworkPreview";
import { SectionTitle } from "@/components/ui/SectionTitle";

const DESKTOP_ITEMS_PER_PAGE = 6;
const MOBILE_ITEMS_PER_PAGE = 4;
const SWIPE_THRESHOLD_PX = 35;

export function PortfolioDesign() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("artes");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(DESKTOP_ITEMS_PER_PAGE);
  const radioGroupId = useId();

  useEffect(() => {
    const updateItemsPerPage = () => {
      // Telas mobile (abaixo de 640px - sm breakpoint) mostram 4 cards por página
      const isMobile = window.innerWidth < 640;
      setItemsPerPage(isMobile ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE);
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  // Guarda qual formato está ativo em cada nicho (ex: { "nicho-saude-estetica": 0 })
  const [activePiecePerNiche, setActivePiecePerNiche] = useState<Record<string, number>>({});

  // Guarda qual slide/imagem está ativo em cada formato do nicho (ex: { "nicho-oticas:otic-c1": 2 })
  const [activeSlidePerFormat, setActiveSlidePerFormat] = useState<Record<string, number>>({});

  // Suporte a swipe/arraste touch e mouse em cada card
  const dragCoordRef = useRef<{ formatKey: string; startX: number } | null>(null);

  const isBrandTab = selectedCategory === "identidade-visual";

  const totalPages = Math.ceil(PORTFOLIO_NICHES.length / itemsPerPage);
  const safeCurrentPage = totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  // Recalcula triggers do AOS ao trocar aba ou paginação
  useEffect(() => {
    const id = window.setTimeout(() => AOS.refresh(), 60);
    return () => window.clearTimeout(id);
  }, [selectedCategory, safeCurrentPage]);

  // Reseta todos os cards para o conteúdo 1 (e slide 1) sempre que a seção sair da tela
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let wasVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;

        if (entry.isIntersecting) {
          wasVisible = true;
        } else if (wasVisible) {
          wasVisible = false;
          setActivePiecePerNiche({});
          setActiveSlidePerFormat({});
        }
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const currentNiches = PORTFOLIO_NICHES.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectFormat = useCallback((nicheId: string, pieceIndex: number) => {
    setActivePiecePerNiche((prev) => ({
      ...prev,
      [nicheId]: pieceIndex,
    }));
  }, []);

  const handleStepSlide = useCallback(
    (formatKey: string, totalSlides: number, delta: number) => {
      setActiveSlidePerFormat((prev) => {
        const current = prev[formatKey] ?? 0;
        const next = (current + delta + totalSlides) % totalSlides;
        return {
          ...prev,
          [formatKey]: next,
        };
      });
    },
    []
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>, formatKey: string) => {
    dragCoordRef.current = { formatKey, startX: e.clientX };
  };

  const handlePointerUp = (
    e: PointerEvent<HTMLDivElement>,
    formatKey: string,
    totalSlides: number
  ) => {
    if (!dragCoordRef.current || dragCoordRef.current.formatKey !== formatKey) return;
    const diff = e.clientX - dragCoordRef.current.startX;
    dragCoordRef.current = null;

    if (Math.abs(diff) > SWIPE_THRESHOLD_PX && totalSlides > 1) {
      if (diff < 0) {
        // swipe para a esquerda -> próximo slide
        handleStepSlide(formatKey, totalSlides, 1);
      } else {
        // swipe para a direita -> slide anterior
        handleStepSlide(formatKey, totalSlides, -1);
      }
    }
  };

  const handlePointerCancel = () => {
    dragCoordRef.current = null;
  };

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
      {/* Continuação das linhas verticais vindas de FeedsClientes, encerrando exatamente nos cards (sem linha no fim da seção) */}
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
          <SectionTitle id="portfolio-heading">{PORTFOLIO_DESIGN_CONTENT.title}</SectionTitle>
          <p className="mt-3 max-w-[58ch] font-sans text-[0.875rem] leading-[1.6] text-secondary sm:mt-4 sm:text-[0.9375rem] lg:text-[1rem]">
            {PORTFOLIO_DESIGN_CONTENT.subtitle}
          </p>

          {/* Seletor Radio Button limpo e editorial (Artes | Identidade visual) */}
          <fieldset
            data-aos="zoom-in"
            data-aos-delay="120"
            className="mt-8 w-full max-w-[320px] sm:mt-10"
          >
            <legend className="sr-only">Escolher categoria do portfólio de design</legend>

            <div className="relative grid grid-cols-2 rounded-full border border-border-subtle p-1">
              {/* Indicador deslizante ativo */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(50%-4px)] rounded-full bg-brand shadow-sm transition-transform duration-300 ease-[var(--ease-elevato)] ${
                  isBrandTab ? "translate-x-full" : "translate-x-0"
                }`}
              />

              {PORTFOLIO_DESIGN_CONTENT.tabs.map((tab) => {
                const isChecked = selectedCategory === tab.id;

                return (
                  <label
                    key={tab.id}
                    className={`relative z-10 flex min-h-[40px] cursor-pointer items-center justify-center rounded-full px-4 py-2 text-[0.8125rem] font-semibold tracking-[-0.01em] transition-colors duration-200 select-none sm:text-[0.875rem] ${
                      isChecked
                        ? "text-on-brand"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`portfolio-design-category-${radioGroupId}`}
                      value={tab.id}
                      checked={isChecked}
                      onChange={() => setSelectedCategory(tab.id)}
                      className="peer sr-only"
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </header>

        {/* ==================== GRADE: ARTES POR NICHO ==================== */}
        {selectedCategory === "artes" && (
          <div
            key="artes"
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-9 sm:mt-11 lg:mt-12"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
              {currentNiches.map((nicheCluster) => {
                const activePieceIdx = activePiecePerNiche[nicheCluster.id] ?? 0;
                const currentPiece =
                  nicheCluster.pieces[activePieceIdx] ?? nicheCluster.pieces[0];

                const formatKey = `${nicheCluster.id}:${currentPiece.id}`;
                const totalSlides = currentPiece.images?.length ?? (currentPiece.image ? 1 : 1);
                const activeSlideIdx = activeSlidePerFormat[formatKey] ?? 0;

                return (
                  <article
                    key={nicheCluster.id}
                    className="group relative flex flex-col overflow-hidden rounded-[20px] border border-border-subtle bg-surface shadow-[0_6px_22px_-12px_rgba(8,8,10,0.08)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_18px_38px_-14px_rgba(108,43,255,0.2)] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] dark:hover:border-brand-accent/45 dark:hover:shadow-[0_18px_40px_-14px_rgba(108,43,255,0.28)]"
                  >
                    {/* Visual da Peça ativa com proporção vertical 4:5 + Navegação de Slides */}
                    <div
                      onPointerDown={(e) => handlePointerDown(e, formatKey)}
                      onPointerUp={(e) => handlePointerUp(e, formatKey, totalSlides)}
                      onPointerCancel={handlePointerCancel}
                      className="relative aspect-[4/5] w-full cursor-grab overflow-hidden bg-[#111116] select-none active:cursor-grabbing"
                    >
                      <ArtVisual
                        piece={currentPiece}
                        client={nicheCluster.niche}
                        accent={nicheCluster.accent}
                        surfaceTint={nicheCluster.surfaceTint}
                        activeSlideIndex={activeSlideIdx}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                      />

                      {/* Botões Prev / Next para navegar pelos slides do formato selecionado */}
                      {totalSlides > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStepSlide(formatKey, totalSlides, -1);
                            }}
                            aria-label={`Slide anterior de ${currentPiece.type} — ${nicheCluster.niche}`}
                            className="absolute left-2.5 top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/85 hover:border-white/40 active:scale-95"
                          >
                            <FiChevronLeft aria-hidden="true" className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStepSlide(formatKey, totalSlides, 1);
                            }}
                            aria-label={`Próximo slide de ${currentPiece.type} — ${nicheCluster.niche}`}
                            className="absolute right-2.5 top-1/2 z-20 -translate-y-1/2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/85 hover:border-white/40 active:scale-95"
                          >
                            <FiChevronRight aria-hidden="true" className="h-4 w-4" />
                          </button>

                          {/* Indicador de posição / contador dos slides do formato */}
                          <div className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-sans text-[10.5px] font-medium text-white/90 backdrop-blur-md">
                            {activeSlideIdx + 1} / {totalSlides}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Detalhes do Nicho e Seletor dos Formatos */}
                    <div className="flex flex-1 flex-col justify-between p-4.5 sm:p-5">
                      <div>
                        {/* Mini texto de apoio indicando o nicho + micro-acento diagonal */}
                        <div className="flex items-center justify-between">
                          <span className="block font-editorial text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand dark:text-brand-lilac">
                            Nicho
                          </span>
                          <span
                            aria-hidden="true"
                            className="font-sans text-xs text-brand/45 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand dark:text-brand-lilac/45 dark:group-hover:text-brand-lilac"
                          >
                            ↗
                          </span>
                        </div>

                        {/* Título do Nicho */}
                        <h3 className="mt-1 font-display text-[1.125rem] font-bold leading-[1.25] tracking-[-0.02em] text-primary">
                          {nicheCluster.niche}
                        </h3>

                        {/* Texto de apoio instruindo a UX */}
                        <p className="mt-1.5 font-sans text-[0.8125rem] leading-[1.5] text-secondary">
                          Escolha uma opção de conteúdo:
                        </p>
                      </div>

                      {/* Botões para trocar o tipo de peça dentro deste nicho */}
                      <div className="mt-4 border-t border-border-subtle pt-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {nicheCluster.pieces.map((piece, pieceIndex) => {
                            const isPieceSelected = pieceIndex === activePieceIdx;
                            return (
                              <button
                                key={piece.id}
                                type="button"
                                onClick={() =>
                                  handleSelectFormat(nicheCluster.id, pieceIndex)
                                }
                                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-200 ${
                                  isPieceSelected
                                    ? "bg-brand text-white shadow-xs"
                                    : "border border-border-subtle text-secondary hover:border-brand/40 hover:text-primary"
                                }`}
                              >
                                {piece.type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Paginação Limpa e Editorial (sem clichês) */}
            {totalPages > 1 && (
              <nav
                aria-label="Paginação do portfólio de artes"
                className="mt-10 flex items-center justify-center gap-2 sm:mt-12"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(Math.max(1, safeCurrentPage - 1))}
                  disabled={safeCurrentPage === 1}
                  aria-label="Página anterior"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-transparent px-2 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-brand disabled:pointer-events-none disabled:opacity-35 dark:hover:text-brand-lilac"
                >
                  <FiArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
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
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(Math.min(totalPages, safeCurrentPage + 1))}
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

        {/* ==================== GRADE: IDENTIDADE VISUAL (AGRUPADA POR PROJETO) ==================== */}
        {selectedCategory === "identidade-visual" && (
          <div
            key="identidade-visual"
            data-aos="zoom-in-up"
            className="mt-9 grid grid-cols-1 gap-6 sm:mt-11 lg:mt-12 lg:grid-cols-2 lg:gap-7"
          >
            {BRAND_IDENTITY_PROJECTS.map((project) => {
              const [markApp, appTwo, appThree, appFour] = project.applications;

              return (
                <article
                  key={project.id}
                  className="group relative flex flex-col overflow-hidden rounded-[22px] border border-border-subtle bg-surface p-4 shadow-[0_8px_28px_-14px_rgba(8,8,10,0.08)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_20px_44px_-16px_rgba(108,43,255,0.2)] sm:p-5 dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.5)] dark:hover:border-brand-accent/45 dark:hover:shadow-[0_22px_48px_-16px_rgba(108,43,255,0.28)]"
                >
                  {/* Conjunto visual: Marca principal + Aplicações agrupadas */}
                  <div className="flex flex-col gap-2.5">
                    {/* Linha 1: Marca principal (destaque) + Aplicação 1 */}
                    <div className="grid grid-cols-12 gap-2.5">
                      {markApp && (
                        <div
                          className="group/slot relative col-span-7 h-[164px] overflow-hidden rounded-[14px] border border-border-subtle text-left sm:h-[194px]"
                        >
                          <BrandApplicationVisual
                            application={markApp}
                            client={project.client}
                            palette={project.palette}
                            sizes="(max-width: 1024px) 55vw, 340px"
                          />
                        </div>
                      )}

                      {appTwo && (
                        <div
                          className="group/slot relative col-span-5 h-[164px] overflow-hidden rounded-[14px] border border-border-subtle text-left sm:h-[194px]"
                        >
                          <BrandApplicationVisual
                            application={appTwo}
                            client={project.client}
                            palette={project.palette}
                            compact
                            sizes="(max-width: 1024px) 38vw, 240px"
                          />
                        </div>
                      )}
                    </div>

                    {/* Linha 2: Aplicações 2 e 3 lado a lado */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {[appThree, appFour].map((app) => {
                        if (!app) return null;

                        return (
                          <div
                            key={app.id}
                            className="group/slot relative h-[116px] overflow-hidden rounded-[14px] border border-border-subtle text-left sm:h-[132px]"
                          >
                            <BrandApplicationVisual
                              application={app}
                              client={project.client}
                              palette={project.palette}
                              compact
                              sizes="(max-width: 1024px) 45vw, 280px"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Informações do Projeto */}
                  <div className="mt-4 flex flex-1 flex-col justify-between px-1 pt-1 sm:mt-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-editorial text-[10.5px] font-medium uppercase tracking-[0.16em] text-brand dark:text-brand-lilac">
                          {project.segment}
                        </span>

                        {/* Paleta da marca */}
                        <div
                          aria-label={`Paleta de cores de ${project.client}`}
                          className="flex items-center gap-1.5"
                        >
                          {project.palette.map((color) => (
                            <span
                              key={color}
                              title={color}
                              className="h-3.5 w-3.5 rounded-full border border-border-strong shadow-xs"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="mt-1.5 font-display text-[1.25rem] font-bold leading-[1.2] tracking-[-0.02em] text-primary sm:text-[1.35rem]">
                        {project.client}
                      </h3>

                      <p className="mt-2 font-sans text-[0.875rem] leading-[1.58] text-secondary">
                        {project.summary}
                      </p>
                    </div>

                    {/* Entregáveis */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
                      <p className="font-sans text-[0.8125rem] text-muted">
                        {project.deliverables.join(" · ")}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Degradê suave no fim da seção caindo para a cor de Posicionamento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[var(--violet-deep-a)]/18 sm:h-20 dark:to-[var(--violet-deep-a)]/55"
      />
    </section>
  );
}
