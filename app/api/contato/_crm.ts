export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEFAULT_CRM_WEBHOOK_URL =
  "https://hook.us2.make.com/gyi5jocki1if2cspsul8lugn243o8k2b";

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

export async function sendToCrmWebhook(
  payload: CrmWebhookPayload,
): Promise<void> {
  const webhookUrl =
    process.env.CRM_WEBHOOK_URL?.trim() || DEFAULT_CRM_WEBHOOK_URL;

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
        updated_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error("CRM webhook falhou com status:", response.status);
    }
  } catch (e) {
    console.error("CRM webhook falhou", e);
  }
}
