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
          className={`relative mx-auto flex max-w-[1240px] items-center justify-between rounded-full border px-3 sm:px-4 transition-all duration-500 ease-[var(--ease-elevato)] lg:px-7 ${
            isScrolled
              ? "h-[60px] liquid-glass-strong border-border-subtle shadow-[0_14px_38px_-14px_rgba(8,8,10,0.18)] sm:h-[62px] lg:h-[68px] dark:shadow-[0_18px_48px_-12px_rgba(0,0,0,0.7)]"
              : "h-[60px] border-border-subtle bg-[var(--glass-bg-strong)] shadow-[0_14px_38px_-14px_rgba(8,8,10,0.18)] backdrop-blur-xl sm:h-[62px] dark:shadow-[0_18px_48px_-12px_rgba(0,0,0,0.7)] lg:h-[76px] lg:border-transparent lg:bg-transparent lg:shadow-none lg:backdrop-blur-none lg:dark:shadow-none"
          }`}
        >
          {/* Filete especular superior sutil ao rolar */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/45 to-transparent transition-opacity duration-500 ${
              isScrolled ? "opacity-100" : "opacity-0 lg:opacity-0"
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
                className="btn-sheen group ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-5 py-3 text-[14px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_10px_24px_-8px_rgba(108,43,255,0.55)] transition-all duration-200 hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_14px_28px_-8px_rgba(108,43,255,0.65)] xl:px-6 xl:py-3.5 xl:text-[14.5px]"
              >
                <span className="relative z-10">Entre em contato</span>
                <FiArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
                className="h-[32px] w-[32px] select-none object-contain sm:h-[36px] sm:w-[36px]"
              />
            </a>

            <div className="flex items-center gap-1 sm:gap-2">
              {/* Instagram Mobile sem fundo */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Elevato Estratégia"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-secondary transition-colors hover:text-brand dark:hover:text-brand-lilac"
              >
                <FaInstagram className="h-[17px] w-[17px]" />
              </a>

              {/* Botão de Tema Mobile sem fundo */}
              <ThemeToggleButton compact />

              {/* Botão Entre em Contato Mobile */}
              <Link
                href="/contato"
                className="btn-sheen group ml-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 py-2.5 text-[13px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_10px_24px_-6px_rgba(108,43,255,0.6)] transition-all duration-200 hover:bg-brand-hover active:scale-95 min-[390px]:px-4.5 min-[390px]:py-3 min-[390px]:text-[13.5px] sm:px-5 sm:py-3 sm:text-[14.5px]"
              >
                <span className="relative z-10">Entre em contato</span>
                <FiArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
