import { NextResponse } from "next/server";
import {
  hasValidContactChannel,
  sanitizeAttribution,
  sanitizeDraftId,
  sanitizeField,
  sendToCrmWebhook,
} from "../_crm";
import { sendLeadEmail } from "../_mailer";

const MAX_BODY_BYTES = 16384;

interface DraftRequestBody {
  draft_id?: unknown;
  nome?: unknown;
  whatsapp?: unknown;
  email?: unknown;
  empresa?: unknown;
  faturamento?: unknown;
  segmento?: unknown;
  segmentoOutro?: unknown;
  servicoInteresse?: unknown;
  atribuicao?: unknown;
  website?: unknown;
}

export async function POST(request: Request) {
  try {
    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Payload inválido ou excede o limite permitido." },
        { status: 400 },
      );
    }

    let body: DraftRequestBody;
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object") {
        return NextResponse.json(
          { error: "Dados do rascunho inválidos." },
          { status: 400 },
        );
      }
      body = parsed as DraftRequestBody;
    } catch {
      return NextResponse.json(
        { error: "Formato de requisição inválido." },
        { status: 400 },
      );
    }

    // Campo isca anti-bot: responde sucesso e descarta silenciosamente.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const draft_id = sanitizeDraftId(body.draft_id);
    if (!draft_id) {
      return NextResponse.json(
        { error: "Identificador do rascunho inválido." },
        { status: 400 },
      );
    }

    const nome = sanitizeField(body.nome, 150);
    const whatsapp = sanitizeField(body.whatsapp, 30);
    const email = sanitizeField(body.email, 180);
    const empresa = sanitizeField(body.empresa, 150);
    const faturamento = sanitizeField(body.faturamento, 100);
    const segmento = sanitizeField(body.segmento, 100);
    const segmentoOutro = sanitizeField(body.segmentoOutro, 150);
    const servicoInteresse = sanitizeField(body.servicoInteresse, 150);
    const atribuicao = sanitizeAttribution(body.atribuicao);

    // Só encaminha lead parcial se houver ao menos um canal de contato válido
    if (!hasValidContactChannel(whatsapp, email)) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const leadData = {
      nome,
      whatsapp,
      email,
      empresa,
      faturamento,
      segmento,
      segmentoOutro: segmento === "Outro" ? segmentoOutro : "",
      servicoInteresse: servicoInteresse || undefined,
    };

    // Leads parciais vão apenas para e-mail e CRM (nunca disparam Meta CAPI/Pixel/GTM).
    await Promise.allSettled([
      sendLeadEmail(leadData, { isPartial: true }).catch((err) => {
        console.error("[/api/contato/rascunho] Falha ao enviar e-mail:", err);
      }),
      sendToCrmWebhook({
        status: "parcial",
        draft_id,
        ...leadData,
        segmentoOutro: leadData.segmentoOutro,
        atribuicao,
      }),
    ]);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[/api/contato/rascunho] Falha ao processar rascunho:", error);
    return NextResponse.json(
      { error: "Erro ao registrar rascunho." },
      { status: 500 },
    );
  }
}
