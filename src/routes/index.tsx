import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles, HeartHandshake, Zap, Smartphone, MessageCircle } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { whatsappLink } from "@/lib/site";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "סטודיו נובה – האתר הבא של העסק שלך מתחיל כאן" },
      { name: "description", content: "אתרים יפים, מהירים וממירים לעסקים קטנים ובינוניים בישראל. שיחת ייעוץ ראשונה ללא עלות." },
      { property: "og:title", content: "סטודיו נובה – האתר הבא של העסק שלך מתחיל כאן" },
      { property: "og:description", content: "אתרים יפים, מהירים וממירים לעסקים קטנים ובינוניים בישראל. שיחת ייעוץ ראשונה ללא עלות." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const reasons = [
  { icon: Sparkles, title: "עיצוב מודרני", text: "עיצוב נקי ועדכני שמשדר אמינות ומבדל אתכם מהמתחרים." },
  { icon: HeartHandshake, title: "שירות אישי", text: "ליווי צמוד מול אדם אחד, זמין ושקוף לאורך כל הדרך." },
  { icon: Zap, title: "אספקה מהירה", text: "לוחות זמנים ברורים ועמידה בהם — האתר שלכם באוויר בלי לחכות חודשים." },
  { icon: Smartphone, title: "מותאם למובייל", text: "רוב הלקוחות שלכם גולשים מהטלפון. האתר ייראה מושלם בכל מסך." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero pb-24 pt-36 text-ink-foreground md:pb-32 md:pt-44">
        <div className="absolute inset-0 grid-lines [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div>
            <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-4 py-1.5 text-sm text-ink-muted">
              <span className="h-2 w-2 rounded-full bg-primary" /> בניית אתרים לעסקים בישראל
            </span>
            <h1 className="animate-rise mt-6 text-4xl font-extrabold leading-[1.1] md:text-6xl" style={{ animationDelay: "100ms" }}>
              האתר הבא של העסק שלך <span className="text-gradient-primary">מתחיל כאן</span>
            </h1>
            <p className="animate-rise mt-6 max-w-lg text-lg leading-relaxed text-ink-muted md:text-xl" style={{ animationDelay: "200ms" }}>
              אנחנו בונים אתרים יפים, מהירים ומקצועיים שהופכים מבקרים ללקוחות — מותאמים בדיוק לעסק שלכם.
            </p>
            <div className="animate-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "300ms" }}>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-1">
                לשיחת ייעוץ חינם <ArrowLeft className="h-5 w-5" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-7 py-4 font-semibold transition-colors hover:bg-ink-foreground/10">
                <MessageCircle className="h-5 w-5" /> וואטסאפ
              </a>
            </div>
          </div>
          <div className="animate-rise relative hidden lg:block" style={{ animationDelay: "400ms" }}>
            <div className="animate-float rounded-2xl border border-ink-foreground/10 bg-card p-3 shadow-elegant">
              <div className="mb-3 flex gap-1.5 px-1"><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /></div>
              <div className="space-y-3 rounded-xl bg-secondary p-6">
                <div className="h-3 w-24 rounded bg-primary/70" />
                <div className="h-7 w-4/5 rounded bg-foreground/80" />
                <div className="h-7 w-3/5 rounded bg-foreground/80" />
                <div className="h-3 w-full rounded bg-muted-foreground/30" />
                <div className="h-3 w-5/6 rounded bg-muted-foreground/30" />
                <div className="mt-4 h-10 w-36 rounded-full bg-gradient-primary" />
                <div className="grid grid-cols-3 gap-3 pt-4">
                  {[0, 1, 2].map((i) => <div key={i} className="h-20 rounded-lg bg-card shadow-sm" />)}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-card p-4 text-card-foreground shadow-elegant">
              <p className="text-xs text-muted-foreground">מהירות טעינה</p>
              <p className="font-display text-2xl font-bold text-primary">מהיר ⚡</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-12 px-5 pb-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.url} delay={i * 150}>
                <a href={p.url} target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-3xl border bg-card shadow-elegant transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
                  <div className="bg-secondary p-3">
                    <div className="mb-2 flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /></div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <img src={p.img} alt={`תצוגה של האתר ${p.name}`} className="h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span className="absolute bottom-4 right-4 translate-y-3 rounded-full bg-card px-5 py-2 text-sm font-bold text-primary opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">לצפייה באתר ←</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold text-primary">{p.type}</span>
                    <h3 className="mt-1 text-xl font-bold">{p.name}</h3>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mt-10 text-center">
            <Link to="/work" className="inline-flex items-center gap-2 font-bold text-primary">לכל העבודות <ArrowLeft className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-24">
        <SectionTitle eyebrow="למה לבחור בנו" title="אתר שעובד קשה כמוכם" text="כל אתר נבנה סביב מטרה אחת: להביא לכם יותר פניות מלקוחות." />
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <r.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-secondary px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            { to: "/services" as const, t: "השירותים שלנו", d: "אתרי תדמית, דפי נחיתה, תיקי עבודות וחנויות אונליין." },
            { to: "/work" as const, t: "עבודות לדוגמה", d: "הצצה לסגנונות העיצוב והאיכות שתקבלו." },
            { to: "/process" as const, t: "איך זה עובד", d: "חמישה שלבים ברורים, מהשיחה הראשונה ועד העלייה לאוויר." },
          ].map((c, i) => (
            <Reveal key={c.to} delay={i * 100}>
              <Link to={c.to} className="group flex h-full flex-col rounded-2xl bg-card p-8 transition-all hover:shadow-elegant">
                <h3 className="text-2xl font-bold">{c.t}</h3>
                <p className="mt-3 flex-1 text-muted-foreground">{c.d}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-primary">לפרטים <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
