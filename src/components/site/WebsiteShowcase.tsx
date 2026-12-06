import { Layers3, Palette, Rocket, Workflow } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";

const layers = [
  { icon: Workflow, he: "אסטרטגיה", en: "Strategy" },
  { icon: Palette, he: "עיצוב מדויק", en: "Thoughtful design" },
  { icon: Layers3, he: "פיתוח חכם", en: "Smart development" },
  { icon: Rocket, he: "ביצועים", en: "Performance" },
];

export function WebsiteShowcase() {
  const { t } = useLang();

  return (
    <section className="studio-section">
      <div className="section-shell studio-layout">
        <Reveal className="studio-copy">
          <span className="section-eyebrow">
            {t("הרעיון הופך למציאות", "From idea to reality")}
          </span>
          <h2>{t("כל שכבה נבנית כדי לעבוד ביחד", "Every layer, designed to work as one")}</h2>
          <p>
            {t(
              "מתחילים במבנה ברור, מוסיפים אופי ועיצוב — ומחברים הכול לאתר מהיר שמרגיש בדיוק כמו העסק שלכם.",
              "We start with a clear structure, bring in your brand, and shape it into a fast website that feels unmistakably yours.",
            )}
          </p>
          <div className="studio-layer-list">
            {layers.map(({ icon: Icon, he, en }, index) => (
              <Reveal className="studio-layer-reveal" key={en} delay={120 + index * 80}>
                <div className="studio-layer">
                  <span className="studio-layer-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{t(he, en)}</span>
                  <span className="studio-layer-index">0{index + 1}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal className="studio-visual">
          <div className="builder-orbit builder-orbit-one" />
          <div className="builder-orbit builder-orbit-two" />
          <div className="builder-window">
            <div className="builder-chrome">
              <span className="builder-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="builder-address">your-brand.com</span>
              <span className="builder-live">
                <i /> {t("אתר באוויר", "LIVE")}
              </span>
            </div>
            <div className="builder-page">
              <div className="builder-nav">
                <span className="builder-logo-mark" />
                <span className="builder-nav-lines">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="builder-nav-button" />
              </div>
              <div className="builder-content">
                <div className="builder-copy">
                  <span className="builder-overline">
                    {t("נעים להכיר", "MADE FOR YOUR NEXT CHAPTER")}
                  </span>
                  <span className="builder-title">
                    {t("העסק שלכם,", "Your business,")}
                    <br />
                    <b>{t("במקום הנכון.", "in its element.")}</b>
                  </span>
                  <span className="builder-lines">
                    <i />
                    <i />
                  </span>
                  <span className="builder-cta">
                    {t("בואו נדבר", "Let’s talk")} <b>↗</b>
                  </span>
                </div>
                <div className="builder-art">
                  <span className="builder-art-ring" />
                  <span className="builder-art-orb" />
                  <span className="builder-art-glint">✳</span>
                </div>
              </div>
              <div className="builder-bottomline">
                <span>DESIGNED WITH PURPOSE</span>
                <span>01 — 04</span>
              </div>
              <div className="builder-wireframe" aria-hidden="true">
                <span className="wire-nav" />
                <span className="wire-heading" />
                <span className="wire-heading wire-heading-short" />
                <span className="wire-copy" />
                <span className="wire-copy wire-copy-short" />
                <span className="wire-button" />
                <span className="wire-image" />
              </div>
            </div>
          </div>
          <div className="builder-chip">
            <span className="builder-chip-check">✓</span>
            {t("מסגרת נקייה. עיצוב ייחודי.", "Solid structure. Standout design.")}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
