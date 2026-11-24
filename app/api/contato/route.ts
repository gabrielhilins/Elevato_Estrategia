import fs from "node:fs";
import path from "node:path";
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

function buildWhatsAppUrl(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  const fullNumber =
    digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
  return `https://wa.me/${fullNumber}`;
}

function parseInstagramHandle(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .split(/[/?#\s]/)[0];
  return cleaned || "";
}

function getLogoAttachment() {
  try {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "img",
      "marca",
      "setinha branca.png",
    );
    if (!fs.existsSync(logoPath)) return undefined;
    return [
      {
        filename: "setinha-branca.png",
        content: fs.readFileSync(logoPath),
        cid: "elevato-setinha",
      },
    ];
  } catch {
    return undefined;
  }
}

function buildEmailText(data: ContatoPayload, segmentoFinal: string): string {
  const waUrl = buildWhatsAppUrl(data.whatsapp);
  const igHandle = parseInstagramHandle(data.instagram);
  const igUrl = igHandle ? `https://www.instagram.com/${igHandle}/` : "";

  const escopoLinhas = data.servicoInteresse
    ? [`Solução escolhida: ${data.servicoInteresse}`]
    : [
        "O que busca com a agência:",
        ...data.objetivos.map((item) => `  - ${item}`),
      ];

  return [
    "NOVO LEAD DO FORMULÁRIO DE CONTATO",
    "===================================",
    "",
    "01. IDENTIFICAÇÃO",
    `Nome: ${data.nome}`,
    `WhatsApp: ${data.whatsapp}${waUrl ? ` (${waUrl})` : ""}`,
    `E-mail: ${data.email}`,
    `Instagram: ${igHandle ? `@${igHandle} (${igUrl})` : data.instagram}`,
    `Segmento: ${segmentoFinal}`,
    "",
    "02. ESCOPO & MOMENTO DA MARCA",
    ...escopoLinhas,
    `Faturamento Médio Mensal: ${data.faturamento}`,
    `Cargo: ${data.cargo}`,
  ].join("\n");
}

function buildEmailHtml(
  data: ContatoPayload,
  segmentoFinal: string,
  logoSrc: string,
): string {
  const waUrl = buildWhatsAppUrl(data.whatsapp);
  const igHandle = parseInstagramHandle(data.instagram);
  const igUrl = igHandle ? `https://www.instagram.com/${igHandle}/` : "";
  const mailtoUrl = `mailto:${encodeURIComponent(data.email)}`;

  const objetivosHtml = data.objetivos
    .map(
      (item) =>
        `<li style="margin:0 0 6px;padding:8px 12px;background-color:#FFFFFF;border-left:3px solid #6C2BFF;border-radius:4px;color:#141418;font-size:14px;line-height:1.45;">${escapeHtml(
          item,
        )}</li>`,
    )
    .join("");

  const escopoHtml = data.servicoInteresse
    ? `<div style="margin-bottom:18px;">
        <p style="margin:0 0 6px;color:#5A5866;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Solução escolhida</p>
        <div style="display:inline-block;padding:8px 14px;background-color:#EDE7FF;border-radius:6px;color:#4B19CC;font-size:14px;font-weight:700;">
          ${escapeHtml(data.servicoInteresse)}
        </div>
      </div>`
    : `<div style="margin-bottom:18px;">
        <p style="margin:0 0 8px;color:#5A5866;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">O que busca com a agência</p>
        <ul style="list-style:none;padding:0;margin:0;">
          ${objetivosHtml}
        </ul>
      </div>`;

  const whatsappCell = waUrl
    ? `<a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="color:#6C2BFF;font-weight:700;text-decoration:underline;">${escapeHtml(data.whatsapp)}</a> <span style="color:#74747E;font-size:12px;">(clique para falar no WhatsApp)</span>`
    : `<span style="color:#141418;font-weight:600;">${escapeHtml(data.whatsapp)}</span>`;

  const instagramCell = igUrl
    ? `<a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer" style="color:#6C2BFF;font-weight:700;text-decoration:underline;">@${escapeHtml(igHandle)}</a> <span style="color:#74747E;font-size:12px;">(clique para ver perfil no Instagram)</span>`
    : `<span style="color:#141418;">${escapeHtml(data.instagram)}</span>`;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Novo Lead do Formulário de Contato</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F5F3FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141418;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;background-color:#F5F3FA;border-collapse:collapse;">
      <tr>
        <td style="background:linear-gradient(135deg,#6C2BFF 0%,#8A3FFC 100%);background-color:#6C2BFF;padding:24px 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;border-collapse:collapse;">
            <tr>
              <td style="vertical-align:middle;width:44px;padding-right:14px;">
                <img src="${escapeHtml(logoSrc)}" alt="Elevato" width="36" height="33" style="display:block;border:0;outline:none;text-decoration:none;" />
              </td>
              <td style="vertical-align:middle;">
                <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#EDE7FF;">
                  Novo Lead do Formulário de Contato
                </p>
                <h1 style="margin:4px 0 0;font-size:22px;font-weight:700;line-height:1.25;color:#FFFFFF;">
                  ${escapeHtml(data.nome)}
                </h1>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:28px;">
          <div style="max-width:640px;margin:0 auto;">
            <h2 style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6C2BFF;">
              01. Identificação &amp; Contato Rápido
            </h2>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:28px;">
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;width:36%;vertical-align:top;">Nome</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#141418;font-size:14px;font-weight:700;">${escapeHtml(data.nome)}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">WhatsApp</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${whatsappCell}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">E-mail</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">
                  <a href="${escapeHtml(mailtoUrl)}" style="color:#6C2BFF;font-weight:700;text-decoration:underline;">${escapeHtml(data.email)}</a> <span style="color:#74747E;font-size:12px;">(clique para enviar e-mail)</span>
                </td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">Instagram</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${instagramCell}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">Segmento</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#141418;font-size:14px;font-weight:600;">${escapeHtml(segmentoFinal)}</td>
              </tr>
            </table>

            <h2 style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6C2BFF;">
              02. Escopo &amp; Momento da Marca
            </h2>

            ${escopoHtml}

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;width:36%;vertical-align:top;">Faturamento Mensal</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#141418;font-size:14px;font-weight:700;">${escapeHtml(data.faturamento)}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">Cargo</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#141418;font-size:14px;font-weight:600;">${escapeHtml(data.cargo)}</td>
              </tr>
            </table>
          </div>
        </td>
      </tr>
    </table>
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
        ? `[Novo Lead do Formulário de Contato] ${nome} — ${servicoInteresse}`
        : `[Novo Lead do Formulário de Contato] ${nome} — ${segmentoFinal}`,
    );
    const replyTo = sanitizeHeaderValue(`${nome} <${email}>`);
    const attachments = getLogoAttachment();
    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.elevatoagencia.com.br"
    ).replace(/\/+$/, "");
    const logoSrc = attachments
      ? "cid:elevato-setinha"
      : `${siteUrl}/img/marca/setinha%20branca.png`;

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo,
      subject,
      text: buildEmailText(payload, segmentoFinal),
      html: buildEmailHtml(payload, segmentoFinal, logoSrc),
      attachments,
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
