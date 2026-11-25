import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "עבודות לדוגמה – סגנונות עיצוב | סטודיו נובה" },
      { name: "description", content: "הצצה לקונספטים של אתרים שאנחנו יודעים לבנות: מסעדות, קליניקות, חנויות ונותני שירות." },
      { property: "og:title", content: "עבודות לדוגמה – סגנונות עיצוב | סטודיו נובה" },
      { property: "og:description", content: "הצצה לקונספטים של אתרים שאנחנו יודעים לבנות: מסעדות, קליניקות, חנויות ונותני שירות." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

const concepts = [
  { tag: "מסעדה / בית קפה", title: "אווירה חמה ותפריט מזמין", bg: "from-primary/80 to-accent", dark: false },
  { tag: "קליניקה / מטפלים", title: "רוגע, אמון ותיאום תורים", bg: "from-ink-muted/50 to-secondary", dark: false },
  { tag: "חנות אונליין", title: "מוצרים בפוקוס, קנייה בקליק", bg: "from-ink to-ink-muted", dark: true },
  { tag: "משרד עורכי דין", title: "סמכות ומקצועיות בכל פיקסל", bg: "from-foreground to-muted-foreground", dark: true },
  { tag: "סטודיו כושר", title: "אנרגיה שמניעה להירשם", bg: "from-primary to-ink", dark: true },
  { tag: "קבלן / שיפוצים", title: "עבודות לפני ואחרי שמוכרות", bg: "from-accent to-primary/60", dark: false },
];

function Work() {
  return (
    <div className="pt-32">
      <section className="px-5 pb-8">
        <SectionTitle eyebrow="העבודות שלנו" title="סגנונות שאנחנו יודעים לבנות" text="אלה קונספטים לדוגמה שממחישים את סגנון ואיכות העבודה. עבודות לקוחות יתווספו בקרוב." />
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {concepts.map((c, i) => (
            <Reveal key={c.tag} delay={(i % 3) * 100}>
              <article className="group overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="bg-secondary p-3">
                  <div className="mb-2 flex gap-1.5"><span className="h-2 w-2 rounded-full bg-border" /><span className="h-2 w-2 rounded-full bg-border" /><span className="h-2 w-2 rounded-full bg-border" /></div>
                  <div className={`aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br ${c.bg} p-5 transition-transform duration-500 group-hover:scale-[1.03]`}>
                    <div className={`flex h-full flex-col justify-between ${c.dark ? "text-ink-foreground" : "text-foreground"}`}>
                      <div className="flex justify-between"><div className="h-2 w-12 rounded bg-current opacity-60" /><div className="flex gap-2"><div className="h-2 w-6 rounded bg-current opacity-40" /><div className="h-2 w-6 rounded bg-current opacity-40" /></div></div>
                      <div>
                        <p className="font-display text-xl font-bold leading-tight">{c.title}</p>
                        <div className="mt-3 h-6 w-20 rounded-full bg-card/80" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold text-primary">קונספט לדוגמה</span>
                  <h3 className="mt-1 text-lg font-bold">{c.tag}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
