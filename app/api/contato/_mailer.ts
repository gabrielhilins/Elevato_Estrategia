import fs from "node:fs";
import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPPool from "nodemailer/lib/smtp-pool";
import { EMAIL_REGEX } from "./_crm";

export interface LeadEmailData {
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  faturamento: string;
  segmento: string;
  segmentoOutro?: string;
  servicoInteresse?: string;
}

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

function formatTextValue(value: string): string {
  return value.trim() || "Não informado";
}

function formatHtmlValue(value: string, bold = false): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return `<span style="color:#8C8A98;font-style:italic;">Não informado</span>`;
  }
  const weight = bold ? "700" : "600";
  return `<span style="color:#141418;font-weight:${weight};">${escapeHtml(trimmed)}</span>`;
}

function buildEmailText(
  data: LeadEmailData,
  segmentoFinal: string,
  isPartial: boolean,
): string {
  const waUrl = buildWhatsAppUrl(data.whatsapp);
  const title = isPartial
    ? "LEAD PARCIAL — FORMULÁRIO NÃO FINALIZADO"
    : "NOVO LEAD DO FORMULÁRIO DE CONTATO";

  return [
    title,
    "===================================",
    ...(isPartial
      ? [
          "Aviso: O visitante preencheu os dados abaixo e saiu ou ficou inativo antes de clicar em enviar.",
          "",
        ]
      : []),
    "01. IDENTIFICAÇÃO",
    `Nome: ${formatTextValue(data.nome)}`,
    `WhatsApp: ${formatTextValue(data.whatsapp)}${waUrl ? ` (${waUrl})` : ""}`,
    `E-mail: ${formatTextValue(data.email)}`,
    `Empresa: ${formatTextValue(data.empresa)}`,
    "",
    "02. QUALIFICAÇÃO",
    ...(data.servicoInteresse
      ? [`Solução escolhida: ${data.servicoInteresse}`]
      : []),
    `Média de faturamento mensal: ${formatTextValue(data.faturamento)}`,
    `Segmento de atuação: ${formatTextValue(segmentoFinal)}`,
  ].join("\n");
}

function buildEmailHtml(
  data: LeadEmailData,
  segmentoFinal: string,
  logoSrc: string,
  isPartial: boolean,
): string {
  const waUrl = buildWhatsAppUrl(data.whatsapp);
  const hasValidEmail = EMAIL_REGEX.test(data.email);
  const mailtoUrl = hasValidEmail
    ? `mailto:${encodeURIComponent(data.email)}`
    : "";

  const escopoHtml = data.servicoInteresse
    ? `<div style="margin-bottom:18px;">
        <p style="margin:0 0 6px;color:#5A5866;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Solução escolhida</p>
        <div style="display:inline-block;padding:8px 14px;background-color:#EDE7FF;border-radius:6px;color:#4B19CC;font-size:14px;font-weight:700;">
          ${escapeHtml(data.servicoInteresse)}
        </div>
      </div>`
    : "";

  const whatsappCell = waUrl
    ? `<a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" style="color:#6C2BFF;font-weight:700;text-decoration:underline;">${escapeHtml(data.whatsapp)}</a> <span style="color:#74747E;font-size:12px;">(clique para falar no WhatsApp)</span>`
    : formatHtmlValue(data.whatsapp);

  const emailCell = hasValidEmail
    ? `<a href="${escapeHtml(mailtoUrl)}" style="color:#6C2BFF;font-weight:700;text-decoration:underline;">${escapeHtml(data.email)}</a> <span style="color:#74747E;font-size:12px;">(clique para enviar e-mail)</span>`
    : formatHtmlValue(data.email);

  const headerLabel = isPartial
    ? "Lead Parcial (Não finalizado)"
    : "Novo Lead do Formulário de Contato";
  const headerName = data.nome.trim() || data.empresa.trim() || "Visitante sem nome";
  const headerGradient = isPartial
    ? "linear-gradient(135deg,#332259 0%,#6C2BFF 100%)"
    : "linear-gradient(135deg,#4B19CC 0%,#6C2BFF 100%)";

  const partialBannerHtml = isPartial
    ? `<div style="margin-bottom:22px;padding:12px 16px;background-color:#FFF7E6;border-left:4px solid #D97706;border-radius:6px;color:#78350F;font-size:13px;line-height:1.45;">
        <strong>Formulário recuperado automaticamente:</strong> o visitante preencheu os dados abaixo até este ponto, mas saiu ou ficou inativo antes de concluir o envio.
      </div>`
    : "";

  return `
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(headerLabel)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F5F3FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141418;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;background-color:#F5F3FA;border-collapse:collapse;">
      <tr>
        <td style="padding:28px 28px 24px;background:${headerGradient};">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;border-collapse:collapse;">
            <tr>
              <td style="vertical-align:middle;width:44px;padding-right:14px;">
                <img src="${escapeHtml(logoSrc)}" alt="Elevato" width="36" height="33" style="display:block;border:0;outline:none;text-decoration:none;" />
              </td>
              <td style="vertical-align:middle;">
                <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#EDE7FF;">
                  ${escapeHtml(headerLabel)}
                </p>
                <h1 style="margin:4px 0 0;font-size:22px;font-weight:700;line-height:1.25;color:#FFFFFF;">
                  ${escapeHtml(headerName)}
                </h1>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td style="padding:28px;">
          <div style="max-width:640px;margin:0 auto;">
            ${partialBannerHtml}

            <h2 style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6C2BFF;">
              01. Identificação &amp; Contato Rápido
            </h2>

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin-bottom:28px;">
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;width:36%;vertical-align:top;">Nome</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${formatHtmlValue(data.nome, true)}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">WhatsApp</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${whatsappCell}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">E-mail</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${emailCell}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">Empresa</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${formatHtmlValue(data.empresa)}</td>
              </tr>
            </table>

            <h2 style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6C2BFF;">
              02. Qualificação
            </h2>

            ${escopoHtml}

            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;width:36%;vertical-align:top;">Faturamento Mensal</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${formatHtmlValue(data.faturamento, true)}</td>
              </tr>
              <tr>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;color:#5A5866;font-size:13px;vertical-align:top;">Segmento de Atuação</td>
                <td style="padding:11px 0;border-bottom:1px solid #E3DEF0;font-size:14px;">${formatHtmlValue(segmentoFinal)}</td>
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

export async function sendLeadEmail(
  data: LeadEmailData,
  options: { isPartial: boolean },
): Promise<{ sent: boolean; missingTransporter: boolean }> {
  const transporter = getMailTransporter();
  if (!transporter) {
    return { sent: false, missingTransporter: true };
  }

  const segmentoFinal =
    data.segmento === "Outro" && data.segmentoOutro
      ? `Outro (${data.segmentoOutro})`
      : data.segmento;

  const fromEmail = sanitizeHeaderValue(
    process.env.CONTACT_FROM_EMAIL ||
      "GGABS TECH & DESIGN <gabriel@ggabstechdesign.com.br>",
  );
  const toEmail = sanitizeHeaderValue(
    process.env.CONTACT_TO_EMAIL || "ivan_i.b.m@hotmail.com",
  );

  const leadLabel =
    data.nome.trim() ||
    data.empresa.trim() ||
    data.whatsapp.trim() ||
    data.email.trim() ||
    "Visitante";

  const contextLabel = data.servicoInteresse || segmentoFinal || "Rascunho";
  const subjectPrefix = options.isPartial
    ? "[Lead Parcial - Formulário de Contato]"
    : "[Novo Lead do Formulário de Contato]";
  const subject = sanitizeHeaderValue(
    `${subjectPrefix} ${leadLabel} — ${contextLabel}`,
  );

  const replyTo = EMAIL_REGEX.test(data.email)
    ? sanitizeHeaderValue(
        data.nome.trim() ? `${data.nome} <${data.email}>` : data.email,
      )
    : undefined;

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
    ...(replyTo ? { replyTo } : {}),
    subject,
    text: buildEmailText(data, segmentoFinal, options.isPartial),
    html: buildEmailHtml(data, segmentoFinal, logoSrc, options.isPartial),
    attachments,
  });

  return { sent: true, missingTransporter: false };
}
