import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpLeft, Check, MessageCircle } from "lucide-react";
import { m, useReducedMotion, type Variants } from "motion/react";
import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import { Magnetic } from "@/components/site/Magnetic";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { WebsiteShowcase } from "@/components/site/WebsiteShowcase";
import { projects } from "@/lib/projects";
import { useLang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "בשן דיגיטל – הבית של העסק שלך בדיגיטל" },
      {
        name: "description",
        content:
          "בשן דיגיטל הוא סטודיו לעיצוב ובניית אתרים, המשלב יצירתיות, טכנולוגיה מתקדמת ויחס אישי. הבית הדיגיטלי הייחודי של העסק שלך.",
      },
      { property: "og:title", content: "בשן דיגיטל – הבית של העסק שלך בדיגיטל" },
      {
        property: "og:description",
        content:
          "בשן דיגיטל הוא סטודיו לעיצוב ובניית אתרים, המשלב יצירתיות, טכנולוגיה מתקדמת ויחס אישי.",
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

function Index() {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const heroCopyVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.11, delayChildren: 0.12 } },
  };
  const heroItemVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
    },
  };
  const heroTitleVariants: Variants = {
    hidden: { opacity: 0, y: 22, clipPath: "inset(0 0 100% 0)" },
    visible: {
      opacity: 1,
      y: 0,
      clipPath: "inset(0 0 0% 0)",
      transition: { duration: 0.82, ease: [0.2, 0.7, 0.2, 1] },
    },
  };
  return (
    <>
      <section
        className="home-hero"
        onPointerMove={(event) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--pointer-x",
            `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
          );
          event.currentTarget.style.setProperty(
            "--pointer-y",
            `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
          );
        }}
      >
        <div className="home-hero-inner">
          <m.div
            className="home-hero-copy"
            variants={heroCopyVariants}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <m.span className="home-kicker" variants={heroItemVariants}>
              {t(
                "עיצוב ובניית אתרים, עם יחס אישי",
                "Web design & development, with a personal touch",
              )}
            </m.span>
            <m.h1 className="home-title" variants={heroTitleVariants}>
              {t("הבית של העסק שלך ", "Your business’s home ")}
              <em>{t("בדיגיטל.", "online.")}</em>
            </m.h1>
            <m.p className="home-copy" variants={heroItemVariants}>
              {t(
                "אנחנו משפחה של אנשי עיצוב וטכנולוגיה, שיוצרים לכל עסק בית דיגיטלי ייחודי, מעוצב בקפידה ומותאם בדיוק עבורו.",
                "We’re a family of designers and technologists creating a unique, carefully crafted digital home tailored to each business.",
              )}
            </m.p>
            <m.div className="home-actions" variants={heroItemVariants}>
              <Magnetic>
                <Link to="/contact" className="button-primary">
                  {t("בואו נבנה משהו משלכם", "Let’s build yours")}{" "}
                  <ArrowLeft className="flip-ltr h-5 w-5" />
                </Link>
              </Magnetic>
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
            </m.div>
          </m.div>
          <m.div
            className="hero-showcase"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: reduceMotion ? 0 : 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-browser">
              <div className="hero-browser-bar">
                <span className="hero-browser-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="hero-browser-address">
                  <span /> bashan.digital
                </span>
                <span className="hero-browser-menu">···</span>
              </div>
              <div className="hero-site-preview">
                <div className="preview-nav">
                  <span className="preview-brand">
                    <span /> studio / 01
                  </span>
                  <span className="preview-nav-links">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="preview-nav-cta" />
                </div>
                <div className="preview-content">
                  <span className="preview-kicker">
                    <i /> BUILT FOR WHAT’S NEXT
                  </span>
                  <span className="preview-headline">
                    A better
                    <br />
                    <b>kind of digital.</b>
                  </span>
                  <span className="preview-description">
                    <i />
                    <i />
                  </span>
                  <span className="preview-button">
                    Explore the studio <span>↗</span>
                  </span>
                </div>
                <div className="preview-art">
                  <div className="preview-art-ring" />
                  <div className="preview-art-sphere" />
                  <span className="preview-art-star">✳</span>
                </div>
                <div className="preview-footer">
                  <span>STRATEGY — DESIGN — DEVELOPMENT</span>
                  <span>SCROLL TO EXPLORE ↓</span>
                </div>
              </div>
            </div>
            <div className="hero-phone">
              <div className="phone-speaker" />
              <div className="phone-preview">
                <span className="phone-preview-mark" />
                <span className="phone-preview-overline">YOUR NEXT CHAPTER</span>
                <span className="phone-preview-title">
                  Made to
                  <br />
                  move you.
                </span>
                <span className="phone-preview-line" />
                <span className="phone-preview-art" />
                <span className="phone-preview-button">
                  Let’s talk <b>↗</b>
                </span>
              </div>
            </div>
            <div className="hero-proof-card">
              <span className="proof-icon">
                <Check />
              </span>
              <span>
                <b>{t("נבנה במיוחד בשבילכם", "Built just for you")}</b>
                <small>{t("בעיצוב שנבנה סביב העסק שלכם", "Designed around your business")}</small>
              </span>
            </div>
            <div className="hero-showcase-label">
              <span>01</span> DESIGN THAT MEANS BUSINESS
            </div>
          </m.div>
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
      <WebsiteShowcase />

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
              {t("נעים להכיר, אנחנו בשן דיגיטל", "Nice to meet you, we’re Bashan Digital")}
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
      <Faq />
      <CtaBand />
    </>
  );
}
