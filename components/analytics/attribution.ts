/**
 * Guarda de onde o visitante veio (UTMs, IDs de clique do Meta e do Google,
 * página de entrada e referência) para que o lead chegue ao CRM sabendo
 * qual campanha o trouxe.
 *
 * - Primeiro toque: gravado uma vez e mantido por 90 dias.
 * - Último toque: atualizado sempre que a URL traz UTM ou ID de clique.
 *
 * LGPD: os cookies _fbp/_fbc do Meta só são lidos se o visitante aceitou
 * os cookies no banner. Sem aceite, o lead segue só com UTMs e página.
 */

import { hasMarketingConsent } from "./consent";

const FIRST_TOUCH_KEY = "elevato_first_touch";
const LAST_TOUCH_KEY = "elevato_last_touch";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
] as const;

type TrackedParam = (typeof TRACKED_PARAMS)[number];

export type TouchData = Partial<Record<TrackedParam, string>> & {
  landing_page?: string;
  referrer?: string;
  captured_at?: string;
};

export interface LeadAttribution {
  primeiro_toque: TouchData | null;
  ultimo_toque: TouchData | null;
  fbp?: string;
  fbc?: string;
  pagina_envio?: string;
  consentimento_cookies: boolean;
}

function readTouch(key: string): TouchData | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TouchData;
    if (
      parsed.captured_at &&
      Date.now() - new Date(parsed.captured_at).getTime() > MAX_AGE_MS
    ) {
      window.localStorage.removeItem(key);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeTouch(key: string, data: TouchData) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Navegação privada ou armazenamento cheio: segue sem atribuição.
  }
}

function readCookie(name: string): string | undefined {
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[.$?*|{}()[\]\\/+^]/g, "\\$&")}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** Chamado a cada navegação: grava os parâmetros da URL atual, se houver. */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const touch: TouchData = {};

  for (const key of TRACKED_PARAMS) {
    const value = params.get(key)?.trim();
    if (value) touch[key] = value.slice(0, 300);
  }

  const hasCampaignData = Object.keys(touch).length > 0;
  const firstTouch = readTouch(FIRST_TOUCH_KEY);

  if (!hasCampaignData && firstTouch) return;

  const enriched: TouchData = {
    ...touch,
    landing_page: window.location.pathname,
    referrer: document.referrer ? document.referrer.slice(0, 300) : undefined,
    captured_at: new Date().toISOString(),
  };

  if (!firstTouch) writeTouch(FIRST_TOUCH_KEY, enriched);
  if (hasCampaignData || !readTouch(LAST_TOUCH_KEY)) {
    writeTouch(LAST_TOUCH_KEY, enriched);
  }
}

/** Monta a atribuição que vai junto com o envio do formulário. */
export function getLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") {
    return { primeiro_toque: null, ultimo_toque: null, consentimento_cookies: false };
  }

  const lastTouch = readTouch(LAST_TOUCH_KEY);
  const consent = hasMarketingConsent();

  let fbp: string | undefined;
  let fbc: string | undefined;
  if (consent) {
    fbp = readCookie("_fbp");
    fbc = readCookie("_fbc");
    // Se o cookie _fbc ainda não existe mas temos o fbclid, monta no formato do Meta.
    if (!fbc && lastTouch?.fbclid) {
      fbc = `fb.1.${Date.now()}.${lastTouch.fbclid}`;
    }
  }

  return {
    primeiro_toque: readTouch(FIRST_TOUCH_KEY),
    ultimo_toque: lastTouch,
    fbp,
    fbc,
    pagina_envio: window.location.href.split("#")[0].slice(0, 500),
    consentimento_cookies: consent,
  };
}
