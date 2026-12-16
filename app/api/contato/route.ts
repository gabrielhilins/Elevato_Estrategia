import { NextResponse } from "next/server";
import {
  EMAIL_REGEX,
  sanitizeAttribution,
  sanitizeDraftId,
  sendToCrmWebhook,
} from "./_crm";
import { sendLeadEmail } from "./_mailer";
import { sendMetaLeadEvent } from "./_meta-capi";

export interface ContatoPayload {
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  faturamento: string;
  segmento: string;
  segmentoOutro?: string;
  servicoInteresse?: string;
  event_id?: string;
  draft_id?: string;
  atribuicao?: unknown;
  /** Campo isca invisível: se vier preenchido, é robô. */
  website?: string;
}

export async function POST(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Formato de requisição inválido." },
        { status: 400 },
      );
    }

    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { error: "Dados do formulário inválidos." },
        { status: 400 },
      );
    }

    const body = rawBody as Partial<ContatoPayload>;

    // Robôs preenchem o campo invisível "website". Responde sucesso e descarta.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({
        ok: true,
        message: "Sua solicitação foi enviada com sucesso!",
      });
    }

    const nome = typeof body.nome === "string" ? body.nome.trim() : "";
    const whatsapp =
      typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const empresa =
      typeof body.empresa === "string" ? body.empresa.trim() : "";
    const faturamento =
      typeof body.faturamento === "string" ? body.faturamento.trim() : "";
    const segmento =
      typeof body.segmento === "string" ? body.segmento.trim() : "";
    const segmentoOutro =
      typeof body.segmentoOutro === "string" ? body.segmentoOutro.trim() : "";
    const servicoInteresse =
      typeof body.servicoInteresse === "string"
        ? body.servicoInteresse.trim()
        : "";
    const event_id =
      typeof body.event_id === "string" ? body.event_id.trim() : "";
    const draft_id = sanitizeDraftId(body.draft_id);
    const atribuicao = sanitizeAttribution(body.atribuicao);

    const digitsPhone = whatsapp.replace(/\D/g, "");

    if (nome.length < 2 || nome.length > 150) {
      return NextResponse.json(
        { error: "Por favor, informe o seu nome completo." },
        { status: 400 },
      );
    }

    if (digitsPhone.length < 10 || digitsPhone.length > 11) {
      return NextResponse.json(
        { error: "Por favor, informe um número de WhatsApp válido com DDD." },
        { status: 400 },
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      return NextResponse.json(
        { error: "Por favor, informe um endereço de e-mail válido." },
        { status: 400 },
      );
    }

    if (empresa.length < 2 || empresa.length > 150) {
      return NextResponse.json(
        { error: "Por favor, informe o nome da sua empresa." },
        { status: 400 },
      );
    }

    if (!faturamento) {
      return NextResponse.json(
        { error: "Selecione a sua média de faturamento mensal." },
        { status: 400 },
      );
    }

    if (!segmento) {
      return NextResponse.json(
        { error: "Selecione o seu segmento de atuação." },
        { status: 400 },
      );
    }

    if (segmento === "Outro" && segmentoOutro.length < 2) {
      return NextResponse.json(
        { error: "Por favor, especifique qual é o segmento da sua empresa." },
        { status: 400 },
      );
    }

    const payload: ContatoPayload = {
      nome,
      whatsapp,
      email,
      empresa,
      faturamento,
      segmento,
      segmentoOutro,
      servicoInteresse: servicoInteresse || undefined,
      event_id: event_id || undefined,
    };

    const crmPayload = {
      status: "completo" as const,
      draft_id,
      nome,
      whatsapp,
      email,
      empresa,
      faturamento,
      segmento,
      segmentoOutro,
      servicoInteresse: servicoInteresse || undefined,
      event_id,
      atribuicao,
    };

    const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
    const clientIp = forwardedFor.split(",")[0]?.trim() || undefined;
    const userAgent = request.headers.get("user-agent") ?? undefined;

    // LGPD: o evento do Meta pelo servidor só vai se o visitante aceitou os cookies.
    const metaConsent = atribuicao?.consentimento_cookies === true;

    // E-mail, CRM e Meta rodam em paralelo e um não depende do outro.
    // Antes, se o e-mail falhasse, o lead não chegava ao CRM e se perdia.
    const [mailResult, crmResult, metaResult] = await Promise.allSettled([
      sendLeadEmail(payload, { isPartial: false }),
      sendToCrmWebhook(crmPayload),
      !metaConsent ? Promise.resolve(null) : sendMetaLeadEvent({
        eventId: event_id,
        nome,
        email,
        whatsapp,
        faturamento,
        segmento: segmento === "Outro" && segmentoOutro ? segmentoOutro : segmento,
        eventSourceUrl: atribuicao?.pagina_envio || undefined,
        clientIp,
        userAgent,
        fbc: atribuicao?.fbc || undefined,
        fbp: atribuicao?.fbp || undefined,
      }),
    ]);

    const mailSent =
      mailResult.status === "fulfilled" && mailResult.value.sent;
    const crmSent = crmResult.status === "fulfilled" && crmResult.value;

    if (mailResult.status === "rejected") {
      console.error("[/api/contato] Falha ao enviar e-mail:", mailResult.reason);
    } else if (mailResult.value.missingTransporter) {
      console.error("[/api/contato] Variáveis SMTP não configuradas.");
    }
    if (!crmSent) {
      console.error("[/api/contato] Lead não confirmado pelo CRM.", { draft_id, event_id });
    }
    if (metaResult.status === "rejected") {
      console.error("[/api/contato] Falha no evento do Meta:", metaResult.reason);
    }

    // Só mostra erro ao visitante se o lead não chegou a lugar nenhum.
    if (!mailSent && !crmSent) {
      return NextResponse.json(
        {
          error:
            "Não foi possível enviar sua solicitação no momento. Tente novamente em instantes.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Sua solicitação foi enviada com sucesso!",
    });
  } catch (error) {
    console.error("[/api/contato] Falha ao processar o lead:", error);
    return NextResponse.json(
      {
        error:
          "Não foi possível enviar sua solicitação no momento. Verifique sua conexão e tente novamente.",
      },
      { status: 502 },
    );
  }
}
