import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { MessageCircle, Phone, Mail, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SITE, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "צור קשר – שיחת ייעוץ חינם | סטודיו נובה" },
      {
        name: "description",
        content: "השאירו פרטים או שלחו הודעת וואטסאפ ונחזור אליכם לשיחת ייעוץ ללא עלות.",
      },
      { property: "og:title", content: "צור קשר – שיחת ייעוץ חינם | סטודיו נובה" },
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

const schema = z.object({
  name: z.string().trim().min(2, "נא להזין שם").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{9,20}$/, "נא להזין מספר טלפון תקין"),
  business_type: z.string().trim().min(2, "נא לציין סוג עסק").max(100),
  details: z.string().trim().min(5, "ספרו לנו קצת על הפרויקט").max(2000),
});

function Contact() {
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
    <div className="contact-page">
      <div className="contact-layout">
        <Reveal className="contact-copy">
          <div className="page-heading">
            <span className="section-eyebrow">צור קשר</span>
            <h1>בואו נבנה את האתר שלכם</h1>
            <p>
              השאירו פרטים ונחזור אליכם לשיחת ייעוץ ללא עלות. מעדיפים לדבר עכשיו? שלחו הודעה
              בוואטסאפ.
            </p>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="button-whatsapp mt-7"
          >
            <MessageCircle className="h-5 w-5" /> שלחו הודעה בוואטסאפ
          </a>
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
            <div className="contact-success" role="status" aria-live="polite">
              <CheckCircle2 className="h-16 w-16" />
              <h2>תודה! הפרטים התקבלו</h2>
              <p>נחזור אליכם בהקדם.</p>
              <button onClick={() => setStatus("idle")}>שליחת פנייה נוספת</button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="contact-form"
              aria-busy={status === "sending"}
            >
              <Field id="name" label="שם מלא" error={errors["name"]}>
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
              <Field id="phone" label="טלפון" error={errors["phone"]}>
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
              <Field id="business_type" label="סוג העסק" error={errors["business_type"]} wide>
                <input
                  id="business_type"
                  name="business_type"
                  autoComplete="organization-title"
                  placeholder="לדוגמה: קליניקה, מסעדה, חנות בגדים"
                  maxLength={100}
                  required
                  aria-invalid={Boolean(errors["business_type"])}
                  aria-describedby={errors["business_type"] ? "business_type-error" : undefined}
                />
              </Field>
              <Field id="details" label="פרטי הפרויקט" error={errors["details"]} wide>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  placeholder="איזה אתר אתם צריכים? יש לכם אתר קיים?"
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors["details"])}
                  aria-describedby={errors["details"] ? "details-error" : undefined}
                />
              </Field>
              {status === "error" && (
                <p className="contact-error" role="alert">
                  משהו השתבש בשליחת הפרטים. נסו שוב או שלחו לנו וואטסאפ.
                </p>
              )}
              <button
                disabled={status === "sending"}
                className="button-primary contact-submit disabled:cursor-wait disabled:opacity-70"
              >
                {status === "sending" && (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                )}
                {status === "sending" ? "שולחים…" : "שליחה"}
              </button>
            </form>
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
