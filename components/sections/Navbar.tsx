"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiSun, FiMoon, FiArrowUpRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { useTheme } from "@/components/theme/ThemeProvider";

const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Resultados", href: "#resultados" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Onde chegamos", href: "#onde-chegamos" },
] as const;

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

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        aria-label="Navegação principal"
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[var(--ease-elevato)] ${
          isScrolled ? "px-3 pt-3 sm:px-6 lg:px-8" : "px-3 pt-3 sm:px-6 lg:px-8 lg:pt-4"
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
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="whitespace-nowrap py-2 text-[13.5px] font-medium tracking-[-0.01em] text-secondary transition-colors duration-200 hover:text-brand dark:hover:text-brand-lilac xl:text-[14.5px]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lado Direito: Instagram (sem fundo), Modo Claro/Escuro (sem fundo), Botão Entre em contato */}
            <div className="flex shrink-0 items-center gap-2 xl:gap-3">
              {/* Ícone Instagram sem fundo */}
              <a
                href="https://instagram.com"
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
                className="group ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4.5 py-2.5 text-[13.5px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_22px_-6px_rgba(108,43,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_28px_-6px_rgba(138,63,252,0.68)] xl:px-5 xl:text-[14px]"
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

            <div className="flex items-center gap-1 sm:gap-2">
              {/* Instagram Mobile sem fundo */}
              <a
                href="https://instagram.com"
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
              <a
                href="#contato"
                className="group ml-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-brand px-3.5 py-2 text-[12px] font-semibold leading-none tracking-[-0.01em] text-on-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_-6px_rgba(108,43,255,0.55)] transition-all duration-200 active:scale-95 sm:px-4 sm:py-2.5 sm:text-[13.5px]"
              >
                <span>Entre em contato</span>
                <FiArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
