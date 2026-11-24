"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useLenis } from "lenis/react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkeletonImage } from "@/components/ui/SkeletonImage";
import {
  SOBRE_CONTENT,
  SOBRE_HERO_IMAGE,
  SOBRE_MOBILE_LOUNGE,
  SOBRE_MOBILE_ROW_DUO,
  SOBRE_MOBILE_ROW_TRIO,
  SOBRE_MOBILE_ROWS_TOP,
  SOBRE_MOSAIC_BOTTOM,
  SOBRE_MOSAIC_TOP,
  type SobreGalleryItem,
} from "@/data/sobre";

const clamp = (v: number, min: number, max: number) =>
  v < min ? min : v > max ? max : v;

function MosaicPhoto({
  item,
  sizes,
  priority = false,
  loading,
  className = "",
  style,
}: {
  item: SobreGalleryItem;
  sizes: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <figure
      className={`relative overflow-hidden bg-surface-alt ${className}`}
      style={style}
    >
      <SkeletonImage
        src={item.src}
        alt={item.alt}
        fill
        priority={priority}
        loading={priority ? undefined : loading}
        sizes={sizes}
        draggable={false}
        skeletonTone="theme"
        style={{ objectPosition: item.objectPosition ?? "center center" }}
        className="pointer-events-none select-none object-cover transition-opacity duration-700 ease-[var(--ease-elevato)]"
      />
    </figure>
  );
}

export function Sobre() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef({
    trackTop: 0,
    scrollSpan: 1,
    maxTranslateX: 0,
    enabled: false,
  });

  const applyTranslate = (scrollY: number) => {
    const strip = stripRef.current;
    const m = metricsRef.current;
    if (!strip || !m.enabled) return;
    const progress = clamp((scrollY - m.trackTop) / m.scrollSpan, 0, 1);
    strip.style.transform = `translate3d(${-m.maxTranslateX * progress}px, 0, 0)`;
  };

  // Atualiza no exato mesmo frame do Lenis (zero atraso de 1 frame e zero leitura de layout durante o scroll)
  useLenis((lenis) => {
    applyTranslate(lenis.scroll);
  });

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const strip = stripRef.current;
    if (!track || !stage || !strip) return;

    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const enabled = mqDesktop.matches && !mqReduced.matches;
      if (!enabled) {
        metricsRef.current.enabled = false;
        strip.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      metricsRef.current = {
        trackTop,
        scrollSpan: Math.max(1, track.offsetHeight - stageH),
        maxTranslateX: Math.max(0, strip.scrollWidth - stageW),
        enabled: true,
      };
      applyTranslate(window.scrollY);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(track);
    ro.observe(document.body);

    measure();
    window.addEventListener("resize", measure, { passive: true });
    mqDesktop.addEventListener("change", measure);
    mqReduced.addEventListener("change", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mqDesktop.removeEventListener("change", measure);
      mqReduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="relative w-full scroll-mt-0 bg-canvas"
    >
      {/* Cabeçalho com respiro calibrado para que o topo da foto 100vw × 100vh já apareça na primeira dobra */}
      <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 pt-16 pb-10 text-center sm:px-8 sm:pt-20 sm:pb-12 lg:px-10 lg:pt-24 lg:pb-14">
        <header
          data-aos="fade-up"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <SectionTitle id="sobre-heading">{SOBRE_CONTENT.title}</SectionTitle>
          <p className="mt-4 max-w-[62ch] text-justify [text-align-last:center] font-sans text-[0.875rem] leading-[1.64] text-secondary sm:mt-5 sm:text-center sm:[text-align-last:auto] sm:text-[0.9375rem] lg:text-[1rem]">
            {SOBRE_CONTENT.subtitle}
          </p>
        </header>
      </div>

      {/* ==================== DESKTOP & TABLET PAISAGEM (lg+): 100VW × 100VH COM SCROLL HORIZONTAL EM 4 ATOS ==================== */}
      <div
        ref={trackRef}
        className="relative hidden w-full lg:block lg:h-[410svh] motion-reduce:lg:h-auto"
      >
        <div
          ref={stageRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden motion-reduce:static motion-reduce:h-auto"
        >
          <div
            ref={stripRef}
            className="flex h-full w-[400vw] flex-nowrap will-change-transform motion-reduce:w-full motion-reduce:flex-col"
          >
            {/* Ato 1 (100vw × 100svh): Foto Hero panorâmica da equipe na sede (já visível abaixo do texto antes do sticky) */}
            <div className="h-full w-screen shrink-0 motion-reduce:h-[100svh] motion-reduce:w-full">
              <MosaicPhoto
                item={SOBRE_HERO_IMAGE}
                priority
                sizes="100vw"
                className="h-full w-full"
              />
            </div>

            {/* Ato 2 (100vw × 100svh): Mosaico Arquitetônico 3 Colunas (Vertical alta + 2 empilhadas no centro + 2 empilhadas à direita) */}
            <div className="grid h-full w-screen shrink-0 grid-cols-12 gap-0 motion-reduce:h-[100svh] motion-reduce:w-full">
              <MosaicPhoto
                item={SOBRE_MOSAIC_TOP.tallLeft}
                loading="eager"
                sizes="34vw"
                className="col-span-4 h-full w-full"
              />

              <div className="col-span-5 grid h-full grid-rows-2 gap-0">
                <MosaicPhoto
                  item={SOBRE_MOSAIC_TOP.centerTop}
                  loading="eager"
                  sizes="42vw"
                  className="h-full w-full"
                />
                <MosaicPhoto
                  item={SOBRE_MOSAIC_TOP.centerBottom}
                  loading="eager"
                  sizes="42vw"
                  className="h-full w-full"
                />
              </div>

              <div className="col-span-3 grid h-full grid-rows-2 gap-0">
                <MosaicPhoto
                  item={SOBRE_MOSAIC_TOP.rightTop}
                  loading="eager"
                  sizes="25vw"
                  className="h-full w-full"
                />
                <MosaicPhoto
                  item={SOBRE_MOSAIC_TOP.rightBottom}
                  loading="eager"
                  sizes="25vw"
                  className="h-full w-full"
                />
              </div>
            </div>

            {/* Ato 3 (100vw × 100svh): Lounge Criativo Panorâmico em tela cheia (letreiro neon Elevato + manifesto 'Pense Fora da Caixa' inteiros) */}
            <div className="h-full w-screen shrink-0 motion-reduce:h-[100svh] motion-reduce:w-full">
              <MosaicPhoto
                item={SOBRE_MOSAIC_BOTTOM.featureLeft}
                loading="eager"
                sizes="100vw"
                className="h-full w-full"
              />
            </div>

            {/* Ato 4 (100vw × 100svh): Detalhes Artísticos e Audiovisuais da Sede */}
            <div className="grid h-full w-screen shrink-0 grid-cols-12 gap-0 motion-reduce:h-[100svh] motion-reduce:w-full">
              {/* Coluna Esquerda (67vw): Fotos Horizontais de Alta Resolução (Claquete e Obras Abstratas inteiras) */}
              <div className="col-span-8 grid h-full grid-rows-2 gap-0">
                <MosaicPhoto
                  item={SOBRE_MOSAIC_BOTTOM.detailsHorizontal[0]}
                  loading="eager"
                  sizes="67vw"
                  className="h-full w-full"
                />
                <MosaicPhoto
                  item={SOBRE_MOSAIC_BOTTOM.detailsHorizontal[1]}
                  loading="eager"
                  sizes="67vw"
                  className="h-full w-full"
                />
              </div>

              {/* Coluna Direita (33vw): Porta de Vidro (40% da altura) + Estante com Xadrez cromado, livros e Câmera Yashica inteiros (60% da altura) */}
              <div className="col-span-4 flex h-full flex-col">
                <MosaicPhoto
                  item={SOBRE_MOSAIC_BOTTOM.detailsVertical[0]}
                  loading="eager"
                  sizes="34vw"
                  className="h-[40%] w-full"
                />
                <MosaicPhoto
                  item={SOBRE_MOSAIC_BOTTOM.detailsVertical[1]}
                  loading="eager"
                  sizes="34vw"
                  className="h-[60%] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE & TABLET RETRATO (< lg): MOSAICO VERTICAL EQUILIBRADO ==================== */}
      <div className="w-full lg:hidden">
        {/* Foto Hero inicial logo abaixo do texto */}
        <MosaicPhoto
          item={SOBRE_HERO_IMAGE}
          priority
          sizes="100vw"
          className="aspect-[4/3] w-full sm:aspect-[16/10]"
        />

        {/* Bloco 1: Salas executivas e reuniões (2 pares balanceados) */}
        <div className="flex w-full flex-col">
          {SOBRE_MOBILE_ROWS_TOP.map((row) => {
            const totalAspect = row.reduce((sum, item) => sum + item.aspect, 0);
            return (
              <div key={row.map((item) => item.id).join("-")} className="flex w-full">
                {row.map((item) => (
                  <MosaicPhoto
                    key={item.id}
                    item={item}
                    sizes={`${Math.ceil((item.aspect / totalAspect) * 100)}vw`}
                    className="min-w-0"
                    style={{ flex: `${item.aspect} 1 0%`, aspectRatio: item.aspect }}
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* Destaque Lounge Criativo em largura total (100vw com proporção panorâmica real: letreiro + manifesto inteiros) */}
        <MosaicPhoto
          item={SOBRE_MOBILE_LOUNGE}
          loading="lazy"
          sizes="100vw"
          className="aspect-[16/10] w-full sm:aspect-[16/9]"
        />

        {/* Bloco 2: Trio vertical de arquitetura & equipamentos (cada foto com proporção vertical nativa) */}
        <div className="flex w-full">
          {(() => {
            const totalAspect = SOBRE_MOBILE_ROW_TRIO.reduce((sum, item) => sum + item.aspect, 0);
            return SOBRE_MOBILE_ROW_TRIO.map((item) => (
              <MosaicPhoto
                key={item.id}
                item={item}
                sizes={`${Math.ceil((item.aspect / totalAspect) * 100)}vw`}
                className="min-w-0"
                style={{ flex: `${item.aspect} 1 0%`, aspectRatio: item.aspect }}
              />
            ));
          })()}
        </div>

        {/* Bloco 3: Dupla horizontal de cultura & arte (obras abstratas e claquete com aspect ~1.5 real, zero corte) */}
        <div className="flex w-full">
          {(() => {
            const totalAspect = SOBRE_MOBILE_ROW_DUO.reduce((sum, item) => sum + item.aspect, 0);
            return SOBRE_MOBILE_ROW_DUO.map((item) => (
              <MosaicPhoto
                key={item.id}
                item={item}
                sizes={`${Math.ceil((item.aspect / totalAspect) * 100)}vw`}
                className="min-w-0"
                style={{ flex: `${item.aspect} 1 0%`, aspectRatio: item.aspect }}
              />
            ));
          })()}
        </div>
      </div>
    </section>
  );
}
