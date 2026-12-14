import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { TimelineSteps } from "@/components/site/ProcessTimeline";
import { Stats } from "@/components/site/Stats";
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

function Process() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrow={t("תהליך העבודה", "Our process")}
        title={t("פשוט, שקוף ומהיר", "Simple, transparent and fast")}
        text={t(
          "אתם תמיד יודעים איפה אנחנו עומדים ומה השלב הבא.",
          "You always know where things stand and what comes next.",
        )}
        glyph="→"
      />
      <section className="page-content timeline-section process-timeline-page">
        <div className="page-content-inner process-timeline-inner">
          <TimelineSteps className="timeline-list-wide" />
        </div>
      </section>
      <Stats />
      <CtaBand />
    </>
  );
}
