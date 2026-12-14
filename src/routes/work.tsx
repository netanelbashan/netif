import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { Parallax } from "@/components/site/Parallax";
import { SplitHeading } from "@/components/site/SplitHeading";
import { TiltCard } from "@/components/site/TiltCard";
import { projects } from "@/lib/projects";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "העבודות שלנו – בשן דיגיטל" },
      {
        name: "description",
        content:
          "אתרים שבנינו לצד קונספטים שממחישים סגנונות לעסקים, מסעדות, קליניקות, חנויות ונותני שירות.",
      },
      { property: "og:title", content: "העבודות שלנו – בשן דיגיטל" },
      {
        property: "og:description",
        content:
          "אתרים שבנינו לצד קונספטים שממחישים סגנונות לעסקים, מסעדות, קליניקות, חנויות ונותני שירות.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

const concepts = [
  {
    className: "project-cafe",
    category: "מסעדה / בית קפה",
    title: "אווירה חמה ותפריט מזמין",
    categoryEn: "Restaurant / Café",
    titleEn: "Warm vibe, inviting menu",
  },
  {
    className: "project-clinic",
    category: "קליניקה / מטפלים",
    title: "רוגע, אמון ותיאום תורים",
    categoryEn: "Clinic / Therapists",
    titleEn: "Calm, trust and easy booking",
  },
  {
    className: "project-shop",
    category: "חנות אונליין",
    title: "מוצרים בפוקוס, קנייה בקליק",
    categoryEn: "Online store",
    titleEn: "Products in focus, one-click buying",
  },
  {
    className: "project-law",
    category: "משרד עורכי דין",
    title: "סמכות ומקצועיות בכל פיקסל",
    categoryEn: "Law firm",
    titleEn: "Authority in every pixel",
  },
  {
    className: "project-fitness",
    category: "סטודיו כושר",
    title: "אנרגיה שמניעה להירשם",
    categoryEn: "Fitness studio",
    titleEn: "Energy that drives sign-ups",
  },
  {
    className: "project-build",
    category: "קבלן / שיפוצים",
    title: "עבודות לפני ואחרי שמוכרות",
    categoryEn: "Contractor / Renovation",
    titleEn: "Before-and-after that sells",
  },
];

function Work() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrow={t("העבודות שלנו", "Our work")}
        title={t("סגנונות שאנחנו יודעים לבנות", "Styles we know how to build")}
        text={t(
          "אתרים שבנינו, לצד קונספטים שממחישים את הסגנונות שאנחנו יודעים ליצור.",
          "Websites we’ve built, alongside concepts showing the styles we can create.",
        )}
        glyph="✦"
      />
      <section className="page-content page-content-parallax">
        <Parallax speed={0.35} className="section-orb section-orb-rose" />
        <Parallax speed={-0.25} className="section-orb section-orb-teal" />
        <div className="page-content-inner">
          <div className="work-grid">
            {projects.map((project, index) => (
              <Reveal key={project.url} delay={(index % 2) * 100}>
                <Parallax speed={index % 2 === 0 ? 0.04 : -0.06}>
                  <ProjectCard project={project} />
                </Parallax>
              </Reveal>
            ))}
          </div>
          <Reveal className="section-heading concepts-heading">
            <span className="section-eyebrow">{t("כיווני עיצוב", "Design directions")}</span>
            <SplitHeading text={t("קונספטים לדוגמה", "Sample concepts")} />
            <p>
              {t(
                "הדמיות מקוריות שמציגות גישות עיצוב אפשריות למגוון תחומים.",
                "Original mockups showing possible design approaches for various fields.",
              )}
            </p>
          </Reveal>
          <div className="work-grid">
            {concepts.map((concept, index) => (
              <Reveal key={concept.category} delay={(index % 2) * 90}>
                <Parallax speed={index % 2 === 0 ? 0.04 : -0.06}>
                  <TiltCard strength={5}>
                    <article className={`project-card ${concept.className}`}>
                      <div className="project-visual" aria-hidden="true">
                        <div className="project-browser">
                          <div className="project-browser-bar">
                            <i />
                            <i />
                            <i />
                          </div>
                          <div className="project-screen">
                            <div className="project-nav">
                              <span className="project-nav-mark">
                                {t(concept.category, concept.categoryEn)}
                              </span>
                              <span className="project-nav-items">
                                <span>{t("אודות", "About")}</span>
                                <span>{t("השירותים", "Services")}</span>
                                <span>{t("צור קשר", "Contact")}</span>
                              </span>
                            </div>
                            <div className="project-screen-copy">
                              <p className="project-screen-title">
                                {t(concept.title, concept.titleEn)}
                              </p>
                              <span className="project-screen-detail" />
                              <span className="project-screen-action">
                                <span>{t("לפרטים", "Details")}</span>
                              </span>
                            </div>
                            <div className="project-screen-visual" />
                          </div>
                        </div>
                      </div>
                      <div className="project-caption">
                        <div>
                          <p>{t("קונספט לדוגמה", "Sample concept")}</p>
                          <h3>{t(concept.category, concept.categoryEn)}</h3>
                          <p className="project-caption-title">
                            {t(concept.title, concept.titleEn)}
                          </p>
                        </div>
                        <span className="project-caption-index">0{index + 1}</span>
                      </div>
                    </article>
                  </TiltCard>
                </Parallax>
              </Reveal>
            ))}
          </div>
          <p className="project-note">
            {t(
              "ההדמיות בעמוד זה הן קונספטים להמחשת כיווני עיצוב, ולא פרויקטים של לקוחות.",
              "The mockups on this page are concepts illustrating design directions, not client projects.",
            )}
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
