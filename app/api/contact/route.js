import { NextResponse } from "next/server";
import { isSmtpConfigured, sendContactEmail } from "@/lib/mail";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS = 5;

/** Limitation simple en mémoire (best-effort, suffisant pour un portfolio). */
const attempts = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);

  if (!entry || now - entry.start > WINDOW_MS) {
    attempts.set(ip, { start: now, count: 1 });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function validate(body) {
  const errors = {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 90) errors.name = "Nom invalide.";
  if (!EMAIL_REGEX.test(email) || email.length > 150) errors.email = "E-mail invalide.";
  if (!subject || subject.length > 150) errors.subject = "Sujet invalide.";
  if (message.length < 10 || message.length > 5000) errors.message = "Message invalide.";

  return {
    errors,
    value: errors.name || errors.email || errors.subject || errors.message
      ? null
      : { name, email, subject, message },
  };
}

export async function GET() {
  return NextResponse.json({ smtpConfigured: isSmtpConfigured() });
}

export async function POST(request) {
  if (!isSmtpConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        code: "SMTP_NOT_CONFIGURED",
        message: "Le serveur SMTP n'est pas encore configuré.",
      },
      { status: 503 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Requête invalide." }, { status: 400 });
  }

  const { errors, value } = validate(body);
  if (!value) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Trop de tentatives. Réessayez plus tard." },
      { status: 429 },
    );
  }

  try {
    await sendContactEmail(value);
    return NextResponse.json({ ok: true, message: "Message envoyé avec succès." });
  } catch (error) {
    console.error("[contact] Échec de l'envoi SMTP :", error?.message || error);
    return NextResponse.json(
      { ok: false, message: "L'envoi a échoué. Réessayez ou contactez-moi directement." },
      { status: 500 },
    );
  }
}
