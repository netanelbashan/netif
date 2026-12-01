import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "עבודות לדוגמה – סגנונות עיצוב | סטודיו נובה" },
      {
        name: "description",
        content:
          "אתרים שבנינו לצד קונספטים שממחישים סגנונות לעסקים, מסעדות, קליניקות, חנויות ונותני שירות.",
      },
      { property: "og:title", content: "עבודות לדוגמה – סגנונות עיצוב | סטודיו נובה" },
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
  { className: "project-cafe", category: "מסעדה / בית קפה", title: "אווירה חמה ותפריט מזמין" },
  { className: "project-clinic", category: "קליניקה / מטפלים", title: "רוגע, אמון ותיאום תורים" },
  { className: "project-shop", category: "חנות אונליין", title: "מוצרים בפוקוס, קנייה בקליק" },
  { className: "project-law", category: "משרד עורכי דין", title: "סמכות ומקצועיות בכל פיקסל" },
  { className: "project-fitness", category: "סטודיו כושר", title: "אנרגיה שמניעה להירשם" },
  { className: "project-build", category: "קבלן / שיפוצים", title: "עבודות לפני ואחרי שמוכרות" },
];

function Work() {
  return (
    <>
      <section className="page-intro">
        <Reveal className="page-heading">
          <span className="section-eyebrow">העבודות שלנו</span>
          <h1>סגנונות שאנחנו יודעים לבנות</h1>
          <p>אתרים שבנינו, לצד קונספטים שממחישים את הסגנונות שאנחנו יודעים ליצור.</p>
        </Reveal>
      </section>
      <section className="page-content">
        <div className="page-content-inner">
          <div className="work-grid">
            {projects.map((project, index) => (
              <Reveal key={project.url} delay={index * 100}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
          <Reveal className="section-heading concepts-heading">
            <span className="section-eyebrow">כיווני עיצוב</span>
            <h2>קונספטים לדוגמה</h2>
            <p>הדמיות מקוריות שמציגות גישות עיצוב אפשריות למגוון תחומים.</p>
          </Reveal>
          <div className="work-grid">
            {concepts.map((concept, index) => (
              <Reveal key={concept.category} delay={(index % 2) * 90}>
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
                          <span className="project-nav-mark">{concept.category}</span>
                          <span className="project-nav-items">
                            <span>אודות</span>
                            <span>השירותים</span>
                            <span>צור קשר</span>
                          </span>
                        </div>
                        <div className="project-screen-copy">
                          <p className="project-screen-title">{concept.title}</p>
                          <span className="project-screen-detail" />
                          <span className="project-screen-action">
                            <span>לפרטים</span>
                          </span>
                        </div>
                        <div className="project-screen-visual" />
                      </div>
                    </div>
                  </div>
                  <div className="project-caption">
                    <div>
                      <p>קונספט לדוגמה</p>
                      <h3>{concept.category}</h3>
                      <p className="project-caption-title">{concept.title}</p>
                    </div>
                    <span className="project-caption-index">0{index + 1}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="project-note">
            ההדמיות בעמוד זה הן קונספטים להמחשת כיווני עיצוב, ולא פרויקטים של לקוחות.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
