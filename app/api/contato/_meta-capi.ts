import { createHash } from "node:crypto";
import { META_PIXEL_ID } from "@/components/analytics/meta-pixel";

/**
 * Envia o evento Lead pela API de Conversões do Meta (servidor), com o MESMO
 * event_id do Pixel no navegador. O Meta junta os dois e conta um lead só,
 * mas passa a receber o lead mesmo quando o Pixel é bloqueado no navegador.
 *
 * Variáveis de ambiente (Vercel, só Production):
 * - META_CAPI_ACCESS_TOKEN: token gerado no Gerenciador de Eventos (obrigatório)
 * - META_CAPI_TEST_EVENT_CODE: código de teste, só enquanto valida (opcional)
 * - META_GRAPH_API_VERSION: versão da Graph API (opcional, padrão abaixo)
 */

const DEFAULT_API_VERSION = "v23.0";

export interface MetaLeadInput {
  eventId: string;
  nome: string;
  email: string;
  whatsapp: string;
  faturamento: string;
  segmento: string;
  eventSourceUrl?: string;
  clientIp?: string;
  userAgent?: string;
  fbc?: string;
  fbp?: string;
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
}

export async function sendMetaLeadEvent(input: MetaLeadInput): Promise<boolean> {
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!accessToken) return false;
  if (!input.eventId) {
    console.error("[Meta CAPI] Lead sem event_id: não enviado para não duplicar.");
    return false;
  }

  const apiVersion = process.env.META_GRAPH_API_VERSION?.trim() || DEFAULT_API_VERSION;
  const testEventCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();
  const firstName = input.nome.trim().split(/\s+/)[0]?.toLowerCase() ?? "";

  const userData: Record<string, unknown> = {
    em: [sha256(input.email.trim().toLowerCase())],
    ph: [sha256(normalizePhone(input.whatsapp))],
    external_id: [sha256(input.email.trim().toLowerCase())],
  };
  if (firstName) userData.fn = [sha256(firstName)];
  if (input.clientIp) userData.client_ip_address = input.clientIp;
  if (input.userAgent) userData.client_user_agent = input.userAgent;
  if (input.fbc) userData.fbc = input.fbc;
  if (input.fbp) userData.fbp = input.fbp;

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        event_source_url: input.eventSourceUrl || undefined,
        user_data: userData,
        custom_data: {
          content_name: "Formulário Contato Site",
          faturamento: input.faturamento,
          segmento: input.segmento,
        },
      },
    ],
    ...(testEventCode ? { test_event_code: testEventCode } : {}),
  };

  try {
    const response = await fetch(
      `https://graph.facebook.com/${apiVersion}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) {
      console.error("[Meta CAPI] Falhou com status:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("[Meta CAPI] Falhou", e);
    return false;
  }
}
