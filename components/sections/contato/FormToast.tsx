"use client";

import { FiAlertCircle, FiX } from "react-icons/fi";
import type { ToastState } from "./form-utils";

interface FormToastProps {
  toast: ToastState | null;
  isModalMode: boolean;
  onDismiss: () => void;
}

export function FormToast({ toast, isModalMode, onDismiss }: FormToastProps) {
  return (
    <div
      aria-live="assertive"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-[120] flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6 sm:justify-end"
    >
      {toast && (
        <div
          role="alert"
          className={`pointer-events-auto flex w-full max-w-[420px] items-start gap-3.5 rounded-2xl border p-4 text-left backdrop-blur-2xl transition-all duration-300 ${
            isModalMode
              ? toast.type === "error"
                ? "border-rose-500/40 bg-surface text-primary shadow-[0_18px_42px_-12px_rgba(8,8,10,0.22)] dark:bg-[#1B0D24]/95 dark:text-[#F7F7F5]"
                : "border-brand/35 bg-surface text-primary shadow-[0_18px_42px_-12px_rgba(8,8,10,0.22)] dark:border-brand-accent/55 dark:bg-[#180D32]/95 dark:text-[#F7F7F5]"
              : toast.type === "error"
                ? "border-rose-400/45 bg-[#1B0D24]/95 text-[#F7F7F5] shadow-[0_22px_54px_-12px_rgba(0,0,0,0.8)]"
                : "border-brand-accent/60 bg-[#180D32]/95 text-[#F7F7F5] shadow-[0_22px_54px_-12px_rgba(0,0,0,0.8)]"
          }`}
        >
          <span
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              toast.type === "error"
                ? isModalMode
                  ? "bg-rose-500/15 text-rose-600 dark:text-rose-300"
                  : "bg-rose-500/20 text-rose-300"
                : isModalMode
                  ? "bg-brand-soft text-brand dark:text-[#D9C7FF]"
                  : "bg-brand/25 text-[#D9C7FF]"
            }`}
          >
            <FiAlertCircle className="h-4 w-4" />
          </span>

          <div className="min-w-0 flex-1">
            <p
              className={`font-display text-[0.875rem] font-semibold leading-snug ${
                isModalMode ? "text-primary" : "text-white"
              }`}
            >
              {toast.title}
            </p>
            <p
              className={`mt-0.5 font-sans text-[0.8125rem] leading-relaxed ${
                isModalMode
                  ? "text-secondary"
                  : "text-[var(--text-on-night-soft)]"
              }`}
            >
              {toast.message}
            </p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Fechar aviso"
            className={`inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
              isModalMode
                ? "text-muted hover:bg-canvas-alt hover:text-primary"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
