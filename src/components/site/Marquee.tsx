import { m, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useLang } from "@/lib/i18n";

const words = [
  { he: "אתרי תדמית", en: "Business websites" },
  { he: "דפי נחיתה", en: "Landing pages" },
  { he: "חנויות אונליין", en: "Online stores" },
  { he: "תיקי עבודות", en: "Portfolios" },
  { he: "מותאם למובייל", en: "Mobile-first" },
  { he: "קידום אורגני", en: "SEO-ready" },
  { he: "עיצוב ייחודי", en: "Unique design" },
];

/** An endless ribbon of services that leans with the visitor's scroll speed. */
export function Marquee() {
  const { t, lang } = useLang();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 300 });
  const skew = useTransform(smoothVelocity, [-2000, 0, 2000], [-6, 0, 6], { clamp: true });

  const items = [...words, ...words];
  return (
    <section className="marquee-band" aria-label={t("השירותים שלנו", "Our services")}>
      <m.div className="marquee-track-wrap" style={reduceMotion ? {} : { skewY: skew }}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className={`marquee-track ${lang === "en" ? "is-ltr" : ""}`}
            aria-hidden={copy === 1}
          >
            {items.map((word, index) => (
              <span className="marquee-item" key={`${copy}-${index}`}>
                {t(word.he, word.en)}
                <span className="marquee-star" aria-hidden="true">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </m.div>
    </section>
  );
}
