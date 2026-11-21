"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FiArrowDown, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import ScrollExpand, { type ScrollExpandMediaItem } from "@/components/ui/ScrollExpand";
import { SOBRE_CONTENT, SOBRE_GALLERY_ITEMS } from "@/data/sobre";

const SEDE_OBJECT_POSITIONS: Record<string, string> = {
  "sede-2": "center 32%",
  "sede-agencia-criativa": "center 30%",
  "sede-3": "center 35%",
  "sede-equipe-escritorio": "center 20%",
};

const SEDE_MEDIA_ITEMS: readonly ScrollExpandMediaItem[] = SOBRE_GALLERY_ITEMS.filter(
  (item): item is typeof item & { src: string } => Boolean(item.src),
).map((item) => ({
  src: item.src,
  alt: item.alt,
  objectPosition: SEDE_OBJECT_POSITIONS[item.id] ?? item.objectPosition ?? "center center",
}));

export function Sobre() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Alterna suavemente entre as fotos da sede apenas após 4 segundos que a seção foi expandida
  useEffect(() => {
    if (!isExpanded || userPaused || SEDE_MEDIA_ITEMS.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Aguarda 4 segundos de carência após a expansão antes de iniciar a primeira troca automática
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % SEDE_MEDIA_ITEMS.length);
      intervalId = window.setInterval(() => {
        setActiveSlide((prev) => (prev + 1) % SEDE_MEDIA_ITEMS.length);
      }, 5500);
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [isExpanded, userPaused]);

  const handleSelectPhoto = (index: number) => {
    setUserPaused(true);
    setActiveSlide(index);
  };

  const handleStepPhoto = (delta: number) => {
    setUserPaused(true);
    setActiveSlide((prev) => (prev + delta + SEDE_MEDIA_ITEMS.length) % SEDE_MEDIA_ITEMS.length);
  };

  return (
    <section
      id="sobre"
      aria-label="Sobre nós"
      className="relative w-full scroll-mt-0 bg-canvas"
    >
      <ScrollExpand
        useWindowScroll
        mediaItems={SEDE_MEDIA_ITEMS}
        activeMediaIndex={isExpanded ? activeSlide : 0}
        onExpandedChange={setIsExpanded}
        startWidth={30}
        startHeight={42}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.1}
        overlayScrim={1}
        scrollDistance={1.05}
        holdDistance={0.3}
        smoothing={0.08}
        title={
          <span className="whitespace-nowrap font-display text-[clamp(3.25rem,13vw,9.5rem)] font-semibold leading-none tracking-[-0.04em]">
            {SOBRE_CONTENT.title}
          </span>
        }
        scrollHint={
          <span className="inline-flex items-center gap-1.5">
            <span>{SOBRE_CONTENT.scrollHint}</span>
            <FiArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="on-night mx-auto flex w-full max-w-[760px] flex-col items-center text-center text-white"
        >
          {/* Slogan em itálico com acento roxo vivo dos criativos */}
          <h2 className="font-display text-[1.625rem] font-medium italic leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.125rem] lg:text-[2.5rem]">
            Estratégia que move <em className="t-em">marcas adiante.</em>
          </h2>

          {/* Descrição justificada, fiel ao texto original */}
          <div className="mt-3.5 max-w-[60ch] space-y-2.5 text-justify font-sans text-[0.875rem] leading-[1.62] text-white/90 [text-align-last:center] sm:text-[0.9375rem] lg:text-[1rem]">
            <p>
              Estruturamos o marketing da sua empresa, construímos seu
              posicionamento digital e geramos resultados com conteúdo
              estratégico personalizado.
            </p>
            <p>
              Estamos em Vitória, no Espírito Santo, com equipe própria,
              presencial e equipamentos completos para atender empresas de
              diversos segmentos.
            </p>
          </div>

          {/* Endereço e redes sem fundo no texto */}
          <div className="mt-5 flex w-full max-w-[540px] flex-col items-center justify-center gap-3 border-t border-white/15 pt-4 sm:flex-row sm:gap-4">
            <p className="text-[0.8125rem] font-medium tracking-[-0.01em] text-white/85 sm:text-[0.875rem]">
              Vitória, ES · R. Dionísio Rosendo, 155
            </p>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/25 sm:block"
            />

            <div className="flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/agenciaelevato/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Elevato Estratégia"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/65 hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/5527981446677"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Elevato Estratégia"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/65 hover:text-white"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Seletor centralizado das 4 fotos da sede */}
          <div className="mt-5 flex items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleStepPhoto(-1)}
              aria-label="Foto anterior da sede"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/60 hover:bg-black/55 hover:text-white sm:h-9 sm:w-9"
            >
              <FiChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {SEDE_MEDIA_ITEMS.map((item, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => handleSelectPhoto(idx)}
                    aria-label={`Ver foto ${idx + 1} da sede`}
                    aria-pressed={isActive}
                    className={`group relative aspect-[16/10] w-[58px] cursor-pointer overflow-hidden rounded-lg border transition-all duration-300 ease-[var(--ease-elevato)] sm:w-[82px] lg:w-[96px] ${
                      isActive
                        ? "scale-[1.04] border-white opacity-100 shadow-[0_8px_22px_rgba(0,0,0,0.55)] ring-2 ring-brand-accent/70"
                        : "border-white/35 opacity-85 hover:border-white/80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      unoptimized
                      sizes="110px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStepPhoto(1)}
              aria-label="Próxima foto da sede"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/35 text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/60 hover:bg-black/55 hover:text-white sm:h-9 sm:w-9"
            >
              <FiChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </ScrollExpand>
    </section>
  );
}
