import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "תהליך העבודה – בשן דיגיטל" },
      {
        name: "description",
        content: "חמישה שלבים ברורים לבניית האתר שלכם: ייעוץ, תכנון, עיצוב, פיתוח והשקה.",
      },
      { property: "og:title", content: "תהליך העבודה – בשן דיגיטל" },
      {
        property: "og:description",
        content: "חמישה שלבים ברורים לבניית האתר שלכם: ייעוץ, תכנון, עיצוב, פיתוח והשקה.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Process,
});

const steps = [
  {
    t: "שיחת ייעוץ ראשונית",
    d: "מכירים את העסק, הלקוחות והמטרות — ומבינים מה האתר צריך להשיג.",
    tEn: "Initial consultation",
    dEn: "We get to know your business, customers and goals — and what the site needs to achieve.",
  },
  {
    t: "תכנון",
    d: "בונים מבנה עמודים, תוכן וקריאות לפעולה שמובילים לפניות.",
    tEn: "Planning",
    dEn: "We map out pages, content and calls to action that drive inquiries.",
  },
  {
    t: "עיצוב",
    d: "מעצבים מראה ייחודי שמתאים למותג שלכם, ומעדכנים לפי המשוב שלכם.",
    tEn: "Design",
    dEn: "We design a unique look that fits your brand, refined with your feedback.",
  },
  {
    t: "פיתוח",
    d: "בונים אתר מהיר, מאובטח ומותאם לכל מסך ולמנועי חיפוש.",
    tEn: "Development",
    dEn: "We build a fast, secure site that works on every screen and for search engines.",
  },
  {
    t: "השקה",
    d: "עולים לאוויר, בודקים שהכול עובד ומלווים אתכם גם אחרי.",
    tEn: "Launch",
    dEn: "We go live, check everything works and keep supporting you afterwards.",
  },
];

function Process() {
  const { t } = useLang();
  return (
    <>
      <section className="page-intro">
        <Reveal className="page-heading">
          <span className="section-eyebrow">{t("תהליך העבודה", "Our process")}</span>
          <h1>{t("פשוט, שקוף ומהיר", "Simple, transparent and fast")}</h1>
          <p>
            {t(
              "אתם תמיד יודעים איפה אנחנו עומדים ומה השלב הבא.",
              "You always know where things stand and what comes next.",
            )}
          </p>
        </Reveal>
      </section>
      <section className="page-content">
        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step.t} className="process-step">
              <span className="process-number">{index + 1}</span>
              <Reveal delay={index * 70}>
                <div className="process-copy">
                  <h2>{t(step.t, step.tEn)}</h2>
                  <p>{t(step.d, step.dEn)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand />
    </>
  );
}
