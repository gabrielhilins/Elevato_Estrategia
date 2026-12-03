import { NextResponse } from "next/server";
import {
  EMAIL_REGEX,
  sanitizeDraftId,
  sendToCrmWebhook,
} from "./_crm";
import { sendLeadEmail } from "./_mailer";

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
    };

    const mailResult = await sendLeadEmail(payload, { isPartial: false });

    if (mailResult.missingTransporter) {
      if (process.env.NODE_ENV === "production") {
        console.error(
          "[/api/contato] Variáveis SMTP não configuradas em produção.",
        );
        return NextResponse.json(
          {
            error:
              "O serviço de envio de e-mail está temporariamente indisponível. Tente novamente em instantes.",
          },
          { status: 503 },
        );
      }

      // Fallback funcional em desenvolvimento quando o .env.local ainda não possui credenciais SMTP
      await new Promise((resolve) => setTimeout(resolve, 600));
      await sendToCrmWebhook(crmPayload);
      console.info("[/api/contato] (DEV fallback sem SMTP) Lead recebido:", {
        ...payload,
        submittedAt: new Date().toISOString(),
      });

      return NextResponse.json({
        ok: true,
        message: "Sua solicitação foi enviada com sucesso!",
      });
    }

    await sendToCrmWebhook(crmPayload);

    return NextResponse.json({
      ok: true,
      message: "Sua solicitação foi enviada com sucesso!",
    });
  } catch (error) {
    console.error("[/api/contato] Falha ao enviar e-mail:", error);
    return NextResponse.json(
      {
        error:
          "Não foi possível enviar sua solicitação no momento. Verifique sua conexão e tente novamente.",
      },
      { status: 502 },
    );
  }
}
