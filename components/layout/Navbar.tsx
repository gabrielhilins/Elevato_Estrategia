"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiArrowUpRight, FiX } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { IoMenu } from "react-icons/io5";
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
        compact ? "h-11 w-11" : "h-9 w-9"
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        aria-label="Navegação principal"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[var(--ease-elevato)] ${
          isScrolled ? "px-3 pt-3 sm:px-6 lg:px-8" : "px-3 pt-3 sm:px-6 lg:px-8 lg:pt-4"
        }`}
      >
        <nav
          aria-label="Menu principal"
          className={`pointer-events-auto relative mx-auto flex max-w-[1240px] items-center justify-between rounded-full border px-3 sm:px-4 transition-all duration-500 ease-[var(--ease-elevato)] lg:px-7 ${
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
              <a
                href="#contato"
                className="group ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4.5 py-2.5 text-[13.5px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_8px_20px_-8px_rgba(108,43,255,0.45)] transition-all duration-200 hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_12px_24px_-8px_rgba(108,43,255,0.55)] xl:px-5 xl:text-[14px]"
              >
                <span>Entre em contato</span>
                <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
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

            <div className="flex items-center gap-1 sm:gap-1.5">
              {/* Instagram Mobile sem fundo */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Elevato Estratégia"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-secondary transition-colors hover:text-brand dark:hover:text-brand-lilac"
              >
                <FaInstagram className="h-[18px] w-[18px]" />
              </a>

              {/* Botão de Tema Mobile sem fundo */}
              <ThemeToggleButton compact />

              {/* Botão Menu Hambúrguer Mobile */}
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-secondary transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac"
              >
                {isMenuOpen ? (
                  <FiX aria-hidden="true" className="h-[22px] w-[22px]" />
                ) : (
                  <IoMenu aria-hidden="true" className="h-[24px] w-[24px]" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* ==================== MENU DRAWER MOBILE (< lg) ==================== */}
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-label="Menu de navegação móvel"
          aria-hidden={!isMenuOpen}
          className={`mx-auto mt-2.5 max-w-[1240px] origin-top rounded-[24px] border border-border-subtle bg-[var(--glass-bg-strong)] p-5 shadow-[0_20px_48px_-14px_rgba(8,8,10,0.24)] backdrop-blur-2xl transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-elevato)] lg:hidden dark:shadow-[0_24px_56px_-14px_rgba(0,0,0,0.75)] ${
            isMenuOpen
              ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "invisible pointer-events-none -translate-y-2.5 scale-[0.97] opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeHref === link.href;
              return (
                <li
                  key={link.href}
                  style={{
                    transitionDelay: isMenuOpen ? `${50 + index * 35}ms` : "0ms",
                  }}
                  className={`transition-[opacity,transform] duration-300 ease-[var(--ease-elevato)] ${
                    isMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1.5 opacity-0"
                  }`}
                >
                  <a
                    href={link.href}
                    tabIndex={isMenuOpen ? undefined : -1}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 hover:bg-brand/8 hover:text-brand dark:hover:bg-white/[0.06] dark:hover:text-brand-lilac ${
                      isActive
                        ? "bg-brand/8 text-brand dark:bg-white/[0.06] dark:text-brand-lilac"
                        : "text-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            style={{
              transitionDelay: isMenuOpen
                ? `${50 + NAV_LINKS.length * 35}ms`
                : "0ms",
            }}
            className={`mt-4 border-t border-border-subtle pt-4 transition-[opacity,transform] duration-300 ease-[var(--ease-elevato)] ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-1.5 opacity-0"
            }`}
          >
            <a
              href="#contato"
              tabIndex={isMenuOpen ? undefined : -1}
              onClick={() => setIsMenuOpen(false)}
              className="group flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3 text-[14px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[0_10px_24px_-8px_rgba(108,43,255,0.5)] transition-all duration-200 hover:bg-brand-hover active:scale-[0.98]"
            >
              <span>Entre em contato</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
