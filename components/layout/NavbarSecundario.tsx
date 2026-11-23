"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowLeft, FiMoon, FiSun } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa6";
import { useTheme } from "@/components/theme/ThemeProvider";

interface NavbarSecundarioProps {
  backHref?: string;
  backLabel?: string;
  showBackButton?: boolean;
}

export function NavbarSecundario({
  backHref = "/",
  backLabel = "Voltar",
  showBackButton = true,
}: NavbarSecundarioProps = {}) {
  const { theme, mounted, toggleTheme } = useTheme();
  const pathname = usePathname();
  const isDark = mounted && theme === "dark";
  const isContatoRoute =
    pathname === "/contato" || pathname?.startsWith("/contato/");

  return (
    <header
      aria-label="Navegação secundária"
      className={`w-full pt-6 pb-2 sm:pt-8 lg:pt-10 ${
        isContatoRoute ? "relative z-20 bg-transparent" : "bg-canvas"
      }`}
    >
      <nav
        aria-label="Topo da página"
        className={`mx-auto w-full max-w-[1240px] items-center px-4 sm:px-8 lg:px-10 ${
          showBackButton ? "grid grid-cols-3" : "flex justify-between"
        }`}
      >
        {/* Esquerda: Botão de Voltar (apenas quando showBackButton = true) */}
        {showBackButton && (
          <div className="justify-self-start">
            <Link
              href={backHref}
              className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-sans text-[13px] font-medium transition-all duration-200 sm:px-4 sm:text-[13.5px] ${
                isContatoRoute
                  ? "border-white/16 bg-white/[0.06] text-[#F7F7F5]/90 backdrop-blur-md hover:border-brand-accent/60 hover:bg-white/[0.12] hover:text-white"
                  : "border-border-subtle bg-surface text-secondary hover:border-brand/40 hover:text-primary dark:hover:border-brand-accent/50"
              }`}
            >
              <FiArrowLeft
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-elevato)] group-hover:-translate-x-0.5"
              />
              <span>{backLabel}</span>
            </Link>
          </div>
        )}

        {/* Logo Setinha (centralizada quando há botão Voltar; à esquerda quando não há) */}
        <div className={showBackButton ? "justify-self-center" : ""}>
          <Link
            href="/"
            aria-label="Elevato Estratégia — voltar para página inicial"
            className="group relative inline-flex items-center py-1 transition-transform duration-300 hover:scale-105"
          >
            {isContatoRoute ? (
              <Image
                src="/img/marca/setinha branca.svg"
                alt="Elevato Estratégia"
                width={44}
                height={44}
                priority
                className="h-[34px] w-[34px] select-none object-contain transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[38px] sm:w-[38px] lg:h-[42px] lg:w-[42px]"
              />
            ) : (
              <Image
                src="/img/marca/setinha.svg"
                alt="Elevato Estratégia"
                width={44}
                height={44}
                priority
                className="h-[34px] w-[34px] select-none object-contain transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[38px] sm:w-[38px] lg:h-[42px] lg:w-[42px]"
              />
            )}
          </Link>
        </div>

        {/* Direita: Ícone do Instagram + Alternador de Modo Claro/Escuro */}
        <div className="flex items-center gap-1 justify-self-end sm:gap-2">
          <a
            href="https://www.instagram.com/agenciaelevato/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Elevato Estratégia"
            title="Instagram"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
              isContatoRoute
                ? "text-[#F7F7F5]/80 hover:text-white"
                : "text-secondary hover:text-brand dark:hover:text-brand-lilac"
            }`}
          >
            <FaInstagram className="h-[18px] w-[18px]" />
          </a>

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
            className={`group relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 ${
              isContatoRoute
                ? "text-[#F7F7F5]/80 hover:text-white"
                : "text-secondary hover:text-brand dark:hover:text-brand-lilac"
            }`}
          >
            <FiSun className="hidden h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-12 dark:block" />
            <FiMoon className="block h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12 dark:hidden" />
          </button>
        </div>
      </nav>
    </header>
  );
}
