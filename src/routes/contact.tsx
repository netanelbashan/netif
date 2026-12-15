import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { m } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { z } from "zod";
import { MessageCircle, Phone, Mail, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SITE, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";
import { Parallax } from "@/components/site/Parallax";
import { SplitHeading } from "@/components/site/SplitHeading";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "בואו נדבר – בשן דיגיטל" },
      {
        name: "description",
        content: "השאירו פרטים או שלחו הודעת וואטסאפ ונחזור אליכם לשיחת ייעוץ ללא עלות.",
      },
      { property: "og:title", content: "בואו נדבר – בשן דיגיטל" },
      {
        property: "og:description",
        content: "השאירו פרטים או שלחו הודעת וואטסאפ ונחזור אליכם לשיחת ייעוץ ללא עלות.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const makeSchema = (t: (he: string, en: string) => string) =>
  z.object({
    name: z.string().trim().min(2, t("נא להזין שם", "Please enter your name")).max(100),
    phone: z
      .string()
      .trim()
      .regex(
        /^[0-9+\-\s]{9,20}$/,
        t("נא להזין מספר טלפון תקין", "Please enter a valid phone number"),
      ),
    business_type: z
      .string()
      .trim()
      .min(2, t("נא לציין סוג עסק", "Please enter your business type"))
      .max(100),
    details: z
      .string()
      .trim()
      .min(5, t("ספרו לנו קצת על הפרויקט", "Tell us a bit about the project"))
      .max(2000),
  });

function Contact() {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const schema = makeSchema(t);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) nextErrors[String(issue.path[0])] = issue.message;
      setErrors(nextErrors);
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(),
      );
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const { error } = await supabase.from("contact_submissions").insert(parsed.data);
      if (error) {
        console.error("[Contact form] Submission failed:", error);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("done");
    } catch (error) {
      console.error("[Contact form] Submission failed:", error);
      setStatus("error");
    }
  }

  return (
    <div className="contact-page contact-page-parallax">
      <Parallax speed={0.4} className="hero-blob contact-blob-one" />
      <Parallax speed={-0.3} className="hero-blob contact-blob-two" />
      <Parallax speed={0.6} className="page-hero-ring contact-ring" />
      <div className="contact-layout">
        <Reveal className="contact-copy">
          <div className="page-heading">
            <span className="section-eyebrow">{t("צור קשר", "Contact")}</span>
            <SplitHeading
              immediate
              as="h1"
              text={t("בואו נבנה את האתר שלכם", "Let’s build your website")}
            />
            <p>
              {t(
                "השאירו פרטים ונחזור אליכם לשיחת ייעוץ ללא עלות. מעדיפים לדבר עכשיו? שלחו הודעה בוואטסאפ.",
                "Leave your details and we’ll get back to you for a free consultation. Prefer to talk now? Send us a WhatsApp message.",
              )}
            </p>
          </div>
          <a
            href={whatsappLink(
              t(
                "היי, אשמח לשמוע על בניית אתר לעסק שלי",
                "Hi, I’d love to hear about building a website for my business",
              ),
            )}
            target="_blank"
            rel="noreferrer"
            className="button-whatsapp mt-7"
          >
            <MessageCircle className="h-5 w-5" />{" "}
            {t("שלחו הודעה בוואטסאפ", "Message us on WhatsApp")}
          </a>
          <div className="contact-trust">
            {[
              t("ייעוץ ראשון ללא עלות", "Free first consultation"),
              t("מענה מהיר ואישי", "Fast, personal reply"),
              t("ללא התחייבות", "No commitment"),
            ].map((label, index) => (
              <m.span
                key={label}
                className="contact-trust-item"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              >
                <CheckCircle2 aria-hidden="true" />
                {label}
              </m.span>
            ))}
          </div>
          <div className="contact-details">
            <a href={`tel:${SITE.phoneDisplay.replaceAll("-", "")}`}>
              <Phone className="h-5 w-5" />
              <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <a href={`mailto:${SITE.email}`}>
              <Mail className="h-5 w-5" />
              {SITE.email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="contact-form-panel">
          {status === "done" ? (
            <m.div
              className="contact-success"
              role="status"
              aria-live="polite"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <CheckCircle2 className="h-16 w-16" />
              <h2>{t("תודה! הפרטים התקבלו", "Thank you! We got your details")}</h2>
              <p>{t("נחזור אליכם בהקדם.", "We’ll get back to you soon.")}</p>
              <m.button
                onClick={() => setStatus("idle")}
                whileTap={reduceMotion ? {} : { scale: 0.98 }}
              >
                {t("שליחת פנייה נוספת", "Send another inquiry")}
              </m.button>
            </m.div>
          ) : (
            <m.form
              onSubmit={onSubmit}
              noValidate
              className="contact-form"
              aria-busy={status === "sending"}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Field id="name" label={t("שם מלא", "Full name")} error={errors["name"]}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors["name"])}
                  aria-describedby={errors["name"] ? "name-error" : undefined}
                />
              </Field>
              <Field id="phone" label={t("טלפון", "Phone")} error={errors["phone"]}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  maxLength={20}
                  required
                  aria-invalid={Boolean(errors["phone"])}
                  aria-describedby={errors["phone"] ? "phone-error" : undefined}
                />
              </Field>
              <Field
                id="business_type"
                label={t("סוג העסק", "Business type")}
                error={errors["business_type"]}
                wide
              >
                <input
                  id="business_type"
                  name="business_type"
                  autoComplete="organization-title"
                  placeholder={t(
                    "לדוגמה: קליניקה, מסעדה, חנות בגדים",
                    "e.g. clinic, restaurant, clothing store",
                  )}
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors["business_type"])}
                  aria-describedby={errors["business_type"] ? "business_type-error" : undefined}
                />
              </Field>
              <Field
                id="details"
                label={t("פרטי הפרויקט", "Project details")}
                error={errors["details"]}
                wide
              >
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  placeholder={t(
                    "איזה אתר אתם צריכים? יש לכם אתר קיים?",
                    "What kind of site do you need? Do you have an existing one?",
                  )}
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors["details"])}
                  aria-describedby={errors["details"] ? "details-error" : undefined}
                />
              </Field>
              {status === "error" && (
                <m.p
                  className="contact-error"
                  role="alert"
                  initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {t(
                    "משהו השתבש בשליחת הפרטים. נסו שוב או שלחו לנו וואטסאפ.",
                    "Something went wrong sending your details. Try again or message us on WhatsApp.",
                  )}
                </m.p>
              )}
              <m.button
                disabled={status === "sending"}
                className="button-primary contact-submit disabled:cursor-wait disabled:opacity-70"
                whileHover={reduceMotion ? {} : { y: -2 }}
                whileTap={reduceMotion ? {} : { scale: 0.985 }}
              >
                {status === "sending" && (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                )}
                {status === "sending" ? t("שולחים…", "Sending…") : t("שליחה", "Send")}
              </m.button>
            </m.form>
          )}
        </Reveal>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`contact-field${wide ? " wide" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <span id={`${id}-error`} className="field-error">
          {error}
        </span>
      )}
    </div>
  );
}
