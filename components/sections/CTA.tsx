"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { FaHeart, FaInstagram, FaUserGroup } from "react-icons/fa6";

interface InstagramBackdropCardProps {
  href: string;
  src: string;
  alt: string;
  className?: string;
}

function InstagramBackdropCard({
  href,
  src,
  alt,
  className = "",
}: InstagramBackdropCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={alt}
      className={`group/phone pointer-events-auto block w-[148px] shrink-0 transition-all duration-300 ease-[var(--ease-elevato)] hover:z-40 hover:scale-[1.06] sm:w-[190px] md:w-[210px] lg:w-[216px] xl:w-[232px] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[22px] border border-white/12 bg-[#0D0E12]/95 p-[4px] opacity-80 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.85)] transition-all duration-300 ease-[var(--ease-elevato)] group-hover/phone:border-brand-accent/70 group-hover/phone:opacity-100 group-hover/phone:shadow-[0_28px_64px_-14px_rgba(138,63,252,0.5)] sm:rounded-[26px] sm:p-[5px]">
        {/* Filete especular no topo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        <div className="relative flex aspect-[39/50] w-full flex-col overflow-hidden rounded-[18px] bg-[#0D0E12] sm:rounded-[21px]">
          {/* Barra segura superior para a Dynamic Island */}
          <div
            aria-hidden="true"
            className="relative z-20 flex h-[20px] w-full shrink-0 items-center justify-center bg-[#0D0E12] sm:h-[24px]"
          >
            <span className="h-[10px] w-[42px] rounded-full bg-black ring-1 ring-white/10 sm:h-[12px] sm:w-[48px]" />
          </div>

          <div className="relative w-full flex-1 overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 640px) 160px, 235px"
              className="select-none object-cover object-top"
            />

            {/* Vignette escura nas bordas e na base para fundir na ilustração como na referência */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_95%_90%_at_50%_38%,transparent_42%,rgba(13,14,18,0.78)_100%)] transition-opacity duration-300 group-hover/phone:opacity-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#120924] via-[#120924]/70 to-transparent"
            />
          </div>
        </div>
      </div>
    </a>
  );
}

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneLeftParallaxRef = useRef<HTMLDivElement>(null);
  const phoneRightParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const section = sectionRef.current;
        const p1 = phoneLeftParallaxRef.current;
        const p2 = phoneRightParallaxRef.current;
        if (!section || !p1 || !p2) return;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom < 0 || rect.top > vh) return;
        const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
        p1.style.transform = `translate3d(0, ${offset * -12}px, 0)`;
        p2.style.transform = `translate3d(0, ${offset * 12}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contato"
      aria-labelledby="cta-heading"
      className="relative flex min-h-[90vh] w-full scroll-mt-20 flex-col justify-center overflow-x-clip bg-canvas-lilac py-[var(--section-y)] lg:min-h-screen"
    >
      {/* Dissolve inferior suave retornando para S0 Canvas do Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-canvas"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-4 sm:px-8 lg:px-10">
        {/* ==================== PALCO UNIFICADO: CTA + FUNDADORES (N-Violet Imersivo) ==================== */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="on-night surface-night-violet grain relative overflow-hidden rounded-[28px] border border-white/12 px-6 pt-14 pb-12 text-[#F7F7F5] shadow-[0_28px_76px_-24px_rgba(18,14,34,0.62)] sm:rounded-[36px] sm:px-12 sm:pt-20 sm:pb-16 lg:px-16 lg:pt-22 lg:pb-18 xl:px-20 xl:pt-24 xl:pb-20 dark:border-white/10 dark:shadow-[0_32px_80px_-24px_rgba(0,0,0,0.82)]"
        >
          {/* Filete especular superior em degradê da marca */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent"
          />

          {/* Linhas ortogonais de 1px emoldurando o quadrante esquerdo do card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none overflow-hidden"
          >
            <span className="absolute inset-y-0 left-8 hidden w-px bg-white/10 lg:block xl:left-11" />
            <span className="absolute inset-x-0 top-10 hidden h-px bg-gradient-to-r from-white/12 via-white/6 to-transparent lg:block" />
          </div>

          {/* Grid sutil de pontos com fade radial no fundo do card */}
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_85%_80%_at_70%_50%,#000_25%,transparent_100%)]"
          />

          {/* Halos atmosféricos concentrados atrás da ilustração dos fundadores */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-brand/30 blur-[115px] sm:h-[560px] sm:w-[560px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[16%] -bottom-24 h-[280px] w-[380px] rounded-full bg-brand-magenta/22 blur-[95px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* ==================== COLUNA DE TEXTO E BOTÕES ==================== */}
            <div
              data-aos="fade-right"
              data-aos-delay="120"
              className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left"
            >
              <h2 id="cta-heading" className="font-display text-[#F7F7F5]">
                <span className="block text-[1.55rem] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--text-on-night-soft)] sm:text-[1.85rem] lg:text-[2.1rem]">
                  Sua história merece ser
                </span>
                <span className="mt-1.5 block text-[2.75rem] font-bold leading-[1.02] tracking-[-0.04em] text-[#F7F7F5] sm:text-[3.5rem] lg:text-[4rem]">
                  bem contada,
                </span>
                <span className="mt-4 block font-sans text-[1.125rem] font-normal leading-[1.6] tracking-[-0.01em] text-[var(--text-on-night-soft)] sm:mt-4.5 sm:text-[1.25rem] lg:text-[1.375rem]">
                  e a gente{" "}
                  <mark className="inline-block rounded-[6px] bg-brand px-2.5 py-0.5 font-semibold text-white shadow-[0_6px_18px_-6px_rgba(108,43,255,0.55)]">
                    sabe como fazer isso.
                  </mark>
                </span>
              </h2>

              <div className="mt-9 flex w-full flex-col items-center gap-3.5 sm:mt-10 sm:w-auto lg:items-start">
                {/* Botão Primário: WhatsApp */}
                <a
                  href="https://wa.me/5527981446677?text=Ol%C3%A1!%20Quero%20contar%20a%20hist%C3%B3ria%20da%20minha%20marca%20com%20a%20Elevato%20Estrat%C3%A9gia."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex min-h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-3.5 font-sans text-[0.96875rem] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_10px_24px_-10px_rgba(108,43,255,0.55)] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_14px_28px_-10px_rgba(138,63,252,0.65)] sm:w-auto"
                >
                  <span className="relative">
                    Quero contar minha história com vocês
                  </span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="relative h-4 w-4 shrink-0 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                {/* Botão Secundário: Acompanhe a Elevato no Instagram */}
                <a
                  href="https://www.instagram.com/agenciaelevato/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-brand-accent bg-transparent px-7 py-3 font-sans text-[0.96875rem] font-semibold leading-none tracking-[-0.01em] text-[#E6DAFF] transition-all duration-300 ease-[var(--ease-elevato)] hover:-translate-y-0.5 hover:bg-brand/20 hover:text-white hover:shadow-[0_10px_24px_-6px_rgba(108,43,255,0.3)] sm:w-auto"
                >
                  <FaInstagram
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-current"
                  />
                  <span>Acompanhe a Elevato no Instagram</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            {/* ==================== ILUSTRAÇÃO UNIFICADA: SETA OFICIAL + INSTAGRAMS + FUNDADORES ==================== */}
            <div className="relative flex flex-col items-center justify-center pt-2 lg:col-span-7 lg:pt-0">
              <div className="relative flex w-full max-w-[660px] flex-col items-center justify-end">
                {/* CAMADA 1: Seta Oficial da Elevato (vetorial pura, fiel ao formato da marca) com opacidade atrás dos fundadores */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 -top-3 z-0 -translate-x-1/2 sm:-top-6"
                >
                  <svg
                    viewBox="0 0 351 323"
                    fill="none"
                    className="h-[230px] w-[250px] opacity-28 drop-shadow-[0_0_54px_rgba(138,63,252,0.5)] sm:h-[300px] sm:w-[326px] lg:h-[340px] lg:w-[370px]"
                  >
                    <defs>
                      <linearGradient
                        id="cta-official-arrow-grad"
                        x1="8%"
                        y1="92%"
                        x2="92%"
                        y2="10%"
                      >
                        <stop offset="0%" stopColor="#C526FF" stopOpacity="0.15" />
                        <stop offset="48%" stopColor="#8A3FFC" stopOpacity="0.78" />
                        <stop offset="100%" stopColor="#9B6BFF" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M320 42H74C54.1177 42 38 58.1177 38 78V100H213L8 290H96L260 135V290H284C303.882 290 320 273.882 320 254V42Z"
                      fill="url(#cta-official-arrow-grad)"
                    />
                  </svg>
                </div>

                {/* CAMADA 2: Telas do Instagram inclinadas nas laterais atrás dos ombros dos fundadores */}
                <div className="pointer-events-none absolute inset-x-0 top-[8%] z-10 flex items-center justify-between px-0 sm:top-[10%] sm:px-2 lg:px-0">
                  <div
                    data-aos="fade-right"
                    data-aos-delay="180"
                    data-aos-duration="850"
                  >
                    <div
                      ref={phoneLeftParallaxRef}
                      className="will-change-transform"
                    >
                      <InstagramBackdropCard
                        href="https://www.instagram.com/agenciaelevato/"
                        src="/img/instas/elevato.webp"
                        alt="Perfil do Instagram da Agência Elevato Estratégia"
                        className="-ml-3 -rotate-[11deg] sm:ml-0 sm:-rotate-[12deg]"
                      />
                    </div>
                  </div>

                  <div
                    data-aos="fade-left"
                    data-aos-delay="260"
                    data-aos-duration="850"
                  >
                    <div
                      ref={phoneRightParallaxRef}
                      className="will-change-transform"
                    >
                      <InstagramBackdropCard
                        href="https://www.instagram.com/pallomaspala/"
                        src="/img/instas/palloma.webp"
                        alt="Perfil do Instagram de Palloma Spala com 104 mil seguidores"
                        className="-mr-3 rotate-[11deg] sm:mr-0 sm:rotate-[12deg]"
                      />
                    </div>
                  </div>
                </div>

                {/* CAMADA 3: Retrato recortado dos Fundadores em primeiro plano (2x Retina sem recompressão, melhor dimensionado no mobile) */}
                <div
                  data-aos="zoom-in-up"
                  data-aos-delay="140"
                  data-aos-duration="850"
                  className="pointer-events-none relative z-20 mt-8 w-[98%] max-w-[480px] sm:mt-8 sm:w-[86%] sm:max-w-[530px] lg:w-[88%] lg:max-w-[550px]"
                >
                  <div className="relative aspect-[848/570] w-full">
                    <Image
                      src="/img/fundadores/fundadores-cutout.webp"
                      alt="Fundadores da Elevato Estratégia"
                      fill
                      unoptimized
                      priority={false}
                      sizes="(max-width: 640px) 96vw, (max-width: 1024px) 530px, 550px"
                      className="select-none object-contain object-bottom drop-shadow-[0_22px_48px_rgba(7,5,14,0.88)]"
                    />
                  </div>
                </div>

                {/* CAMADA 4: Badges flutuantes de engajamento social (inspirados na referência) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[10%] left-[2%] z-30 flex h-11 w-11 -rotate-[12deg] items-center justify-center rounded-2xl border border-white/15 bg-[#0B0914]/90 text-brand-lilac shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-[14%] sm:left-[7%] sm:h-14 sm:w-14"
                >
                  <FaHeart className="h-5 w-5 text-[#B975FF] drop-shadow-[0_0_10px_rgba(185,117,255,0.6)] sm:h-6 sm:w-6" />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[12%] right-[2%] z-30 flex h-11 w-11 rotate-[12deg] items-center justify-center rounded-2xl border border-white/15 bg-[#0B0914]/90 text-brand-lilac shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-md sm:bottom-[16%] sm:right-[7%] sm:h-14 sm:w-14"
                >
                  <FaUserGroup className="h-5 w-5 text-[#B975FF] drop-shadow-[0_0_10px_rgba(185,117,255,0.6)] sm:h-6 sm:w-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
