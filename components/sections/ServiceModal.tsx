"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiStar, FiX } from "react-icons/fi";
import { useModalScrollLock } from "@/components/scroll/useModalScrollLock";
import type { ServiceItem } from "@/data/servicos";
import { ContatoForm } from "./ContatoForm";

const MODAL_TRANSITION_MS = 420;

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

function renderDiagnosticTitle(name: string) {
  const trimmed = name.trim();
  if (trimmed.toLowerCase().startsWith("elevato ")) {
    const suffix = trimmed.slice(8).trim();
    return (
      <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-sans text-[1rem] font-medium tracking-[-0.015em] text-secondary sm:text-[1.125rem]">
          Diagnóstico
        </span>
        <span className="inline-flex items-baseline gap-1.5">
          <span className="font-display text-[1.35rem] font-semibold italic tracking-[-0.035em] text-brand-vivid sm:text-[1.55rem]">
            ELEVATO
          </span>
          <span className="font-sans text-[1rem] font-normal uppercase tracking-[0.08em] text-primary sm:text-[1.125rem]">
            {suffix}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="font-display text-[1.25rem] font-semibold tracking-[-0.025em] text-primary sm:text-[1.5rem]">
      Diagnóstico {trimmed}
    </span>
  );
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const [prevService, setPrevService] = useState<ServiceItem | null>(service);
  const [displayService, setDisplayService] = useState<ServiceItem | null>(
    service,
  );
  const [isRendered, setIsRendered] = useState(Boolean(service));
  const [isVisible, setIsVisible] = useState(false);

  useModalScrollLock(isRendered);

  if (service !== prevService) {
    setPrevService(service);
    if (service !== null) {
      setDisplayService(service);
      setIsRendered(true);
    } else {
      setIsVisible(false);
    }
  }

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (service !== null) {
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });

      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    if (!isRendered) return;
    const timer = window.setTimeout(() => {
      setIsRendered(false);
    }, MODAL_TRANSITION_MS);

    return () => window.clearTimeout(timer);
  }, [service, isRendered]);

  useEffect(() => {
    if (!isRendered) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, MODAL_TRANSITION_MS);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isRendered, onClose]);

  if (!isRendered || !displayService || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop adaptativo */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-[#08080A]/55 backdrop-blur-md transition-opacity duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#06040D]/78 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Modal na estética limpa Light/Dark da landing page */}
      <div
        data-lenis-prevent
        className={`relative z-10 flex max-h-[94dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-[22px] border border-border-subtle bg-surface text-primary shadow-[0_24px_70px_-16px_rgba(8,8,10,0.22),0_0_40px_-14px_rgba(108,43,255,0.16)] transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] sm:rounded-[26px] dark:border-white/14 dark:shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85),0_0_48px_-12px_rgba(108,43,255,0.28)] ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.95] opacity-0"
        }`}
      >
        {/* Filete especular roxo sutil no topo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-brand/55 to-transparent dark:via-brand-accent/70"
        />

        {/* Cabeçalho enxuto com o lockup Diagnóstico ELEVATO [SERVIÇO] */}
        <header className="relative z-10 flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-3 sm:px-7 sm:py-3.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <h2 id="service-modal-title" className="leading-tight">
              {renderDiagnosticTitle(displayService.name)}
            </h2>

            {displayService.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-0.5 font-sans text-[0.7rem] font-medium text-brand dark:text-brand-lilac">
                <FiStar aria-hidden="true" className="h-3 w-3 fill-current" />
                <span>{displayService.badge}</span>
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-canvas text-secondary transition-colors hover:border-brand/40 hover:text-primary dark:bg-surface-alt dark:hover:border-brand-accent/50"
          >
            <FiX className="h-5 w-5" />
          </button>
        </header>

        {/* Conteúdo compacto dimensionado para caber sem scroll em telas padrão */}
        <div
          data-lenis-prevent
          className="relative z-10 flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-7 sm:py-5"
        >
          <ContatoForm
            key={displayService.id}
            selectedService={displayService}
            onCloseModal={onClose}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
