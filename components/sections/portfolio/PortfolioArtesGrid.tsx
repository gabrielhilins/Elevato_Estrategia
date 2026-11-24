"use client";

import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import type { PortfolioNicheCluster } from "@/data/portfolio";
import { getCollageTiles } from "./portfolio-collage";

interface PortfolioArtesGridProps {
  niches: readonly PortfolioNicheCluster[];
  currentPage: number;
  totalPages: number;
  onOpenModal: (
    niche: PortfolioNicheCluster,
    pieceIndex?: number,
    slideIndex?: number,
  ) => void;
  onPageChange: (page: number) => void;
}

export function PortfolioArtesGrid({
  niches,
  currentPage,
  totalPages,
  onOpenModal,
  onPageChange,
}: PortfolioArtesGridProps) {
  return (
    <div className="mt-10 sm:mt-12 lg:mt-14">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
        {niches.map((nicheCluster, nicheIdx) => {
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
                          onOpenModal(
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
                      onClick={() => onOpenModal(nicheCluster, 0, 0)}
                      className="cursor-pointer text-left transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac"
                    >
                      {nicheCluster.niche}
                    </button>
                  </h3>

                  <button
                    type="button"
                    onClick={() => onOpenModal(nicheCluster, 0, 0)}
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
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label="Página anterior"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-transparent px-2 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-brand disabled:pointer-events-none disabled:opacity-35 dark:hover:text-brand-lilac"
          >
            <FiArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="flex items-center gap-1.5 px-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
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
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            aria-label="Próxima página"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 bg-transparent px-2 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-brand disabled:pointer-events-none disabled:opacity-35 dark:hover:text-brand-lilac"
          >
            <span className="hidden sm:inline">Próxima</span>
            <FiArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </nav>
      )}
    </div>
  );
}
