"use client";

import Image from "next/image";
import { FiGrid, FiImage, FiLayers, FiPackage, FiPenTool, FiSmartphone } from "react-icons/fi";
import type { BrandApplicationItem, PortfolioArtPiece } from "@/data/portfolio";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function ArtVisual({
  piece,
  client,
  accent,
  surfaceTint,
  activeSlideIndex = 0,
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px",
  priority = false,
}: {
  piece: PortfolioArtPiece;
  client: string;
  accent: string;
  surfaceTint: string;
  activeSlideIndex?: number;
  sizes?: string;
  priority?: boolean;
}) {
  const currentImage =
    piece.images && piece.images.length > 0
      ? piece.images[activeSlideIndex] ?? piece.images[0]
      : piece.image;

  if (currentImage) {
    return (
      <Image
        src={currentImage}
        alt={`${piece.type} ${activeSlideIndex + 1} — ${client}`}
        fill
        priority={priority}
        sizes={sizes}
        draggable={false}
        className="pointer-events-none object-cover object-center transition-all duration-300 ease-[var(--ease-elevato)]"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Prévia do formato ${piece.type} para ${client}`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      style={{
        background: `radial-gradient(circle at 82% 18%, ${accent}38 0%, transparent 56%), linear-gradient(155deg, ${surfaceTint} 0%, #0D0D12 100%)`,
      }}
    >
      {/* Grid modular sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(247,247,245,0.45) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Topo limpo: tipo da peça e cantoneira sutil */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-editorial text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/70">
          {piece.type}
        </span>
        <span
          aria-hidden="true"
          className="h-3 w-3 border-r border-t border-white/25 transition-colors duration-300 group-hover:border-brand-lilac"
        />
      </div>

      {/* Centro compositivo */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 text-center">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/6 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform duration-500 ease-[var(--ease-elevato)] group-hover:scale-105">
          <FiImage aria-hidden="true" className="h-6 w-6 text-white/80" />
        </div>
        <p className="mt-3.5 font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-white">
          {client}
        </p>
        <p className="mt-1 max-w-[24ch] font-sans text-[0.8125rem] leading-[1.4] text-white/70">
          {piece.title}
        </p>
      </div>

      {/* Rodapé com descrição breve */}
      <div className="relative z-10 border-t border-white/10 pt-2.5">
        <p className="truncate font-sans text-[11px] text-white/50">
          {piece.description ?? "Direção de arte estratégica"}
        </p>
      </div>
    </div>
  );
}

const APPLICATION_ICONS: Record<BrandApplicationItem["variant"], typeof FiPenTool> = {
  mark: FiPenTool,
  stationery: FiLayers,
  social: FiSmartphone,
  packaging: FiPackage,
  signage: FiGrid,
};

export function BrandApplicationVisual({
  application,
  client,
  palette,
  compact = false,
  sizes = "(max-width: 640px) 80vw, 420px",
}: {
  application: BrandApplicationItem;
  client: string;
  palette: readonly string[];
  compact?: boolean;
  sizes?: string;
}) {
  if (application.image) {
    return (
      <Image
        src={application.image}
        alt={`${client} — ${application.label}`}
        fill
        sizes={sizes}
        draggable={false}
        className="pointer-events-none object-cover object-center transition-transform duration-500 ease-[var(--ease-elevato)] group-hover/slot:scale-[1.04]"
      />
    );
  }

  const darkTone = palette[0] ?? "#141418";
  const lightTone = palette[1] ?? "#F2F2F4";
  const accentTone = palette[2] ?? "#6C2BFF";
  const supportTone = palette[3] ?? "#8A3FFC";
  const Icon = APPLICATION_ICONS[application.variant];
  const initials = getInitials(client);

  const isMark = application.variant === "mark";
  const isLightBackdrop =
    application.variant === "stationery" || application.variant === "packaging";

  return (
    <div
      role="img"
      aria-label={`${client} — ${application.label}`}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-3 sm:p-4"
      style={{
        background: isMark
          ? `radial-gradient(circle at 80% 20%, ${accentTone}38 0%, transparent 58%), linear-gradient(145deg, ${darkTone} 0%, #09090D 100%)`
          : isLightBackdrop
            ? `linear-gradient(145deg, ${lightTone} 0%, #FFFFFF 100%)`
            : `radial-gradient(circle at 20% 85%, ${supportTone}35 0%, transparent 55%), linear-gradient(145deg, ${darkTone} 0%, #17171E 100%)`,
      }}
    >
      {/* Textura sutil de alinhamento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: isLightBackdrop ? 0.16 : 0.14,
          backgroundImage: `radial-gradient(circle, ${isLightBackdrop ? darkTone : "#FFFFFF"} 0.8px, transparent 0.8px)`,
          backgroundSize: "16px 16px",
        }}
      />

      {isMark ? (
        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className={`flex items-center justify-center rounded-2xl border border-white/15 bg-white/6 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md ${
              compact ? "h-12 w-12" : "h-16 w-16 sm:h-20 sm:w-20"
            }`}
          >
            <span
              className={`font-display font-bold tracking-[-0.04em] text-white ${
                compact ? "text-lg" : "text-2xl sm:text-3xl"
              }`}
            >
              {initials}
            </span>
          </div>
          <span
            className={`mt-2.5 font-display font-semibold tracking-[-0.02em] text-white ${
              compact ? "text-xs" : "text-sm sm:text-base"
            }`}
          >
            {client}
          </span>
          {!compact && (
            <div className="mt-2.5 flex items-center gap-1.5">
              {palette.slice(0, 4).map((color) => (
                <span
                  key={color}
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-white/30"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 flex flex-col items-center text-center">
          <div
            className={`flex items-center justify-center rounded-xl border ${
              compact ? "h-9 w-9" : "h-12 w-12 sm:h-14 sm:w-14"
            }`}
            style={{
              borderColor: isLightBackdrop ? `${darkTone}20` : "rgba(255,255,255,0.16)",
              backgroundColor: isLightBackdrop ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.08)",
              color: isLightBackdrop ? darkTone : "#F7F7F5",
            }}
          >
            <Icon aria-hidden="true" className={compact ? "h-4 w-4" : "h-5 w-5 sm:h-6 sm:w-6"} />
          </div>
          <span
            className={`mt-2 font-editorial font-medium uppercase tracking-[0.14em] ${
              compact ? "text-[9px]" : "text-[10.5px] sm:text-[11px]"
            }`}
            style={{ color: isLightBackdrop ? `${darkTone}CC` : "rgba(247,247,245,0.82)" }}
          >
            {application.label}
          </span>
          {!compact && (
            <span
              className="mt-1 max-w-[26ch] font-sans text-[11px] leading-[1.4]"
              style={{ color: isLightBackdrop ? `${darkTone}8C` : "rgba(247,247,245,0.58)" }}
            >
              {application.caption}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
