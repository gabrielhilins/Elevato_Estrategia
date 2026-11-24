"use client";

import type { IconType } from "react-icons";
import {
  FiArrowUpRight,
  FiBarChart2,
  FiBookOpen,
  FiCalendar,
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
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import type { ServiceIconKey, ServiceItem } from "@/data/servicos";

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

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onSelectService }: ServiceCardProps) {
  const isFeatured = Boolean(service.featured);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] border p-4 transition-all duration-300 ease-[var(--ease-elevato)] sm:p-4.5 xl:p-4.5 ${
        isFeatured
          ? "border-brand/50 bg-gradient-to-b from-[#EFE6FF] via-[#F5EFFF] to-[#E5D4FF] shadow-[0_16px_40px_-14px_rgba(108,43,255,0.28),0_4px_12px_-4px_rgba(8,8,10,0.06)] hover:border-brand/65 hover:shadow-[0_20px_48px_-12px_rgba(108,43,255,0.36)] xl:py-5.5 dark:border-brand-accent/60 dark:from-[#241645] dark:via-[#1C1333] dark:to-[#2B1754] dark:shadow-[0_20px_46px_-14px_rgba(108,43,255,0.42),0_6px_20px_-8px_rgba(0,0,0,0.6)] dark:hover:border-brand-accent/75"
          : "border-border-subtle bg-surface shadow-[0_4px_18px_-10px_rgba(8,8,10,0.07)] hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_12px_28px_-12px_rgba(108,43,255,0.14)] dark:shadow-[0_6px_20px_-10px_rgba(0,0,0,0.4)] dark:hover:border-brand-accent/40 dark:hover:shadow-[0_14px_32px_-12px_rgba(108,43,255,0.2)]"
      }`}
    >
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
        />
      </div>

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

      <ul className="mt-3.5 flex flex-col gap-y-1.5 border-t border-border-subtle pt-3">
        {service.deliverables.map((item) => {
          const Icon = DELIVERABLE_ICONS[item.icon];
          return (
            <li key={item.label} className="flex items-center gap-2">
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
