"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiArrowUpRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { useTheme } from "@/components/theme/ThemeProvider";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Sobre", href: "#sobre" },
  { label: "Onde chegamos", href: "#onde-chegamos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Depoimentos", href: "#depoimentos" },
] as const;

const INSTAGRAM_URL = "https://www.instagram.com/agenciaelevato/";

const TRACKED_SECTIONS: ReadonlyArray<{ id: string; href: string }> = [
  { id: "hero", href: "" },
  { id: "videos", href: "" },
  { id: "servicos", href: "#servicos" },
  { id: "resultados", href: "#resultados" },
  { id: "sobre", href: "#sobre" },
  { id: "onde-chegamos", href: "#onde-chegamos" },
  { id: "feeds-clientes", href: "#portfolio" },
  { id: "portfolio", href: "#portfolio" },
  { id: "posicionamento", href: "" },
  { id: "depoimentos", href: "#depoimentos" },
  { id: "contato", href: "" },
  { id: "fundadores", href: "" },
];

function ThemeToggleButton({ compact = false }: { compact?: boolean }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Alternar para modo claro"
            : "Alternar para modo escuro"
          : "Alternar tema"
      }
      title={
        mounted
          ? isDark
            ? "Mudar para modo claro"
            : "Mudar para modo escuro"
          : "Alternar tema"
      }
      className={`group relative inline-flex items-center justify-center rounded-full text-secondary transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac ${
        compact ? "h-9 w-9 sm:h-10 sm:w-10" : "h-9 w-9"
      }`}
    >
      <FiSun className="hidden h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-12 dark:block" />
      <FiMoon className="block h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12 dark:hidden" />
    </button>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const reveal = () => setIsRevealed(true);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (window as Window & { __elevatoPreloaderDone?: boolean })
        .__elevatoPreloaderDone
    ) {
      const id = window.requestAnimationFrame(reveal);
      return () => window.cancelAnimationFrame(id);
    }

    window.addEventListener("elevato:preloader-reveal", reveal, { once: true });
    const fallbackTimer = window.setTimeout(reveal, 16500);

    return () => {
      window.removeEventListener("elevato:preloader-reveal", reveal);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateNavbarState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 28);

      if (scrollY < 40) {
        setActiveHref("");
        return;
      }

      const refY = Math.min(window.innerHeight * 0.35, 280);
      let matchedHref = "";

      for (const section of TRACKED_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= refY && rect.bottom > refY) {
          matchedHref = section.href;
          break;
        }
      }

      setActiveHref(matchedHref);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateNavbarState);
    };

    updateNavbarState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  return (
    <>
      <header
        aria-label="Navegação principal"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? "px-3 pt-3 sm:px-6 lg:px-8" : "px-3 pt-3 sm:px-6 lg:px-8 lg:pt-4"
        } ${
          isRevealed
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <nav
          aria-label="Menu principal"
          className={`relative isolate mx-auto flex max-w-[1240px] items-center justify-between rounded-full pl-3.5 pr-2 transition-[height] duration-500 ease-[var(--ease-elevato)] sm:pl-4 sm:pr-2.5 lg:px-7 ${
            isScrolled
              ? "h-[60px] sm:h-[62px] lg:h-[68px]"
              : "h-[60px] sm:h-[62px] lg:h-[76px]"
          }`}
        >
          {/* Camada isolada de vidro (sem overflow-hidden no nav e sem saturate/inset que geram traços na borda sobre fotos) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 rounded-full border border-brand/15 bg-white/82 shadow-[0_12px_32px_-12px_rgba(108,43,255,0.18)] backdrop-blur-xl transition-opacity duration-500 ease-[var(--ease-elevato)] dark:border-white/12 dark:bg-[#121119]/82 dark:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] ${
              isScrolled ? "opacity-100" : "opacity-100 lg:opacity-0"
            }`}
          />

          {/* ==================== DESKTOP / NOTEBOOK (lg+) ==================== */}
          <div className="hidden w-full items-center justify-between lg:flex">
            {/* Logo Setinha Fixa em degradê */}
            <a
              href="#hero"
              aria-label="Elevato Estratégia — início"
              className="group relative flex shrink-0 items-center overflow-visible py-1 transition-transform duration-300 hover:scale-[1.05]"
            >
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <Image
                  src="/img/marca/setinha.svg"
                  alt="Elevato Estratégia"
                  width={44}
                  height={44}
                  priority
                  className="h-[42px] w-[42px] select-none object-contain"
                />
              </div>
            </a>

            {/* Div dos links de navegação: centralizada no espaço restante para manter a mesma distância da logo e do bloco de ações à direita */}
            <div className="flex flex-1 items-center justify-center px-4 xl:px-6">
              <ul className="flex items-center gap-5 xl:gap-7">
                {NAV_LINKS.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        aria-current={isActive ? "location" : undefined}
                        className={`whitespace-nowrap py-2 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac xl:text-[14.5px] ${
                          isActive
                            ? "text-brand dark:text-brand-lilac"
                            : "text-secondary"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Lado Direito: Divisor 1px + Instagram (sem fundo), Modo Claro/Escuro (sem fundo), Botão Entre em contato */}
            <div className="flex shrink-0 items-center gap-2 xl:gap-3">
              <span
                aria-hidden="true"
                className="mr-1 h-4 w-px bg-border-strong/75"
              />

              {/* Ícone Instagram sem fundo */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Elevato Estratégia"
                title="Instagram"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-secondary transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac"
              >
                <FaInstagram className="h-[18px] w-[18px]" />
              </a>

              {/* Botão de Tema sem fundo */}
              <ThemeToggleButton />

              {/* Botão Entre em Contato */}
              <Link
                href="/contato"
                className="btn-sheen group ml-2 inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_12px_28px_-8px_rgba(108,43,255,0.6)] transition-all duration-200 hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_16px_32px_-8px_rgba(108,43,255,0.7)] xl:min-h-[48px] xl:px-7 xl:text-[15.5px]"
              >
                <span className="relative z-10">Entre em contato</span>
                <FiArrowUpRight className="relative z-10 h-[18px] w-[18px] transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* ==================== MOBILE / TABLET (< lg) ==================== */}
          <div className="flex w-full items-center justify-between lg:hidden">
            <a
              href="#hero"
              aria-label="Elevato Estratégia — voltar ao topo"
              className="relative flex items-center py-1 transition-transform duration-300 hover:scale-105"
            >
              <Image
                src="/img/marca/setinha.svg"
                alt="Elevato Estratégia"
                width={36}
                height={36}
                priority
                className="h-[30px] w-[30px] select-none object-contain min-[390px]:h-[34px] min-[390px]:w-[34px] sm:h-[36px] sm:w-[36px]"
              />
            </a>

            <div className="flex items-center gap-0.5 sm:gap-1.5">
              {/* Instagram Mobile sem fundo */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Elevato Estratégia"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-secondary transition-colors hover:text-brand dark:hover:text-brand-lilac sm:h-9 sm:w-9"
              >
                <FaInstagram className="h-[17px] w-[17px]" />
              </a>

              {/* Botão de Tema Mobile sem fundo */}
              <ThemeToggleButton compact />

              {/* Botão Entre em Contato Mobile */}
              <Link
                href="/contato"
                className="btn-sheen group ml-1 inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-5 py-3 text-[14px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_12px_26px_-6px_rgba(108,43,255,0.65)] transition-all duration-200 hover:bg-brand-hover active:scale-95 min-[390px]:min-h-[46px] min-[390px]:px-5.5 min-[390px]:text-[14.5px] sm:min-h-[48px] sm:px-6 sm:text-[15px]"
              >
                <span className="relative z-10">Entre em contato</span>
                <FiArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[18px] sm:w-[18px]" />
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
