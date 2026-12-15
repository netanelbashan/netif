import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { m, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useRef } from "react";
import { Reveal } from "@/components/site/Reveal";
import { SplitHeading } from "@/components/site/SplitHeading";
import { useLang } from "@/lib/i18n";
import { steps } from "@/lib/process";

/** The five steps, joined by a line that draws itself as the visitor scrolls. */
export function ProcessTimeline() {
  const { t } = useLang();

  return (
    <section className="home-section timeline-section">
      <div className="section-shell timeline-layout">
        <div className="timeline-intro">
          <Reveal>
            <span className="section-eyebrow">{t("איך זה עובד", "How it works")}</span>
          </Reveal>
          <SplitHeading
            text={t(
              "מהשיחה הראשונה ועד אתר שמביא לקוחות",
              "From first call to a site that brings clients",
            )}
          />
          <Reveal>
            <p>
              {t(
                "תהליך שקוף וברור, בלי הפתעות. אתם תמיד יודעים איפה אנחנו עומדים ומה השלב הבא.",
                "A clear, transparent process with no surprises. You always know where we are and what’s next.",
              )}
            </p>
            <Link to="/process" className="home-projects-link">
              {t("לתהליך המלא", "The full process")} <ArrowLeft className="flip-ltr h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <TimelineSteps />
      </div>
    </section>
  );
}

/** The five steps, joined by a rail that fills in as the visitor scrolls. */
export function TimelineSteps({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <ol ref={ref} className={`timeline-list ${className}`}>
      <span className="timeline-rail" aria-hidden="true">
        <m.span className="timeline-rail-fill" style={reduceMotion ? { scaleY: 1 } : { scaleY }} />
      </span>
      {steps.map((step, index) => (
        <li key={step.tEn} className="timeline-step">
          <m.span
            className="timeline-dot"
            initial={reduceMotion ? false : { scale: 0.4, opacity: 0.3 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ amount: 1, margin: "0px 0px -35% 0px" }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            {index + 1}
          </m.span>
          <m.div
            className="timeline-body"
            initial={reduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <h3>{t(step.t, step.tEn)}</h3>
            <p>{t(step.d, step.dEn)}</p>
          </m.div>
        </li>
      ))}
    </ol>
  );
}
