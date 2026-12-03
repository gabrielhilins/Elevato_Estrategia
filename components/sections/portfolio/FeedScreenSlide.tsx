"use client";

import { FiBookmark, FiGrid, FiPlay, FiUser } from "react-icons/fi";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import type { ClientFeedItem } from "@/data/portfolio";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function FeedScreenSlide({
  feed,
  index,
  shouldRenderMedia,
}: {
  feed: ClientFeedItem;
  index: number;
  shouldRenderMedia: boolean;
}) {
  if (feed.screenshot) {
    return (
      <div className="relative h-full w-full shrink-0 select-none bg-[#0D0D12]">
        {shouldRenderMedia && (
          <SkeletonImage
            src={feed.screenshot}
            alt={`Feed do cliente ${index + 1}`}
            fill
            priority={index === 0}
            sizes="(max-width: 640px) 270px, 300px"
            draggable={false}
            className="pointer-events-none object-cover object-center"
          />
        )}
      </div>
    );
  }

  const initials = getInitials(feed.client);
  const gridTiles = Array.from({ length: 9 }, (_, tileIdx) => tileIdx);

  return (
    <div
      role="img"
      aria-label={`Prévia do feed ${feed.handle} de ${feed.client} (${feed.segment})`}
      className="flex h-full w-full shrink-0 select-none flex-col bg-[#0D0D11] text-[#F7F7F5]"
    >
      {/* Área segura abaixo da Dynamic Island + barra de topo do perfil */}
      <div className="flex items-center justify-between px-4 pb-2 pt-9">
        <span className="font-sans text-[11px] font-semibold tracking-[-0.01em] text-white">
          {feed.handle}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: feed.accent }}
        />
      </div>

      {/* Cabeçalho do perfil (Avatar + Métricas) */}
      <div className="flex items-center gap-3.5 px-4 pt-1">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full p-[2px]"
          style={{
            background: `linear-gradient(135deg, ${feed.secondaryAccent}, ${feed.accent})`,
          }}
        >
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#111116] font-display text-[13px] font-bold tracking-[-0.03em] text-white">
            {initials}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-1 text-center">
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-white">
              {feed.postsCount}
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-white/55">posts</p>
          </div>
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-white">
              {feed.followersCount}
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-white/55">seguidores</p>
          </div>
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-white">
              128
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-white/55">seguindo</p>
          </div>
        </div>
      </div>

      {/* Nome, categoria e bio */}
      <div className="px-4 pt-2.5">
        <p className="truncate font-display text-[11px] font-bold leading-tight text-white">
          {feed.client}
        </p>
        <p
          className="mt-0.5 font-editorial text-[8.5px] font-medium uppercase tracking-[0.1em]"
          style={{ color: feed.accent }}
        >
          {feed.segment}
        </p>
        <p className="mt-1 line-clamp-2 font-sans text-[9.5px] leading-[1.35] text-white/75">
          {feed.bio}
        </p>

        {/* Botões simulados do perfil */}
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <span
            className="flex h-6 items-center justify-center rounded-[7px] font-sans text-[9.5px] font-semibold text-white"
            style={{ backgroundColor: feed.accent }}
          >
            Seguir
          </span>
          <span className="flex h-6 items-center justify-center rounded-[7px] border border-white/12 bg-white/8 font-sans text-[9.5px] font-semibold text-white">
            Mensagem
          </span>
        </div>
      </div>

      {/* Destaques (Stories Highlights) */}
      <div className="mt-3 grid grid-cols-4 gap-2 px-4">
        {feed.highlights.slice(0, 4).map((highlight, hIdx) => (
          <div key={highlight} className="flex flex-col items-center gap-1">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 p-[2px]"
              style={{
                background:
                  hIdx === 0
                    ? `linear-gradient(135deg, ${feed.accent}35, ${feed.secondaryAccent}25)`
                    : "transparent",
              }}
            >
              <span
                className="h-full w-full rounded-full"
                style={{
                  background: `linear-gradient(145deg, ${feed.accent}${hIdx % 2 === 0 ? "2E" : "1C"}, ${feed.secondaryAccent}16)`,
                }}
              />
            </span>
            <span className="max-w-full truncate font-sans text-[8px] text-white/70">
              {highlight}
            </span>
          </div>
        ))}
      </div>

      {/* Abas do Feed */}
      <div className="mt-3 grid grid-cols-3 border-y border-white/12">
        <div className="flex items-center justify-center border-b-[1.5px] border-white py-1.5 text-white">
          <FiGrid aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-center justify-center py-1.5 text-white/45">
          <FiPlay aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-center justify-center py-1.5 text-white/45">
          <FiUser aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Grid 3x3 do Feed */}
      <div className="grid flex-1 grid-cols-3 gap-[2px] bg-white/10 p-[2px]">
        {gridTiles.map((tileIdx) => {
          const isDarkTile = (tileIdx + index) % 3 === 0;
          const isAccentTile = (tileIdx + index) % 4 === 1;
          const isReelTile = tileIdx === 1 || tileIdx === 4;

          return (
            <div
              key={tileIdx}
              className="relative flex flex-col justify-between overflow-hidden p-1.5"
              style={{
                background: isAccentTile
                  ? `linear-gradient(145deg, ${feed.accent} 0%, ${feed.secondaryAccent} 100%)`
                  : isDarkTile
                    ? `linear-gradient(145deg, #16161D 0%, #0C0C10 100%)`
                    : `linear-gradient(145deg, ${feed.accent}18 0%, rgba(138,138,146,0.12) 100%)`,
              }}
            >
              {/* Detalhe editorial de composição */}
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="h-1 w-4 rounded-full"
                  style={{
                    backgroundColor:
                      isAccentTile || isDarkTile
                        ? "rgba(255,255,255,0.45)"
                        : `${feed.accent}66`,
                  }}
                />
                {isReelTile && (
                  <FiPlay
                    aria-hidden="true"
                    className="h-2.5 w-2.5 text-white/85 drop-shadow-xs"
                  />
                )}
              </div>

              <div className="flex items-end justify-between">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full"
                  style={{
                    backgroundColor:
                      isAccentTile || isDarkTile
                        ? "rgba(255,255,255,0.72)"
                        : "rgba(8,8,10,0.28)",
                  }}
                />
                {tileIdx === 0 && (
                  <FiBookmark
                    aria-hidden="true"
                    className="h-2.5 w-2.5 text-white/75"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
