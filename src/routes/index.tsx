import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpLeft, MessageCircle } from "lucide-react";
import type { PointerEvent } from "react";
import { BrandMark } from "@/components/site/BrandMark";
import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { projects } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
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
  {
    title: "עיצוב מודרני",
    text: "עיצוב נקי ועדכני שמשדר אמינות ומבדל אתכם מהמתחרים.",
    titleEn: "Modern design",
    textEn: "Clean, current design that builds trust and sets you apart from competitors.",
  },
  {
    title: "שירות אישי",
    text: "ליווי צמוד מול אדם אחד, זמין ושקוף לאורך כל הדרך.",
    titleEn: "Personal service",
    textEn: "Close guidance from one person, available and transparent all the way.",
  },
  {
    title: "אספקה מהירה",
    text: "לוחות זמנים ברורים ועמידה בהם — האתר שלכם באוויר בלי לחכות חודשים.",
    titleEn: "Fast delivery",
    textEn: "Clear timelines we keep — your site goes live without waiting months.",
  },
  {
    title: "מותאם למובייל",
    text: "רוב הלקוחות שלכם גולשים מהטלפון. האתר ייראה מושלם בכל מסך.",
    titleEn: "Mobile-ready",
    textEn:
      "Most of your customers browse on their phones. Your site will look perfect on every screen.",
  },
];

const pathways = [
  {
    to: "/services" as const,
    title: "השירותים שלנו",
    text: "אתרי תדמית, דפי נחיתה, תיקי עבודות וחנויות אונליין.",
    titleEn: "Our services",
    textEn: "Business websites, landing pages, portfolios and online stores.",
  },
  {
    to: "/work" as const,
    title: "עבודות לדוגמה",
    text: "הצצה לסגנונות העיצוב והאיכות שתקבלו.",
    titleEn: "Our work",
    textEn: "A look at the design styles and quality you will get.",
  },
  {
    to: "/process" as const,
    title: "איך זה עובד",
    text: "חמישה שלבים ברורים, מהשיחה הראשונה ועד העלייה לאוויר.",
    titleEn: "How it works",
    textEn: "Five clear steps, from the first call to going live.",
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
  const { t } = useLang();
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <span className="home-kicker animate-rise">
              {t(
                "עיצוב ובניית אתרים, עם יחס אישי",
                "Web design & development, with a personal touch",
              )}
            </span>
            <h1 className="home-title animate-rise" style={{ animationDelay: "90ms" }}>
              {t("הבית של העסק שלך ", "Your business’s home ")}
              <em>{t("בדיגיטל", "online")}</em>
            </h1>
            <p className="home-copy animate-rise" style={{ animationDelay: "180ms" }}>
              {t(
                "אנחנו משפחה של אנשי עיצוב וטכנולוגיה, שיוצרים לכל עסק בית דיגיטלי ייחודי, מעוצב בקפידה ומותאם בדיוק עבורו.",
                "We’re a family of designers and technologists creating a unique, carefully crafted digital home tailored to each business.",
              )}
            </p>
            <div className="home-actions animate-rise" style={{ animationDelay: "270ms" }}>
              <Link to="/contact" className="button-primary">
                {t("בואו נבנה משהו משלכם", "Let’s build yours")}{" "}
                <ArrowLeft className="flip-ltr h-5 w-5" />
              </Link>
              <a
                href={whatsappLink(
                  t(
                    "היי, אשמח לשמוע על בניית אתר לעסק שלי",
                    "Hi, I’d love to hear about building a website for my business",
                  ),
                )}
                target="_blank"
                rel="noreferrer"
                className="button-quiet"
              >
                <MessageCircle className="h-5 w-5" /> {t("וואטסאפ", "WhatsApp")}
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
            {t("ביתא", "Beita")}
            <span>{t("עיצוב · פיתוח · יחס אישי", "Design · Development · Personal care")}</span>
          </p>
        </div>
        <p className="home-hero-note">
          {t("מדויקים לפרטים, מהירים לעסק", "Precise in detail, fast for business")}
        </p>
      </section>

      <section className="home-section home-projects-section">
        <div className="section-shell">
          <div className="home-projects-intro">
            <Reveal className="section-heading">
              <span className="section-eyebrow">{t("עבודות נבחרות", "Selected work")}</span>
              <h2>{t("אתרים שבנינו", "Websites we’ve built")}</h2>
              <p>
                {t(
                  "הצצה לאתרים אמיתיים שיצרנו עבור לקוחות.",
                  "A look at real websites we created for clients.",
                )}
              </p>
            </Reveal>
            <Link to="/work" className="home-projects-link">
              {t("לכל העבודות", "All work")} <ArrowLeft className="flip-ltr h-4 w-4" />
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
            <span className="section-eyebrow">{t("למה לבחור בנו", "Why choose us")}</span>
            <h2>{t("אתר שעובד קשה כמוכם", "A website that works as hard as you do")}</h2>
            <p>
              {t(
                "כל אתר נבנה סביב מטרה אחת: להביא לכם יותר פניות מלקוחות.",
                "Every site is built around one goal: bringing you more customer inquiries.",
              )}
            </p>
          </Reveal>
          <div className="reason-list">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 80}>
                <article className="reason-item">
                  <span className="reason-index">0{index + 1}</span>
                  <h3>{t(reason.title, reason.titleEn)}</h3>
                  <p>{t(reason.text, reason.textEn)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section home-links-section">
        <div className="section-shell">
          <Reveal className="section-heading">
            <span className="section-eyebrow">
              {t("נעים להכיר, אנחנו ביתא", "Nice to meet you, we’re Beita")}
            </span>
            <h2>{t("מהרעיון הראשון ועד לאתר באוויר", "From first idea to a live website")}</h2>
            <p>
              {t(
                "פתרון דיגיטלי שמתאים למותג שלכם, לקהל שלכם ולמטרות של העסק.",
                "A digital solution that fits your brand, your audience and your business goals.",
              )}
            </p>
          </Reveal>
          <div className="home-link-grid">
            {pathways.map((item, index) => (
              <Link key={item.to} to={item.to} className="home-link">
                <span className="home-link-index">0{index + 1}</span>
                <ArrowUpLeft className="home-link-arrow flip-ltr h-5 w-5" aria-hidden="true" />
                <h3>{t(item.title, item.titleEn)}</h3>
                <p>{t(item.text, item.textEn)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
