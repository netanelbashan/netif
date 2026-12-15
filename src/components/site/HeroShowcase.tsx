import { m, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";

type Props = {
  scroll: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

/**
 * One depth plane of the hero mock-up. Deeper planes drift further with the
 * pointer and rise faster on scroll, which gives the scene its parallax.
 */
function Layer({
  depth,
  lift,
  className,
  children,
  scroll,
  pointerX,
  pointerY,
}: Props & { depth: number; lift: number; className: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useTransform(pointerX, (value) => value * depth);
  const y = useTransform(
    [scroll, pointerY] as MotionValue<number>[],
    ([progress = 0, py = 0]: number[]) => progress * lift + py * depth,
  );
  return (
    <m.div className={`hero-layer ${className}`} style={reduceMotion ? {} : { x, y }}>
      {children}
    </m.div>
  );
}

export function HeroShowcase(props: Props) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const rotateY = useTransform(props.pointerX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(props.pointerY, [-1, 1], [6, -6]);
  const scale = useTransform(props.scroll, [0, 1], [1, 0.92]);

  return (
    <m.div
      className="hero-showcase"
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: reduceMotion ? 0 : 0.28, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <m.div
        className="hero-stage"
        style={reduceMotion ? {} : { rotateX, rotateY, scale, transformPerspective: 1400 }}
      >
        <Layer {...props} depth={-10} lift={90} className="hero-layer-back">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
        </Layer>
        <Layer {...props} depth={8} lift={-40} className="hero-layer-browser">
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
        </Layer>
        <Layer {...props} depth={22} lift={-150} className="hero-layer-phone">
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
        </Layer>
        <Layer {...props} depth={34} lift={-230} className="hero-layer-card">
          <div className="hero-proof-card">
            <span className="proof-icon">
              <Check />
            </span>
            <span>
              <b>{t("נבנה במיוחד בשבילכם", "Built just for you")}</b>
              <small>{t("בעיצוב שנבנה סביב העסק שלכם", "Designed around your business")}</small>
            </span>
          </div>
          <div className="hero-floating-chip hero-floating-chip-speed">
            <span className="hero-chip-dot" />
            {t("טעינה מהירה", "Lightning fast")}
          </div>
          <div className="hero-floating-chip hero-floating-chip-seo">
            <span className="hero-chip-dot" />
            {t("מוכן לגוגל", "Google-ready")}
          </div>
        </Layer>
        <div className="hero-showcase-label">
          <span>01</span> DESIGN THAT MEANS BUSINESS
        </div>
      </m.div>
    </m.div>
  );
}
