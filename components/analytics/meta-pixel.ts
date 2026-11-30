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

  // Reinicia o pixel com os dados do usuário para correspondência avançada
  window.fbq?.("init", META_PIXEL_ID, {
    em: email.trim().toLowerCase(),
    ph: whatsapp.replace(/\D/g, "").replace(/^(?!55)/, "55"),
    fn: nome.trim().split(" ")[0].toLowerCase(),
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
