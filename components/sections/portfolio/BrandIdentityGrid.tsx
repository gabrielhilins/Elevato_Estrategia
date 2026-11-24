"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import type { BrandIdentityProject } from "@/data/portfolio";

interface BrandIdentityGridProps {
  projects: readonly BrandIdentityProject[];
  onOpenBrandModal: (
    project: BrandIdentityProject,
    slideIndex?: number,
  ) => void;
}

export function BrandIdentityGrid({
  projects,
  onOpenBrandModal,
}: BrandIdentityGridProps) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:gap-x-10 lg:gap-y-14">
      {projects.map((project, projectIdx) => {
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
                {heroApp?.image && (
                  <button
                    type="button"
                    onClick={() => onOpenBrandModal(project, 0)}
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

                <div className="grid grid-cols-3 gap-0">
                  {previewApps.map((app, idx) =>
                    app.image ? (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => onOpenBrandModal(project, idx + 1)}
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
                      onClick={() => onOpenBrandModal(project, 0)}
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
                  onClick={() => onOpenBrandModal(project, 0)}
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
  );
}
