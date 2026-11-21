"use client";

import Image from "next/image";
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  FiBookmark,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiPlay,
  FiUser,
} from "react-icons/fi";
import {
  CLIENT_FEEDS,
  FEEDS_CONTENT,
  type ClientFeedItem,
} from "@/data/portfolio";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SWIPE_THRESHOLD_PX = 42;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function FeedScreenSlide({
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
          <Image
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
      className="flex h-full w-full shrink-0 select-none flex-col bg-[#FBFBFC] text-[#0D0D12] dark:bg-[#0D0D11] dark:text-[#F7F7F5]"
    >
      {/* Área segura abaixo da Dynamic Island + barra de topo do perfil */}
      <div className="flex items-center justify-between px-4 pb-2 pt-9">
        <span className="font-sans text-[11px] font-semibold tracking-[-0.01em] text-primary">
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
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-[13px] font-bold tracking-[-0.03em] text-[#0D0D12] dark:bg-[#111116] dark:text-white">
            {initials}
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-1 text-center">
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-primary">
              {feed.postsCount}
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-muted">posts</p>
          </div>
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-primary">
              {feed.followersCount}
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-muted">seguidores</p>
          </div>
          <div>
            <p className="font-display text-[11.5px] font-bold tabular-nums leading-none text-primary">
              128
            </p>
            <p className="mt-0.5 font-sans text-[8.5px] text-muted">seguindo</p>
          </div>
        </div>
      </div>

      {/* Nome, categoria e bio */}
      <div className="px-4 pt-2.5">
        <p className="truncate font-display text-[11px] font-bold leading-tight text-primary">
          {feed.client}
        </p>
        <p
          className="mt-0.5 font-editorial text-[8.5px] font-medium uppercase tracking-[0.1em]"
          style={{ color: feed.accent }}
        >
          {feed.segment}
        </p>
        <p className="mt-1 line-clamp-2 font-sans text-[9.5px] leading-[1.35] text-secondary">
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
          <span className="flex h-6 items-center justify-center rounded-[7px] border border-border-subtle bg-surface-alt/70 font-sans text-[9.5px] font-semibold text-primary dark:bg-white/8">
            Mensagem
          </span>
        </div>
      </div>

      {/* Destaques (Stories Highlights) */}
      <div className="mt-3 grid grid-cols-4 gap-2 px-4">
        {feed.highlights.slice(0, 4).map((highlight, hIdx) => (
          <div key={highlight} className="flex flex-col items-center gap-1">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong p-[2px]"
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
            <span className="max-w-full truncate font-sans text-[8px] text-secondary">
              {highlight}
            </span>
          </div>
        ))}
      </div>

      {/* Abas do Feed */}
      <div className="mt-3 grid grid-cols-3 border-y border-border-subtle">
        <div className="flex items-center justify-center border-b-[1.5px] border-primary py-1.5 text-primary">
          <FiGrid aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-center justify-center py-1.5 text-muted">
          <FiPlay aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
        <div className="flex items-center justify-center py-1.5 text-muted">
          <FiUser aria-hidden="true" className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Grid 3x3 do Feed */}
      <div className="grid flex-1 grid-cols-3 gap-[2px] bg-border-subtle p-[2px]">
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

export function FeedsClientes() {
  const total = CLIENT_FEEDS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const screenRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const dragDeltaXRef = useRef(0);
  const gestureAxisRef = useRef<"x" | "y" | null>(null);
  const hasCapturedRef = useRef(false);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    dragDeltaXRef.current = 0;
    gestureAxisRef.current = null;
    hasCapturedRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;

    // Se o gesto foi identificado como scroll vertical, não interfere no scroll da página/Lenis
    if (gestureAxisRef.current === "y") return;

    if (gestureAxisRef.current === null) {
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (absY > 6 && absY >= absX) {
        gestureAxisRef.current = "y";
        dragStartRef.current = null;
        return;
      }

      if (absX > 10 && absX > absY * 1.25) {
        gestureAxisRef.current = "x";
      } else {
        return;
      }
    }

    dragDeltaXRef.current = deltaX;

    if (!hasCapturedRef.current) {
      hasCapturedRef.current = true;
      setIsDragging(true);
      if (event.pointerType === "mouse") {
        try {
          screenRef.current?.setPointerCapture?.(event.pointerId);
        } catch {
          // Ignora caso pointer capture não esteja disponível
        }
      }
    }

    // Leve resistência nas extremidades para feedback tátil natural
    const isAtEdge =
      (activeIndex === 0 && deltaX > 0) ||
      (activeIndex === total - 1 && deltaX < 0);
    setDragOffset(isAtEdge ? deltaX * 0.35 : deltaX);
  };

  const finishDrag = (event?: PointerEvent<HTMLDivElement>) => {
    if (event && hasCapturedRef.current && event.pointerType === "mouse") {
      try {
        screenRef.current?.releasePointerCapture?.(event.pointerId);
      } catch {
        // Ignora
      }
    }

    const hadStart = dragStartRef.current !== null;
    const delta = dragDeltaXRef.current;

    if (hadStart && hasCapturedRef.current) {
      if (delta <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (delta >= SWIPE_THRESHOLD_PX) {
        goPrev();
      }
    }

    dragStartRef.current = null;
    dragDeltaXRef.current = 0;
    gestureAxisRef.current = null;
    hasCapturedRef.current = false;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const activeFeed = CLIENT_FEEDS[activeIndex] ?? CLIENT_FEEDS[0];

  return (
    <section
      id="feeds-clientes"
      aria-labelledby="feeds-clientes-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className="relative w-full scroll-mt-20 overflow-x-clip bg-canvas py-[var(--section-y)]"
    >
      {/* Geometria orbital assimétrica de 1px + linhas verticais laterais contínuas até os cards de PortfolioDesign */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Arcos concêntricos finos irradiando atrás do celular */}
        <div className="absolute left-1/2 top-[52%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/12 sm:h-[600px] sm:w-[600px] lg:h-[680px] lg:w-[680px] dark:border-white/8" />
        <div className="absolute left-1/2 top-[52%] h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/8 sm:h-[780px] sm:w-[780px] lg:h-[880px] lg:w-[880px] dark:border-white/5" />

        {/* Eixo horizontal de 1px com metadados editoriais nas laterais (lg+) */}
        <div className="absolute inset-0 mx-auto hidden max-w-[1240px] items-center justify-between px-16 lg:flex">
          <div className="flex w-[240px] flex-col items-start gap-2">
            <span className="t-meta text-muted">
              FEED // {String(activeIndex + 1).padStart(2, "0")} DE{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="h-px w-full bg-gradient-to-r from-border-strong to-transparent" />
          </div>

          <div className="flex w-[240px] flex-col items-end gap-2">
            <span className="t-meta text-brand dark:text-brand-lilac">
              DIREÇÃO VISUAL &amp; CONTEÚDO
            </span>
            <span className="h-px w-full bg-gradient-to-l from-border-strong to-transparent" />
          </div>
        </div>

        {/* Dissolve basal suave preparando a superfície S1 Névoa de PortfolioDesign */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas-alt" />

        {/* Linhas verticais laterais de 1px acima do dissolve basal para tocar perfeitamente na continuação de PortfolioDesign */}
        <div className="absolute inset-0 mx-auto flex max-w-[1240px] justify-between px-5 sm:px-8 lg:px-10">
          <span className="hidden h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-border-strong lg:block" />
          <span className="hidden h-full w-px bg-gradient-to-b from-transparent via-border-subtle to-border-strong lg:block" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-3 sm:px-8 lg:px-10">
        {/* Cabeçalho limpo */}
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center px-2 text-center"
        >
          <SectionTitle id="feeds-clientes-heading">{FEEDS_CONTENT.title}</SectionTitle>

          <p className="mt-2.5 font-sans text-[0.9375rem] font-medium tracking-[0.01em] text-secondary sm:text-[1rem] lg:text-[1.0625rem]">
            {FEEDS_CONTENT.subtitle}
          </p>
        </header>

        {/* Palco: Setas Laterais + Moldura Fixa de Celular */}
        <div className="mt-9 flex items-center justify-center gap-2 min-[390px]:gap-3 sm:mt-11 sm:gap-8 lg:mt-12 lg:gap-12">
          {/* Seta Esquerda */}
          <div data-aos="fade-right" data-aos-delay="180" className="shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Feed anterior"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-all duration-200 ease-[var(--ease-elevato)] hover:border-brand hover:text-brand sm:h-12 sm:w-12 dark:hover:border-brand-accent dark:hover:text-brand-lilac"
            >
              <FiChevronLeft aria-hidden="true" className="h-5 w-5 stroke-[2.2]" />
            </button>
          </div>

          {/* MOLDURA FIXA DO CELULAR */}
          <div
            data-aos="fade-up"
            data-aos-duration="750"
            data-aos-delay="100"
            className="relative shrink-0"
          >
            {/* Botões físicos laterais do aparelho */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[3px] top-[104px] h-7 w-[3px] rounded-l-sm bg-[#2C2C34] dark:bg-[#3A3A46]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[3px] top-[146px] h-11 w-[3px] rounded-l-sm bg-[#2C2C34] dark:bg-[#3A3A46]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[3px] top-[200px] h-11 w-[3px] rounded-l-sm bg-[#2C2C34] dark:bg-[#3A3A46]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[3px] top-[156px] h-16 w-[3px] rounded-r-sm bg-[#2C2C34] dark:bg-[#3A3A46]"
            />

            {/* Chassi externo fixo */}
            <div className="relative w-[244px] rounded-[42px] border-[2px] border-[#2D2D36] bg-[#101014] p-[9px] shadow-[0_28px_68px_-18px_rgba(8,8,10,0.42),0_0_44px_-16px_rgba(108,43,255,0.28)] ring-1 ring-white/10 min-[390px]:w-[264px] sm:w-[286px] sm:rounded-[46px] sm:p-[10px] lg:w-[298px] dark:border-[#343440] dark:shadow-[0_34px_82px_-16px_rgba(0,0,0,0.88),0_0_54px_-16px_rgba(138,63,252,0.36)]">
              {/* Reflexo metálico superior sutil */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />

              {/* Tela interna fixa — apenas a captura do perfil desliza dentro */}
              <div
                ref={screenRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                style={{ touchAction: "pan-y" }}
                className={`relative aspect-[9/18.4] w-full overflow-hidden rounded-[34px] bg-[#0D0D12] sm:rounded-[36px] ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                {/* Dynamic Island fixa no topo da tela */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-[22px] w-[84px] -translate-x-1/2 items-center justify-end rounded-full bg-[#060608] px-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#151520] ring-1 ring-[#2B2B3A]" />
                </div>

                {/* Pista deslizante de capturas de perfil */}
                <div
                  className="flex h-full w-full"
                  style={{
                    transform: `translate3d(calc(${-activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
                    transition: isDragging
                      ? "none"
                      : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {CLIENT_FEEDS.map((feed, idx) => {
                    const dist = Math.min(
                      Math.abs(idx - activeIndex),
                      total - Math.abs(idx - activeIndex),
                    );
                    return (
                      <FeedScreenSlide
                        key={feed.id}
                        feed={feed}
                        index={idx}
                        shouldRenderMedia={dist <= 2}
                      />
                    );
                  })}
                </div>

                {/* Indicador inferior (Home Bar) fixo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-[4px] w-[92px] -translate-x-1/2 rounded-full bg-black/35 backdrop-blur-sm dark:bg-white/40"
                />
              </div>
            </div>
          </div>

          {/* Seta Direita */}
          <div data-aos="fade-left" data-aos-delay="180" className="shrink-0">
            <button
              type="button"
              onClick={goNext}
              aria-label="Próximo feed"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-all duration-200 ease-[var(--ease-elevato)] hover:border-brand hover:text-brand sm:h-12 sm:w-12 dark:hover:border-brand-accent dark:hover:text-brand-lilac"
            >
              <FiChevronRight aria-hidden="true" className="h-5 w-5 stroke-[2.2]" />
            </button>
          </div>
        </div>

        {/* Informações e contador abaixo do feed */}
        <div
          aria-live="polite"
          data-aos="fade-up"
          data-aos-delay="200"
          className="mx-auto mt-6 flex max-w-md flex-col items-center text-center sm:mt-7"
        >
          {activeFeed.client && (
            <h3
              key={`${activeFeed.id}-name`}
              className="font-display text-[1.25rem] font-bold leading-[1.2] tracking-[-0.02em] text-primary sm:text-[1.4375rem]"
            >
              {activeFeed.client}
            </h3>
          )}

          {activeFeed.segment && (
            <p
              key={`${activeFeed.id}-segment`}
              className="mt-1.5 font-editorial text-[0.72rem] font-medium uppercase tracking-[0.16em] text-brand sm:text-[0.75rem] dark:text-brand-lilac"
            >
              {activeFeed.segment}
            </p>
          )}

          {/* Contador de páginas limpo */}
          <p className="mt-2.5 tabular-nums font-sans text-xs font-medium text-muted">
            {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>

          <p className="mt-1 font-sans text-[11.5px] text-muted sm:hidden">
            {FEEDS_CONTENT.swipeHint}
          </p>

          {/* Conector vertical tracejado roxo (⇣) conectando FeedsClientes a PortfolioDesign (DNA ELEVATO PULSO/ROTA) */}
          <div
            aria-hidden="true"
            className="mt-8 flex flex-col items-center text-brand-vivid opacity-75 sm:mt-10"
          >
            <span className="h-8 w-px border-l border-dashed border-current" />
            <svg
              viewBox="0 0 12 12"
              fill="none"
              className=" -mt-1 h-3 w-3"
            >
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
