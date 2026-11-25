import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { MessageCircle, Phone, Mail, CheckCircle2, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { SITE, whatsappLink } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "צור קשר – שיחת ייעוץ חינם | סטודיו נובה" },
      { name: "description", content: "השאירו פרטים או שלחו הודעת וואטסאפ ונחזור אליכם לשיחת ייעוץ ללא עלות." },
      { property: "og:title", content: "צור קשר – שיחת ייעוץ חינם | סטודיו נובה" },
      { property: "og:description", content: "השאירו פרטים או שלחו הודעת וואטסאפ ונחזור אליכם לשיחת ייעוץ ללא עלות." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "נא להזין שם").max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{9,20}$/, "נא להזין מספר טלפון תקין"),
  business_type: z.string().trim().min(2, "נא לציין סוג עסק").max(100),
  details: z.string().trim().min(5, "ספרו לנו קצת על הפרויקט").max(2000),
});

const field = "w-full rounded-xl border border-input bg-background px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("contact_submissions").insert(parsed.data);
    if (error) return setStatus("error");
    form.reset();
    setStatus("done");
  }

  return (
    <div className="bg-hero pb-24 pt-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-5">
        <Reveal className="text-ink-foreground lg:col-span-2">
          <span className="text-sm font-bold text-primary">צור קשר</span>
          <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">בואו נבנה את האתר שלכם</h1>
          <p className="mt-5 text-lg text-ink-muted">השאירו פרטים ונחזור אליכם לשיחת ייעוץ ללא עלות. מעדיפים לדבר עכשיו? שלחו הודעה בוואטסאפ.</p>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-whatsapp px-7 py-4 text-lg font-bold text-whatsapp-foreground transition-transform hover:-translate-y-1">
            <MessageCircle className="h-6 w-6" /> שלחו הודעה בוואטסאפ
          </a>
          <div className="mt-10 space-y-3 text-ink-muted">
            <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /><span dir="ltr">{SITE.phoneDisplay}</span></p>
            <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary" />{SITE.email}</p>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-3">
          <div className="rounded-3xl bg-card p-7 shadow-elegant md:p-10">
            {status === "done" ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
                <h2 className="mt-4 text-2xl font-bold">תודה! הפרטים התקבלו</h2>
                <p className="mt-2 text-muted-foreground">נחזור אליכם בהקדם.</p>
                <button onClick={() => setStatus("idle")} className="mt-6 font-bold text-primary">שליחת פנייה נוספת</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field label="שם מלא" error={errors["name"]}><input name="name" className={field} maxLength={100} /></Field>
                <Field label="טלפון" error={errors["phone"]}><input name="phone" type="tel" dir="ltr" className={`${field} text-right`} maxLength={20} /></Field>
                <div className="sm:col-span-2"><Field label="סוג העסק" error={errors["business_type"]}><input name="business_type" placeholder="לדוגמה: קליניקה, מסעדה, חנות בגדים" className={field} maxLength={100} /></Field></div>
                <div className="sm:col-span-2"><Field label="פרטי הפרויקט" error={errors["details"]}><textarea name="details" rows={5} placeholder="איזה אתר אתם צריכים? יש לכם אתר קיים?" className={field} maxLength={2000} /></Field></div>
                {status === "error" && <p className="text-sm text-destructive sm:col-span-2">משהו השתבש. נסו שוב או שלחו לנו וואטסאפ.</p>}
                <button disabled={status === "sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:col-span-2">
                  {status === "sending" && <Loader2 className="h-5 w-5 animate-spin" />} שליחה
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-destructive">{error}</span>}
    </label>
  );
}
