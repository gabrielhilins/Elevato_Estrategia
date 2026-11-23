import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPPool from "nodemailer/lib/smtp-pool";

export interface ContatoPayload {
  nome: string;
  whatsapp: string;
  email: string;
  instagram: string;
  segmento: string;
  segmentoOutro?: string;
  servicoInteresse?: string;
  objetivos: string[];
  faturamento: string;
  cargo: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let cachedTransporter: Transporter<SMTPPool.SentMessageInfo> | null = null;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getSmtpConfig() {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const host =
    process.env.SMTP_HOST?.trim() || (resendApiKey ? "smtp.resend.com" : "");
  const user = process.env.SMTP_USER?.trim() || (resendApiKey ? "resend" : "");
  const pass = process.env.SMTP_PASS?.trim() || resendApiKey || "";
  const port = Number.parseInt(process.env.SMTP_PORT || "465", 10);
  const secure =
    process.env.SMTP_SECURE === "true" ||
    (process.env.SMTP_SECURE !== "false" && port === 465);

  if (!host || !user || !pass || Number.isNaN(port)) {
    return null;
  }

  return { host, port, secure, user, pass };
}

function getMailTransporter() {
  const config = getSmtpConfig();
  if (!config) return null;

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      pool: true,
      maxConnections: 3,
      maxMessages: 50,
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }

  return cachedTransporter;
}

function buildEmailText(data: ContatoPayload, segmentoFinal: string): string {
  const escopoLinhas = data.servicoInteresse
    ? [`Solução escolhida: ${data.servicoInteresse}`]
    : [
        "O que busca com a agência:",
        ...data.objetivos.map((item) => `  - ${item}`),
      ];

  return [
    "ELEVATO ESTRATÉGIA — NOVO LEAD QUALIFICADO",
    "==========================================",
    "",
    "01. IDENTIFICAÇÃO",
    `Nome: ${data.nome}`,
    `WhatsApp: ${data.whatsapp}`,
    `E-mail: ${data.email}`,
    `Instagram da Empresa: ${data.instagram}`,
    `Segmento: ${segmentoFinal}`,
    "",
    "02. ESCOPO & MOMENTO DA MARCA",
    ...escopoLinhas,
    `Faturamento Médio Mensal: ${data.faturamento}`,
    `Cargo: ${data.cargo}`,
  ].join("\n");
}

function buildEmailHtml(data: ContatoPayload, segmentoFinal: string): string {
  const objetivosHtml = data.objetivos
    .map(
      (item) =>
        `<li style="margin-bottom:6px;padding:8px 12px;background:#1d1738;border-radius:8px;color:#f7f7f5;font-size:14px;">${escapeHtml(
          item,
        )}</li>`,
    )
    .join("");

  const escopoHtml = data.servicoInteresse
    ? `<div style="margin-bottom:16px;">
        <p style="margin:0 0 8px;color:#c0afd1;font-size:13px;">Solução escolhida:</p>
        <div style="display:inline-block;padding:8px 14px;background:#2b1b4d;border:1px solid rgba(168,85,255,0.45);border-radius:8px;color:#f7f7f5;font-size:14px;font-weight:600;">
          ${escapeHtml(data.servicoInteresse)}
        </div>
      </div>`
    : `<div style="margin-bottom:16px;">
        <p style="margin:0 0 8px;color:#c0afd1;font-size:13px;">O que busca com a agência:</p>
        <ul style="list-style:none;padding:0;margin:0;">
          ${objetivosHtml}
        </ul>
      </div>`;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>Nova Solicitação de Diagnóstico — Elevato Estratégia</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#08080a;font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f7f7f5;">
    <div style="max-width:620px;margin:0 auto;background:linear-gradient(160deg,#180731 0%,#120e22 100%);border:1px solid rgba(217,199,255,0.18);border-radius:20px;padding:32px;">
      <div style="border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:18px;margin-bottom:24px;">
        <span style="display:inline-block;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#d9c7ff;font-weight:600;">
          ELEVATO ESTRATÉGIA // NOVO LEAD QUALIFICADO
        </span>
        <h1 style="margin:8px 0 0;font-size:24px;font-weight:700;color:#ffffff;">
          ${escapeHtml(data.nome)}
        </h1>
      </div>

      <h2 style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#a855ff;margin:0 0 12px;">
        01. Identificação
      </h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;width:38%;">Nome</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.nome)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;">WhatsApp</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.whatsapp)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;">E-mail</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;">Instagram da Empresa</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;">${escapeHtml(data.instagram)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;">Segmento</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(segmentoFinal)}</td>
        </tr>
      </table>

      <h2 style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#a855ff;margin:0 0 12px;">
        02. Escopo &amp; Momento da Marca
      </h2>
      ${escopoHtml}

      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#c0afd1;font-size:13px;width:38%;">Faturamento Mensal</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.faturamento)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#c0afd1;font-size:13px;">Cargo</td>
          <td style="padding:10px 0;color:#ffffff;font-size:14px;font-weight:600;">${escapeHtml(data.cargo)}</td>
        </tr>
      </table>
    </div>
  </body>
</html>
  `.trim();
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
    const instagram =
      typeof body.instagram === "string" ? body.instagram.trim() : "";
    const segmento =
      typeof body.segmento === "string" ? body.segmento.trim() : "";
    const segmentoOutro =
      typeof body.segmentoOutro === "string" ? body.segmentoOutro.trim() : "";
    const servicoInteresse =
      typeof body.servicoInteresse === "string"
        ? body.servicoInteresse.trim()
        : "";
    const objetivos = Array.isArray(body.objetivos)
      ? body.objetivos
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
    const faturamento =
      typeof body.faturamento === "string" ? body.faturamento.trim() : "";
    const cargo = typeof body.cargo === "string" ? body.cargo.trim() : "";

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

    if (instagram.length < 2 || instagram.length > 150) {
      return NextResponse.json(
        { error: "Por favor, informe o Instagram da sua empresa." },
        { status: 400 },
      );
    }

    if (!segmento) {
      return NextResponse.json(
        { error: "Selecione o segmento de atuação da sua empresa." },
        { status: 400 },
      );
    }

    if (segmento === "Outros" && segmentoOutro.length < 2) {
      return NextResponse.json(
        { error: "Por favor, especifique qual é o segmento da sua empresa." },
        { status: 400 },
      );
    }

    if (!servicoInteresse && objetivos.length === 0) {
      return NextResponse.json(
        {
          error:
            "Selecione pelo menos uma opção sobre o que você busca com a nossa agência.",
        },
        { status: 400 },
      );
    }

    if (!faturamento) {
      return NextResponse.json(
        { error: "Selecione a faixa de faturamento médio mensal." },
        { status: 400 },
      );
    }

    if (!cargo) {
      return NextResponse.json(
        { error: "Selecione a opção que melhor descreve o seu cargo." },
        { status: 400 },
      );
    }

    const segmentoFinal =
      segmento === "Outros" ? `Outros (${segmentoOutro})` : segmento;

    const payload: ContatoPayload = {
      nome,
      whatsapp,
      email,
      instagram,
      segmento,
      segmentoOutro,
      servicoInteresse: servicoInteresse || undefined,
      objetivos:
        objetivos.length > 0
          ? objetivos
          : servicoInteresse
            ? [servicoInteresse]
            : [],
      faturamento,
      cargo,
    };

    const transporter = getMailTransporter();

    if (!transporter) {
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
      console.info("[/api/contato] (DEV fallback sem SMTP) Lead recebido:", {
        ...payload,
        segmentoFinal,
        submittedAt: new Date().toISOString(),
      });

      return NextResponse.json({
        ok: true,
        message: "Sua solicitação foi enviada com sucesso!",
      });
    }

    const fromEmail = sanitizeHeaderValue(
      process.env.CONTACT_FROM_EMAIL ||
        "GGABS TECH & DESIGN <gabriel@ggabstechdesign.com.br>",
    );
    const toEmail = sanitizeHeaderValue(
      process.env.CONTACT_TO_EMAIL || "ivan_i.b.m@hotmail.com",
    );
    const subject = sanitizeHeaderValue(
      servicoInteresse
        ? `[Novo Lead Elevato · ${servicoInteresse}] ${nome} — ${segmentoFinal}`
        : `[Novo Lead Elevato] ${nome} — ${segmentoFinal}`,
    );
    const replyTo = sanitizeHeaderValue(`${nome} <${email}>`);

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo,
      subject,
      text: buildEmailText(payload, segmentoFinal),
      html: buildEmailHtml(payload, segmentoFinal),
    });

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
