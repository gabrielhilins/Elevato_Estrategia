"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import { ServiceModal } from "./ServiceModal";
import type { IconType } from "react-icons";
import {
  FiArrowUpRight,
  FiBarChart2,
  FiBookOpen,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiCompass,
  FiCpu,
  FiEdit3,
  FiGlobe,
  FiLayers,
  FiLayout,
  FiMap,
  FiPenTool,
  FiRefreshCw,
  FiSearch,
  FiShare2,
  FiSliders,
  FiSmartphone,
  FiStar,
  FiType,
  FiVideo,
  FiZap,
} from "react-icons/fi";
import {
  FEATURED_SERVICE_INDEX,
  SERVICES,
  type ServiceIconKey,
  type ServiceItem,
} from "@/data/servicos";
import { SectionTitle } from "@/components/ui/SectionTitle";

const DELIVERABLE_ICONS: Record<ServiceIconKey, IconType> = {
  share: FiShare2,
  edit: FiEdit3,
  video: FiVideo,
  zap: FiZap,
  calendar: FiCalendar,
  smartphone: FiSmartphone,
  layers: FiLayers,
  type: FiType,
  compass: FiCompass,
  pen: FiPenTool,
  book: FiBookOpen,
  refresh: FiRefreshCw,
  map: FiMap,
  search: FiSearch,
  chart: FiBarChart2,
  sliders: FiSliders,
  globe: FiGlobe,
  layout: FiLayout,
  cpu: FiCpu,
};

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-primary">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderServiceLockup(name: string) {
  const trimmed = name.trim();
  if (trimmed.toLowerCase().startsWith("elevato ")) {
    const suffix = trimmed.slice(8).trim();
    return (
      <span className="inline-flex items-baseline gap-2">
        <span className="font-display text-[1.25rem] font-semibold italic tracking-[-0.035em] text-brand-vivid xl:text-[1.3125rem]">
          ELEVATO
        </span>
        <span className="font-sans text-[0.9375rem] font-normal uppercase tracking-[0.08em] text-primary xl:text-[1rem]">
          {suffix}
        </span>
      </span>
    );
  }
  return trimmed;
}

function ServiceCard({
  service,
  onSelectService,
}: {
  service: ServiceItem;
  onSelectService: (service: ServiceItem) => void;
}) {
  const isFeatured = Boolean(service.featured);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] border p-4 transition-all duration-300 ease-[var(--ease-elevato)] sm:p-4.5 xl:p-4.5 ${
        isFeatured
          ? "border-brand/40 bg-gradient-to-b from-[#FAF7FF] via-white to-[#F2EBFF] shadow-[0_16px_40px_-14px_rgba(108,43,255,0.22),0_4px_12px_-4px_rgba(8,8,10,0.05)] hover:border-brand/55 hover:shadow-[0_20px_48px_-12px_rgba(108,43,255,0.3)] xl:py-5.5 dark:border-brand-accent/55 dark:from-[#1B152C] dark:via-[#14141C] dark:to-[#21153B] dark:shadow-[0_20px_46px_-14px_rgba(108,43,255,0.36),0_6px_20px_-8px_rgba(0,0,0,0.6)] dark:hover:border-brand-accent/70"
          : "border-border-subtle bg-surface shadow-[0_4px_18px_-10px_rgba(8,8,10,0.07)] hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_12px_28px_-12px_rgba(108,43,255,0.14)] dark:shadow-[0_6px_20px_-10px_rgba(0,0,0,0.4)] dark:hover:border-brand-accent/40 dark:hover:shadow-[0_14px_32px_-12px_rgba(108,43,255,0.2)]"
      }`}
    >
      {/* Imagem panorâmica equilibrada (21/9) para dar protagonismo ao conteúdo */}
      <div
        className={`relative aspect-[21/9] w-full overflow-hidden rounded-[12px] border bg-[#17171C] ${
          isFeatured
            ? "border-brand/25 dark:border-brand-accent/35"
            : "border-border-subtle"
        }`}
      >
        <SkeletonImage
          src={service.image}
          alt={`Capa do serviço ${service.name}`}
          fill
          draggable={false}
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 45vw, 380px"
          className="pointer-events-none object-cover object-center transition-[opacity,transform] duration-500 ease-[var(--ease-elevato)] group-hover:scale-105"
        />
        {/* Vinheta suave de contraste */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
        />
      </div>

      {/* Título em lockup oficial dos criativos + filete vertical roxo e descrição */}
      <div className="mt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="leading-[1.2]">
            {renderServiceLockup(service.name)}
          </h3>

          {service.badge && (
            <p className="inline-flex items-center gap-1 font-sans text-[0.72rem] font-medium tracking-[-0.01em] text-brand/85 dark:text-brand-lilac/90">
              <FiStar aria-hidden="true" className="h-3 w-3 fill-current" />
              <span>{service.badge}</span>
            </p>
          )}
        </div>

        <p className="mt-2.5 text-left font-sans text-[0.875rem] leading-[1.55] text-secondary">
          {renderFormattedText(service.description)}
        </p>
      </div>

      {/* Lista de itens inclusos: um por linha, alinhamento limpo e consistente */}
      <ul className="mt-3.5 flex flex-col gap-y-1.5 border-t border-border-subtle pt-3">
        {service.deliverables.map((item) => {
          const Icon = DELIVERABLE_ICONS[item.icon];

          return (
            <li
              key={item.label}
              className="flex items-center gap-2"
            >
              <Icon
                aria-hidden="true"
                className="h-3 w-3 shrink-0 stroke-[2] text-brand dark:text-brand-lilac"
              />
              <span className="font-sans text-[0.8125rem] font-medium leading-[1.3] text-primary/90">
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Botão fixado na base */}
      <div className="mt-auto pt-4.5">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onSelectService(service)}
          aria-label={`Solicitar ${service.name}`}
          className={`group/btn inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-[0.84375rem] font-semibold tracking-[-0.01em] transition-all duration-200 ease-[var(--ease-elevato)] ${
            isFeatured
              ? "bg-gradient-to-r from-[#6C2BFF] via-[#7E34FF] to-[#9836FF] text-white shadow-[0_8px_20px_-6px_rgba(108,43,255,0.5)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_12px_24px_-6px_rgba(108,43,255,0.65)]"
              : "border border-brand/25 bg-brand/10 text-brand hover:border-brand hover:bg-brand hover:text-white hover:shadow-[0_8px_18px_-6px_rgba(108,43,255,0.4)] dark:border-brand-accent/35 dark:bg-brand/18 dark:text-brand-lilac dark:hover:border-brand dark:hover:bg-brand dark:hover:text-white"
          }`}
        >
          <span>{service.ctaLabel}</span>
          <FiArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
        </button>
      </div>
    </article>
  );
}

export function Servicos() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(FEATURED_SERVICE_INDEX);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const dragStartXRef = useRef<number | null>(null);
  const scrollStartXRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const scrollToSlide = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;

    const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior,
    });
    setActiveIndex(index);
  }, []);

  // No mobile, inicia o carrossel centralizado diretamente no Elevato Pulso
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 640) return;

    const track = trackRef.current;
    const featuredCard = cardRefs.current[FEATURED_SERVICE_INDEX];
    if (!track || !featuredCard) return;

    const targetLeft =
      featuredCard.offsetLeft - (track.clientWidth - featuredCard.clientWidth) / 2;
    track.scrollLeft = Math.max(0, targetLeft);
  }, []);

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const distance = Math.abs(center - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((prev) => (prev === closestIndex ? prev : closestIndex));
  }, []);

  // Drag & drop fluido apenas com mouse; no touch/mobile usa scroll nativo + snap-mandatory
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragStartXRef.current = event.clientX;
    scrollStartXRef.current = track.scrollLeft;
    isDraggingRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || dragStartXRef.current === null) return;
    const track = trackRef.current;
    if (!track) return;

    const deltaX = event.clientX - dragStartXRef.current;
    if (!isDraggingRef.current && Math.abs(deltaX) > 6) {
      isDraggingRef.current = true;
      setIsDragging(true);
      try {
        track.setPointerCapture?.(event.pointerId);
      } catch {
        // ignora
      }
    }

    if (isDraggingRef.current) {
      track.scrollLeft = scrollStartXRef.current - deltaX;
    }
  };

  const finishDrag = (event?: PointerEvent<HTMLDivElement>) => {
    if (event && event.pointerType !== "mouse") return;
    const wasDragging = isDraggingRef.current;

    if (event && wasDragging) {
      try {
        trackRef.current?.releasePointerCapture?.(event.pointerId);
      } catch {
        // ignora
      }
    }
    dragStartXRef.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);

    if (!wasDragging) return;

    // Ajusta magneticamente ao card mais próximo ao soltar o mouse
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIndex = index;
      }
    });
    scrollToSlide(closestIndex);
  };

  const handlePrevDesktop = () => {
    const nextIndex = Math.max(0, activeIndex - 1);
    scrollToSlide(nextIndex);
  };

  const handleNextDesktop = () => {
    const nextIndex = Math.min(SERVICES.length - 1, activeIndex + 1);
    scrollToSlide(nextIndex);
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="relative flex min-h-screen w-full scroll-mt-20 flex-col justify-center overflow-x-clip bg-canvas-alt py-[var(--section-y)]"
    >
      {/* Pauta Quíntupla de 1px no plano de fundo direito (DNA P2 - LAMINA 2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="mx-auto flex h-full max-w-[1240px] justify-end px-5 sm:px-8 lg:px-10">
          <div className="hidden h-full grid-cols-5 gap-8 opacity-45 sm:grid dark:opacity-25">
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
            <span className="h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-transparent" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-0 sm:px-6 lg:px-8">
        {/* Cabeçalho clean e centralizado */}
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-0"
        >
          <SectionTitle id="servicos-heading">Serviços</SectionTitle>
          <p className="mt-2 font-sans text-[0.875rem] font-medium tracking-[0.01em] text-secondary sm:mt-2.5 sm:text-[0.9375rem] lg:text-[1rem]">
            Conheça nossas soluções
          </p>
        </header>

        {/* Carrossel de Soluções: 1 centralizado no mobile; 2 em tablets; 3 por vez com setas em desktop */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="relative mt-7 sm:mt-11 lg:mt-14"
        >
          {/* Setas de navegação (somente em tablets/desktops: sm+) */}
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
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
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
                  onSelectService={(item) => setSelectedService(item)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores do carrossel (apenas no mobile, sincronizado 1:1 com cada card) */}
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
