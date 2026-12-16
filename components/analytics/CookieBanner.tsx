"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  OPEN_PREFERENCES_EVENT,
  getConsent,
  setConsent,
  subscribeConsent,
  type ConsentChoice,
} from "./consent";

export function CookieBanner() {
  const consent = useSyncExternalStore<ConsentChoice | null | "pending">(
    subscribeConsent,
    getConsent,
    () => "pending",
  );
  const [isManuallyOpened, setIsManuallyOpened] = useState(false);

  useEffect(() => {
    const reopen = () => setIsManuallyOpened(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
  }, []);

  const isOpen = consent === null || isManuallyOpened;
  if (!isOpen) return null;

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setIsManuallyOpened(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-[720px] rounded-[18px] border border-border-subtle bg-canvas p-4 text-primary shadow-[0_18px_44px_-16px_rgba(8,8,10,0.45)] sm:inset-x-6 sm:bottom-6 sm:p-5"
    >
      <p className="font-sans text-[0.8125rem] leading-relaxed text-secondary">
        Usamos cookies do Meta e do Google para medir as visitas e o resultado
        dos nossos anúncios. Eles só são ativados se você aceitar. Saiba mais na
        nossa{" "}
        <Link
          href="/politica-de-privacidade"
          className="underline underline-offset-2 hover:text-primary"
        >
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-[42px] cursor-pointer rounded-full border border-border-subtle px-5 font-sans text-[0.8125rem] font-semibold text-primary transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-[42px] cursor-pointer rounded-full bg-brand px-5 font-sans text-[0.8125rem] font-semibold text-on-brand transition-colors hover:bg-brand-hover"
        >
          Aceitar cookies
        </button>
      </div>
    </div>
  );
}

/** Botão para a página de política: reabre o banner. */
export function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
      className="cursor-pointer font-semibold text-brand underline underline-offset-2"
    >
      Alterar minhas preferências de cookies
    </button>
  );
}
