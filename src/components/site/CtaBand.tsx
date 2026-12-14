import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { Parallax } from "./Parallax";
import { useLang } from "@/lib/i18n";

export function CtaBand() {
  const { t } = useLang();
  return (
    <section className="cta-section">
      <Reveal className="cta-panel">
        <Parallax speed={0.45} className="cta-orb cta-orb-one" />
        <Parallax speed={-0.35} className="cta-orb cta-orb-two" />
        <div className="cta-content">
          <h2>{t("מוכנים לאתר שעובד בשבילכם?", "Ready for a website that works for you?")}</h2>
          <p>
            {t(
              "שיחת ייעוץ ראשונה ללא עלות וללא התחייבות. נבין יחד מה העסק שלכם צריך.",
              "A free, no-commitment first consultation. Together we'll figure out what your business needs.",
            )}
          </p>
          <Magnetic>
            <Link to="/contact" className="button-primary">
              {t("בואו נדבר", "Let's talk")} <ArrowLeft className="flip-ltr h-5 w-5" />
            </Link>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
