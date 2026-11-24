"use client";

import { FiArrowUp } from "react-icons/fi";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Voltar ao início da página"
      className="group inline-flex cursor-pointer items-center gap-1.5 font-sans text-[0.8125rem] font-medium text-secondary transition-colors duration-200 hover:text-primary dark:text-muted dark:hover:text-white"
    >
      <span>Voltar ao início</span>
      <FiArrowUp
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-elevato)] group-hover:-translate-y-0.5"
      />
    </button>
  );
}
