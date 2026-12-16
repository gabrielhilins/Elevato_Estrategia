import { hasMarketingConsent } from "./consent";

export const META_PIXEL_ID = "1282092707283545";

export function createMetaEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export interface TrackMetaLeadInput {
  eventId: string;
  nome: string;
  email: string;
  whatsapp: string;
  faturamento: string;
  segmento: string;
}

export function trackMetaLead({
  eventId,
  nome,
  email,
  whatsapp,
  faturamento,
  segmento,
}: TrackMetaLeadInput): void {
  if (typeof window === "undefined") return;
  // LGPD: sem aceite dos cookies, nada vai para o Meta nem para o Google.
  if (!hasMarketingConsent()) return;

  const phoneDigits = whatsapp.replace(/\D/g, "");
  const normalizedPhone =
    phoneDigits.length === 10 || phoneDigits.length === 11
      ? `55${phoneDigits}`
      : phoneDigits;

  // Reinicia o pixel com os dados do usuário para correspondência avançada
  window.fbq?.("init", META_PIXEL_ID, {
    em: email.trim().toLowerCase(),
    ph: normalizedPhone,
    fn: nome.trim().split(" ")[0].toLowerCase(),
  });

  // Google (GTM/GA4): evento recomendado de lead. O contêiner do GTM usa
  // "generate_lead" como acionador da tag de evento do GA4 e da conversão do Google Ads.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    lead_source: "formulario_site",
    event_id: eventId,
    faturamento,
    segmento,
  });

  window.fbq?.(
    "track",
    "Lead",
    {
      content_name: "Formulário Contato Site",
      faturamento,
      segmento,
    },
    { eventID: eventId },
  );
}
