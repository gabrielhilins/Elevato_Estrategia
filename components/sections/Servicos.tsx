"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useMouseDragScroll } from "@/components/scroll/useMouseDragScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import {
  FEATURED_SERVICE_INDEX,
  SERVICES,
  type ServiceItem,
} from "@/data/servicos";
import { ServiceModal } from "./ServiceModal";
import { ServiceCard } from "./servicos/ServiceCard";

export function Servicos() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(FEATURED_SERVICE_INDEX);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null,
  );

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const track = trackRef.current;
      const card = cardRefs.current[index];
      if (!track || !card) return;

      const targetLeft =
        card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior,
      });
      setActiveIndex(index);
    },
    [],
  );

  const { isDragging, findClosestIndex, pointerHandlers } = useMouseDragScroll({
    trackRef,
    itemRefs: cardRefs,
    onSelectClosest: scrollToSlide,
  });

  // No mobile, inicia o carrossel centralizado diretamente no Elevato Pulso
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 640) return;

    const track = trackRef.current;
    const featuredCard = cardRefs.current[FEATURED_SERVICE_INDEX];
    if (!track || !featuredCard) return;

    const targetLeft =
      featuredCard.offsetLeft -
      (track.clientWidth - featuredCard.clientWidth) / 2;
    track.scrollLeft = Math.max(0, targetLeft);
  }, []);

  const handleTrackScroll = useCallback(() => {
    const closestIndex = findClosestIndex();
    setActiveIndex((prev) => (prev === closestIndex ? prev : closestIndex));
  }, [findClosestIndex]);

  const handlePrevDesktop = () => {
    scrollToSlide(Math.max(0, activeIndex - 1));
  };

  const handleNextDesktop = () => {
    scrollToSlide(Math.min(SERVICES.length - 1, activeIndex + 1));
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="relative flex min-h-screen w-full scroll-mt-20 flex-col justify-center overflow-x-clip bg-canvas-alt py-[var(--section-y)]"
    >
      {/* Pauta Quíntupla de 1px no plano de fundo direito */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="mx-auto flex h-full max-w-[1240px] justify-end px-5 sm:px-8 lg:px-10">
          <div className="hidden h-full grid-cols-5 gap-8 opacity-45 sm:grid dark:opacity-25">
            {Array.from({ length: 5 }).map((_, idx) => (
              <span
                key={idx}
                className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-0 sm:px-6 lg:px-8">
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-0"
        >
          <SectionTitle id="servicos-heading">Serviços</SectionTitle>
          <p className="mt-2 font-sans text-[0.875rem] font-medium tracking-[0.01em] text-secondary sm:mt-2.5 sm:text-[0.9375rem] lg:text-[1rem]">
            Conheça nossas soluções
          </p>
        </header>

        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="relative mt-7 sm:mt-11 lg:mt-14"
        >
          <button
            type="button"
            onClick={handlePrevDesktop}
            disabled={activeIndex === 0}
            aria-label="Serviço anterior"
            className="absolute left-1 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/95 text-primary shadow-lg backdrop-blur-md transition-all duration-200 hover:border-brand/40 hover:bg-surface hover:text-brand disabled:pointer-events-none disabled:opacity-25 sm:flex lg:-left-3 lg:h-12 lg:w-12 dark:hover:text-brand-lilac"
          >
            <FiChevronLeft aria-hidden="true" className="h-5 w-5 stroke-[2.2]" />
          </button>

          <button
            type="button"
            onClick={handleNextDesktop}
            disabled={activeIndex >= SERVICES.length - 1}
            aria-label="Próximo serviço"
            className="absolute right-1 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-subtle bg-surface/95 text-primary shadow-lg backdrop-blur-md transition-all duration-200 hover:border-brand/40 hover:bg-surface hover:text-brand disabled:pointer-events-none disabled:opacity-25 sm:flex lg:-right-3 lg:h-12 lg:w-12 dark:hover:text-brand-lilac"
          >
            <FiChevronRight aria-hidden="true" className="h-5 w-5 stroke-[2.2]" />
          </button>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onPointerDown={pointerHandlers.onPointerDown}
            onPointerMove={pointerHandlers.onPointerMove}
            onPointerUp={pointerHandlers.onPointerUp}
            onPointerCancel={pointerHandlers.onPointerCancel}
            aria-label="Lista de soluções da Elevato"
            className={`flex gap-3.5 overflow-x-auto px-[max(1.25rem,calc((100%-min(84vw,340px))/2))] py-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:px-8 sm:py-5 lg:gap-6 lg:px-10 ${
              isDragging
                ? "cursor-grabbing snap-none scroll-auto"
                : "cursor-grab snap-x snap-mandatory"
            }`}
          >
            {SERVICES.map((service, index) => (
              <div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="w-[84vw] max-w-[340px] shrink-0 snap-center sm:w-[calc((100%-20px)/2)] sm:max-w-none md:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
              >
                <ServiceCard
                  service={service}
                  onSelectService={setSelectedService}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores do carrossel (apenas no mobile) */}
        <div
          role="tablist"
          aria-label="Selecionar serviço"
          className="mt-3 flex items-center justify-center gap-2 px-5 sm:hidden"
        >
          {SERVICES.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ver ${service.name}`}
                onClick={() => scrollToSlide(index)}
                className="flex h-8 items-center justify-center px-0.5"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ease-[var(--ease-elevato)] ${
                    isActive
                      ? "w-6 bg-brand dark:bg-brand-accent"
                      : "w-2 bg-border-strong hover:bg-brand/50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
