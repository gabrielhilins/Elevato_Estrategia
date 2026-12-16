/**
 * Consentimento de cookies (LGPD).
 * Meta Pixel, Google Tag Manager e a leitura dos cookies _fbp/_fbc só
 * acontecem depois que o visitante aceita no banner.
 */

export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "elevato_cookie_consent";
const CONSENT_VERSION = 1;
export const CONSENT_EVENT = "elevato:consent-change";
export const OPEN_PREFERENCES_EVENT = "elevato:open-cookie-preferences";

interface StoredConsent {
  choice: ConsentChoice;
  version: number;
  decided_at: string;
}

export function getConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed.choice === "granted" || parsed.choice === "denied"
      ? parsed.choice
      : null;
  } catch {
    return null;
  }
}

export function hasMarketingConsent(): boolean {
  return getConsent() === "granted";
}

export function setConsent(choice: ConsentChoice): void {
  try {
    const record: StoredConsent = {
      choice,
      version: CONSENT_VERSION,
      decided_at: new Date().toISOString(),
    };
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Sem armazenamento: a escolha vale só para esta visita.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }));
}

/** Reabre o banner para o visitante mudar a escolha (link na política). */
export function openCookiePreferences(): void {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}

/** Inscreve em mudanças de consentimento (mesma aba ou outras abas). */
export function subscribeConsent(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}
