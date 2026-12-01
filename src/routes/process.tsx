import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "תהליך העבודה – מייעוץ ועד השקה | סטודיו נובה" },
      {
        name: "description",
        content: "חמישה שלבים ברורים לבניית האתר שלכם: ייעוץ, תכנון, עיצוב, פיתוח והשקה.",
      },
      { property: "og:title", content: "תהליך העבודה – מייעוץ ועד השקה | סטודיו נובה" },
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
  { t: "שיחת ייעוץ ראשונית", d: "מכירים את העסק, הלקוחות והמטרות — ומבינים מה האתר צריך להשיג." },
  { t: "תכנון", d: "בונים מבנה עמודים, תוכן וקריאות לפעולה שמובילים לפניות." },
  { t: "עיצוב", d: "מעצבים מראה ייחודי שמתאים למותג שלכם, ומעדכנים לפי המשוב שלכם." },
  { t: "פיתוח", d: "בונים אתר מהיר, מאובטח ומותאם לכל מסך ולמנועי חיפוש." },
  { t: "השקה", d: "עולים לאוויר, בודקים שהכול עובד ומלווים אתכם גם אחרי." },
];

function Process() {
  return (
    <>
      <section className="page-intro">
        <Reveal className="page-heading">
          <span className="section-eyebrow">תהליך העבודה</span>
          <h1>פשוט, שקוף ומהיר</h1>
          <p>אתם תמיד יודעים איפה אנחנו עומדים ומה השלב הבא.</p>
        </Reveal>
      </section>
      <section className="page-content">
        <ol className="process-list">
          {steps.map((step, index) => (
            <li key={step.t} className="process-step">
              <span className="process-number">{index + 1}</span>
              <Reveal delay={index * 70}>
                <div className="process-copy">
                  <h2>{step.t}</h2>
                  <p>{step.d}</p>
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
