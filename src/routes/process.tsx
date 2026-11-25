import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SectionTitle } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "תהליך העבודה – מייעוץ ועד השקה | סטודיו נובה" },
      { name: "description", content: "חמישה שלבים ברורים לבניית האתר שלכם: ייעוץ, תכנון, עיצוב, פיתוח והשקה." },
      { property: "og:title", content: "תהליך העבודה – מייעוץ ועד השקה | סטודיו נובה" },
      { property: "og:description", content: "חמישה שלבים ברורים לבניית האתר שלכם: ייעוץ, תכנון, עיצוב, פיתוח והשקה." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Process,
});

const steps = [
  { t: "שיחת ייעוץ ראשונית", d: "מכירים את העסק, הלקוחות והמטרות — ומבינים מה האתר צריך להשיג." },
  { t: "תכנון", d: "בונים מבנה עמודים, תוכן וקריאות לפעולה שמובילים לפניות." },
  { t: "עיצוב", d: "מעצבים מראה ייחודי שמתאים למותג שלכם, ומעדכנים לפי המשוב שלכם." },
  { t: "פיתוח", d: "בונים אתר מהיר, מאובטח ומותאם לכל מסך ולמנועי חיפוש." },
  { t: "השקה", d: "עולים לאוויר, בודקים שהכול עובד ומלווים אתכם גם אחרי." },
];

function Process() {
  return (
    <div className="pt-32">
      <section className="px-5 pb-8">
        <SectionTitle eyebrow="תהליך העבודה" title="פשוט, שקוף ומהיר" text="אתם תמיד יודעים איפה אנחנו עומדים ומה השלב הבא." />
        <ol className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-6 right-7 top-6 w-px bg-border" />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <li className="relative mb-6 flex gap-6">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-primary font-display text-xl font-bold text-primary-foreground shadow-glow">{i + 1}</span>
                <div className="flex-1 rounded-2xl border bg-card p-6">
                  <h3 className="text-xl font-bold">{s.t}</h3>
                  <p className="mt-2 text-muted-foreground">{s.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <CtaBand />
    </div>
  );
}
