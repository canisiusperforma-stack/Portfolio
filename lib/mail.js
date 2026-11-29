import nodemailer from "nodemailer";
import { profile } from "@/data/profile";

/**
 * Transport SMTP — module réservé au serveur (utilisé par /api/contact).
 * La configuration est lue depuis les variables d'environnement.
 */

let cachedTransport = null;
let cachedKey = null;

function smtpConfig() {
  return {
    host: (process.env.SMTP_HOST || "").trim(),
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false").toLowerCase() === "true",
    user: (process.env.SMTP_USER || "").trim(),
    pass: process.env.SMTP_PASS || "",
    from: (process.env.CONTACT_FROM || "").trim(),
    to: (process.env.CONTACT_TO || "").trim() || profile.links.email,
    timeout: Number(process.env.SMTP_TIMEOUT || 10000),
  };
}

export function isSmtpConfigured() {
  const config = smtpConfig();
  return Boolean(config.host && config.user && config.pass && config.to);
}

function getTransport(config) {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransport && cachedKey === key) return cachedTransport;

  cachedTransport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: config.timeout,
    greetingTimeout: config.timeout,
    socketTimeout: config.timeout,
  });
  cachedKey = key;
  return cachedTransport;
}

/** Extrait l'adresse email d'un en-tête du type "Nom <email>". */
function senderAddress(value) {
  const raw = String(value || "").trim();
  const match = raw.match(/<([^>]+)>/);
  return (match ? match[1] : raw).trim();
}

/** Nettoie une valeur destinée à un en-tête d'email. */
function safeHeader(value) {
  return String(value).replace(/[\r\n"<>]/g, " ").trim().slice(0, 90);
}

/** Échappe le HTML pour le corps du message. */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendContactEmail({ name, email, subject, message }) {
  const config = smtpConfig();
  if (!isSmtpConfigured()) {
    throw new Error("SMTP non configuré");
  }

  const fromAddress = senderAddress(config.from || config.user);
  const transport = getTransport(config);

  const text = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Sujet : ${subject}`,
    "",
    message,
    "",
    `— Message envoyé depuis le portfolio de ${profile.name}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6">
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
      <p><strong>Sujet :</strong> ${escapeHtml(subject)}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0" />
      <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0" />
      <p style="font-size:12px;color:#6b7280">
        Message envoyé depuis le portfolio de ${escapeHtml(profile.name)}.
      </p>
    </div>
  `;

  await transport.sendMail({
    from: `"${safeHeader(name)} via Portfolio" <${fromAddress}>`,
    to: config.to,
    replyTo: `"${safeHeader(name)}" <${email}>`,
    subject: `[Portfolio] ${safeHeader(subject)}`,
    text,
    html,
  });
}
