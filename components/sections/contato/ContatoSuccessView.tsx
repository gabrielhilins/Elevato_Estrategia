"use client";

import { FiCheckCircle, FiX } from "react-icons/fi";
import { ModalPortal } from "@/components/ui/ModalPortal";

interface ContatoSuccessInlineProps {
  serviceName?: string;
}

export function ContatoSuccessInline({ serviceName }: ContatoSuccessInlineProps) {
  return (
    <div className="flex flex-col items-center py-6 text-center sm:py-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/30 bg-brand-soft text-brand shadow-[0_0_28px_-6px_rgba(108,43,255,0.35)] dark:border-brand-accent/45 dark:bg-brand/25 dark:text-[#D9C7FF]">
        <FiCheckCircle className="h-8 w-8" />
      </div>

      <h3 className="mt-6 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-primary sm:text-[1.75rem]">
        Sua solicitação foi enviada!
      </h3>

      <p className="mt-3 max-w-[46ch] text-justify [text-align-last:center] font-sans text-[0.9375rem] leading-[1.65] text-secondary sm:text-[1rem]">
        Recebemos seu diagnóstico para o{" "}
        <strong className="font-semibold text-primary">{serviceName}</strong>.
        Nas próximas horas, nossa equipe entrará em contato por ligação ou
        WhatsApp para dar continuidade ao seu atendimento.
      </p>

      <span className="mt-7 block font-sans text-[0.8125rem] font-semibold tracking-[-0.01em] text-muted sm:text-[0.875rem]">
        elevato®
      </span>
    </div>
  );
}

interface ContatoSuccessModalProps {
  formId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ContatoSuccessModal({
  formId,
  isOpen,
  onClose,
}: ContatoSuccessModalProps) {
  return (
    <ModalPortal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={`${formId}-modal-title`}
      ariaDescribedBy={`${formId}-modal-desc`}
      zIndexClass="z-50"
      backdropClassName="modal-backdrop-in fixed inset-0 bg-[#06040D]/82 backdrop-blur-xl"
    >
      <div className="modal-card-in relative z-10 w-full max-w-[520px] overflow-hidden rounded-[28px] border border-white/18 bg-[linear-gradient(145deg,rgba(32,16,64,0.95)_0%,rgba(14,10,26,0.97)_65%,rgba(108,43,255,0.24)_100%)] p-7 text-center text-[#F7F7F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_32px_90px_-16px_rgba(0,0,0,0.9),0_0_48px_-12px_rgba(138,63,252,0.45)] backdrop-blur-2xl sm:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent to-transparent"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar modal de confirmação"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/75 transition-colors hover:border-white/25 hover:bg-white/12 hover:text-white"
        >
          <FiX className="h-4 w-4" />
        </button>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-accent/45 bg-brand/25 text-[#E5D4FF] shadow-[0_0_32px_-4px_rgba(138,63,252,0.65)]">
          <FiCheckCircle className="h-8 w-8" />
        </div>

        <h3
          id={`${formId}-modal-title`}
          className="mt-6 font-display text-[1.625rem] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[1.875rem]"
        >
          Sua solicitação foi enviada!
        </h3>

        <p
          id={`${formId}-modal-desc`}
          className="mt-3.5 text-justify [text-align-last:center] font-sans text-[0.9375rem] leading-[1.65] text-[var(--text-on-night-soft)] sm:text-[1rem]"
        >
          Nas próximas horas, nossa equipe entrará em contato por ligação ou
          WhatsApp para dar continuidade ao seu atendimento. Fique atento ao
          celular. Muito obrigado pelo contato!
        </p>

        <span className="mt-7 block font-sans text-[0.8125rem] font-semibold tracking-[-0.01em] text-white/45 sm:text-[0.875rem]">
          elevato®
        </span>
      </div>
    </ModalPortal>
  );
}
