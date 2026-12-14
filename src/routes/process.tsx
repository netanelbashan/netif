import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { useLang } from "@/lib/i18n";
import { steps } from "@/lib/process";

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
