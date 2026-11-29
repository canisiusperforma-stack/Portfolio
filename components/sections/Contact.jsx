"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowButton } from "@/components/ui/GlowButton";
import { Reveal } from "@/components/animations/Reveal";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Votre nom est requis.";
    if (!values.email.trim()) next.email = "Votre e-mail est requis.";
    else if (!EMAIL_REGEX.test(values.email)) next.email = "Adresse e-mail invalide.";
    if (!values.subject.trim()) next.subject = "Un sujet est requis.";
    if (!values.message.trim()) next.message = "Votre message est requis.";
    else if (values.message.trim().length < 10) next.message = "Message trop court (10 caractères minimum).";
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
        setFeedback(data.message || "Message envoyé avec succès. Merci !");
        setValues(INITIAL);
        return;
      }

      // SMTP pas encore configuré : repli sur le client mail de l'utilisateur.
      if (data.code === "SMTP_NOT_CONFIGURED" && profile.links.email) {
        const subject = encodeURIComponent(values.subject);
        const body = encodeURIComponent(
          `${values.message}\n\n— ${values.name}\n${values.email}`,
        );
        const mailto = `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
        setStatus("success");
        setFeedback("SMTP non configuré : votre client mail va s'ouvrir pour finaliser l'envoi.");
        // Ouvrir le client mail APRÈS le re-render React : évite un conflit DOM
        // (NotFoundError "removeChild") entre la navigation et la mise à jour du formulaire.
        setTimeout(() => {
          window.location.assign(mailto);
        }, 0);
        return;
      }

      setStatus("error");
      setFeedback(data.message || "L'envoi a échoué. Réessayez ou contactez-moi par e-mail.");
    } catch {
      setStatus("error");
      setFeedback("L'envoi a échoué. Réessayez ou contactez-moi par e-mail.");
    }
  };

  const socials = [
    { label: "LinkedIn", href: profile.links.linkedin, icon: ArrowUpRight },
    { label: "GitHub", href: profile.links.github, icon: ArrowUpRight },
  ].filter((item) => item.href);

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-muted/50 outline-none transition-colors focus:border-cyan-glow/50 ${
      errors[field] ? "border-rose-400/60" : "border-white/10"
    }`;

  return (
    <SectionShell id="contact" grid>
      <SectionHeading
        eyebrow="Contact"
        title="Construisons quelque chose d'intelligent."
        description="Un projet, une opportunité ou une idée intéressante ? Connectons-nous et construisons quelque chose d'utile."
        align="center"
        className="mx-auto"
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        {/* Coordonnées */}
        <Reveal direction="left">
          <div className="glass-strong h-full rounded-[var(--radius-card)] p-6 md:p-8">
            <p className="eyebrow">Coordonnées</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-ink">Parlons de votre projet</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Je suis à Antananarivo, Madagascar, et ouvert aux collaborations autour du Machine
              Learning, du MLOps et des systèmes intelligents.
            </p>

            <div className="mt-8 space-y-4">
              {profile.links.email && (
                <a
                  href={`mailto:${profile.links.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                  {profile.links.email}
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                  {profile.phone}
                </a>
              )}
              <div className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                <span>
                  {profile.location}
                  {profile.address && <span className="block text-xs text-muted/70">{profile.address}</span>}
                </span>
              </div>
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-ink transition-colors hover:border-cyan-glow/40"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-cyan-glow" aria-hidden="true" />
                      {social.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  </a>
                );
              })}
              {socials.length === 0 && (
                <p className="text-xs text-muted/60">
                  Coordonnées à renseigner dans <code className="font-mono text-cyan-glow/80">data/profile.js</code>.
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {/* Formulaire */}
        <Reveal direction="right" delay={0.08}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass rounded-[var(--radius-card)] p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs text-muted">Nom</label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={update("name")}
                  placeholder="Votre nom"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "error-name" : undefined}
                  className={fieldClass("name")}
                />
                {errors.name && <p id="error-name" className="mt-1.5 text-xs text-rose-300">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs text-muted">Adresse e-mail</label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={update("email")}
                  placeholder="vous@exemple.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                  className={fieldClass("email")}
                />
                {errors.email && <p id="error-email" className="mt-1.5 text-xs text-rose-300">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-xs text-muted">Sujet</label>
              <input
                id="contact-subject"
                type="text"
                value={values.subject}
                onChange={update("subject")}
                placeholder="Objet de votre message"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "error-subject" : undefined}
                className={fieldClass("subject")}
              />
              {errors.subject && <p id="error-subject" className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-xs text-muted">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                value={values.message}
                onChange={update("message")}
                placeholder="Décrivez votre projet, votre opportunité ou votre idée…"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "error-message" : undefined}
                className={`${fieldClass("message")} resize-none`}
              />
              {errors.message && <p id="error-message" className="mt-1.5 text-xs text-rose-300">{errors.message}</p>}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <GlowButton
                type="submit"
                icon={<Send className="h-4 w-4" aria-hidden="true" />}
                disabled={status === "sending"}
              >
                {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
              </GlowButton>
              {feedback && (
                <p
                  role="status"
                  className={`flex items-center gap-2 text-xs ${
                    status === "success" ? "text-emerald-300" : "text-amber-300"
                  }`}
                >
                  {status === "success" && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}

export default Contact;
