export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export interface CrmWebhookPayload {
  status: "parcial" | "completo";
  draft_id: string;
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  faturamento: string;
  segmento: string;
  segmentoOutro: string;
  servicoInteresse?: string;
  event_id?: string;
  atribuicao?: SanitizedAttribution | null;
}

/** Atribuição já limpa no servidor (ver sanitizeAttribution). */
export interface SanitizedAttribution {
  primeiro_toque: Record<string, string> | null;
  ultimo_toque: Record<string, string> | null;
  fbp: string;
  fbc: string;
  pagina_envio: string;
  /** true só quando o visitante aceitou os cookies no banner. */
  consentimento_cookies: boolean;
}

const TOUCH_KEYS = [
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
  "landing_page",
  "referrer",
  "captured_at",
] as const;

function sanitizeTouch(value: unknown): Record<string, string> | null {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>;
  const touch: Record<string, string> = {};
  for (const key of TOUCH_KEYS) {
    const field = sanitizeField(source[key], 300);
    if (field) touch[key] = field;
  }
  return Object.keys(touch).length > 0 ? touch : null;
}

/** Aceita só os campos conhecidos e com tamanho limitado. */
export function sanitizeAttribution(value: unknown): SanitizedAttribution | null {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>;
  const consent = source.consentimento_cookies === true;
  return {
    primeiro_toque: sanitizeTouch(source.primeiro_toque),
    ultimo_toque: sanitizeTouch(source.ultimo_toque),
    // Sem aceite dos cookies, os identificadores do Meta são descartados aqui também.
    fbp: consent ? sanitizeField(source.fbp, 200) : "",
    fbc: consent ? sanitizeField(source.fbc, 400) : "",
    pagina_envio: sanitizeField(source.pagina_envio, 500),
    consentimento_cookies: consent,
  };
}

export function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function sanitizeDraftId(value: unknown): string {
  if (typeof value !== "string") return "";
  const cleaned = value.trim().slice(0, 80);
  return /^[a-zA-Z0-9_-]+$/.test(cleaned) ? cleaned : "";
}

export function hasValidContactChannel(whatsapp: string, email: string): boolean {
  const digits = whatsapp.replace(/\D/g, "");
  const validPhone = digits.length === 10 || digits.length === 11;
  const validEmail = EMAIL_REGEX.test(email) && email.length <= 180;
  return validPhone || validEmail;
}

/**
 * Envia o lead ao cenário do Make que alimenta o CRM.
 * A URL do webhook fica só na variável de ambiente CRM_WEBHOOK_URL: o repositório
 * é público, então qualquer URL escrita no código fica exposta.
 * Retorna true quando o Make confirmou o recebimento.
 */
export async function sendToCrmWebhook(
  payload: CrmWebhookPayload,
): Promise<boolean> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    console.error("[CRM] CRM_WEBHOOK_URL não configurada: lead não enviado ao CRM.");
    return false;
  }

  const ultimo = payload.atribuicao?.ultimo_toque ?? null;
  const primeiro = payload.atribuicao?.primeiro_toque ?? null;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        origem: "site",
        status: payload.status,
        draft_id: payload.draft_id,
        nome: payload.nome,
        whatsapp: payload.whatsapp,
        email: payload.email,
        empresa: payload.empresa,
        faturamento: payload.faturamento,
        segmento: payload.segmento,
        segmentoOutro: payload.segmentoOutro,
        servicoInteresse: payload.servicoInteresse || "",
        event_id: payload.event_id || "",
        // Campanha que trouxe o lead (último toque) e a primeira origem conhecida.
        utm_source: ultimo?.utm_source || "",
        utm_medium: ultimo?.utm_medium || "",
        utm_campaign: ultimo?.utm_campaign || "",
        utm_content: ultimo?.utm_content || "",
        utm_term: ultimo?.utm_term || "",
        utm_id: ultimo?.utm_id || "",
        fbclid: ultimo?.fbclid || "",
        gclid: ultimo?.gclid || "",
        gbraid: ultimo?.gbraid || "",
        wbraid: ultimo?.wbraid || "",
        fbc: payload.atribuicao?.fbc || "",
        fbp: payload.atribuicao?.fbp || "",
        landing_page: ultimo?.landing_page || "",
        referrer: ultimo?.referrer || "",
        pagina_envio: payload.atribuicao?.pagina_envio || "",
        consentimento_cookies: payload.atribuicao?.consentimento_cookies ? "sim" : "nao",
        primeiro_toque: primeiro,
        updated_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("[CRM] Webhook falhou com status:", response.status);
      return false;
    }
    return true;
  } catch (e) {
    console.error("[CRM] Webhook falhou", e);
    return false;
  }
}
