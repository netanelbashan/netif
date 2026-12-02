import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpLeft, MessageCircle } from "lucide-react";
import type { PointerEvent } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/lib/projects";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ביתא – הבית של העסק שלך בדיגיטל" },
      {
        name: "description",
        content:
          "ביתא הוא בית לעיצוב ובניית אתרים, המשלב יצירתיות, טכנולוגיה מתקדמת ויחס אישי. הבית הדיגיטלי הייחודי של העסק שלך.",
      },
      { property: "og:title", content: "ביתא – הבית של העסק שלך בדיגיטל" },
      {
        property: "og:description",
        content: "ביתא הוא בית לעיצוב ובניית אתרים, המשלב יצירתיות, טכנולוגיה מתקדמת ויחס אישי.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const reasons = [
  { title: "עיצוב מודרני", text: "עיצוב נקי ועדכני שמשדר אמינות ומבדל אתכם מהמתחרים." },
  { title: "שירות אישי", text: "ליווי צמוד מול אדם אחד, זמין ושקוף לאורך כל הדרך." },
  {
    title: "אספקה מהירה",
    text: "לוחות זמנים ברורים ועמידה בהם — האתר שלכם באוויר בלי לחכות חודשים.",
  },
  { title: "מותאם למובייל", text: "רוב הלקוחות שלכם גולשים מהטלפון. האתר ייראה מושלם בכל מסך." },
];

const pathways = [
  {
    to: "/services" as const,
    title: "השירותים שלנו",
    text: "אתרי תדמית, דפי נחיתה, תיקי עבודות וחנויות אונליין.",
  },
  { to: "/work" as const, title: "עבודות לדוגמה", text: "הצצה לסגנונות העיצוב והאיכות שתקבלו." },
  {
    to: "/process" as const,
    title: "איך זה עובד",
    text: "חמישה שלבים ברורים, מהשיחה הראשונה ועד העלייה לאוויר.",
  },
];

function moveArtwork(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--pointer-x",
    `${((event.clientX - left) / width - 0.5) * 18}px`,
  );
  event.currentTarget.style.setProperty(
    "--pointer-y",
    `${((event.clientY - top) / height - 0.5) * 18}px`,
  );
}

function Index() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-kicker animate-rise">עיצוב ובניית אתרים, עם יחס אישי</span>
            <h1 className="home-title animate-rise" style={{ animationDelay: "90ms" }}>
              הבית של העסק שלך <em>בדיגיטל</em>
            </h1>
            <p className="home-copy animate-rise" style={{ animationDelay: "180ms" }}>
              אנחנו משפחה של אנשי עיצוב וטכנולוגיה, שיוצרים לכל עסק בית דיגיטלי ייחודי, מעוצב בקפידה
              ומותאם בדיוק עבורו.
            </p>
            <div className="home-actions animate-rise" style={{ animationDelay: "270ms" }}>
              <Link to="/contact" className="button-primary">
                בואו נבנה משהו משלכם <ArrowLeft className="h-5 w-5" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="button-quiet">
                <MessageCircle className="h-5 w-5" /> וואטסאפ
              </a>
            </div>
          </div>
        </div>
        <div
          className="home-art animate-rise"
          aria-hidden="true"
          onPointerMove={moveArtwork}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--pointer-x", "0px");
            event.currentTarget.style.setProperty("--pointer-y", "0px");
          }}
          style={{ animationDelay: "200ms" }}
        >
          <div className="art-halo" />
          <div className="art-orbit" />
          <div className="art-core">
            <BrandMark className="art-brand-mark" />
          </div>
          <span className="art-star art-star-one" />
          <span className="art-star art-star-two" />
          <span className="art-star art-star-three" />
          <p className="art-caption">
            ביתא<span>עיצוב · פיתוח · יחס אישי</span>
          </p>
        </div>
        <p className="home-hero-note">מדויקים לפרטים, מהירים לעסק</p>
      </section>

      <section className="home-section home-projects-section">
        <div className="section-shell">
          <div className="home-projects-intro">
            <Reveal className="section-heading">
              <span className="section-eyebrow">עבודות נבחרות</span>
              <h2>אתרים שבנינו</h2>
              <p>הצצה לאתרים אמיתיים שיצרנו עבור לקוחות.</p>
            </Reveal>
            <Link to="/work" className="home-projects-link">
              לכל העבודות <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          <div className="home-project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.url} delay={index * 100}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-shell">
          <Reveal className="section-heading">
            <span className="section-eyebrow">למה לבחור בנו</span>
            <h2>אתר שעובד קשה כמוכם</h2>
            <p>כל אתר נבנה סביב מטרה אחת: להביא לכם יותר פניות מלקוחות.</p>
          </Reveal>
          <div className="reason-list">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 80}>
                <article className="reason-item">
                  <span className="reason-index">0{index + 1}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-links-section">
        <div className="section-shell">
          <Reveal className="section-heading">
            <span className="section-eyebrow">נעים להכיר, אנחנו ביתא</span>
            <h2>מהרעיון הראשון ועד לאתר באוויר</h2>
            <p>פתרון דיגיטלי שמתאים למותג שלכם, לקהל שלכם ולמטרות של העסק.</p>
          </Reveal>
          <div className="home-link-grid">
            {pathways.map((item, index) => (
              <Link key={item.to} to={item.to} className="home-link">
                <span className="home-link-index">0{index + 1}</span>
                <ArrowUpLeft className="home-link-arrow h-5 w-5" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
