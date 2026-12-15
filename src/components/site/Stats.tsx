import { animate, useInView } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useEffect, useRef, useState } from "react";
import { Parallax } from "@/components/site/Parallax";
import { useLang } from "@/lib/i18n";

// Every figure restates a promise made elsewhere on the site, not a made-up metric.
const stats = [
  {
    value: 100,
    suffix: "%",
    he: "מותאם למובייל",
    en: "Mobile-ready",
    noteHe: "בכל מסך ובכל מכשיר",
    noteEn: "On every screen and device",
  },
  {
    value: 1,
    suffix: "",
    he: "איש קשר אחד",
    en: "Single point of contact",
    noteHe: "ליווי אישי מההתחלה ועד הסוף",
    noteEn: "Personal guidance start to finish",
  },
  {
    value: 5,
    suffix: "",
    he: "שלבים ברורים",
    en: "Clear steps",
    noteHe: "מהשיחה הראשונה ועד העלייה לאוויר",
    noteEn: "From the first call to going live",
  },
  {
    value: 0,
    suffix: "₪",
    he: "שיחת ייעוץ ראשונה",
    en: "First consultation",
    noteHe: "ללא עלות וללא התחייבות",
    noteEn: "Free and no commitment",
  },
];

function Counter({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduceMotion || to === 0) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, to]);

  return (
    <span ref={ref} className="stat-value" dir="ltr">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { t } = useLang();
  return (
    <section className="stats-section">
      <Parallax speed={0.35} className="stats-glow stats-glow-one" />
      <Parallax speed={-0.25} className="stats-glow stats-glow-two" />
      <div className="section-shell stats-grid">
        {stats.map((stat, index) => (
          <Parallax key={stat.en} speed={index % 2 === 0 ? 0.04 : -0.04}>
            <article className="stat-card">
              <Counter to={stat.value} suffix={stat.suffix} />
              <h3>{t(stat.he, stat.en)}</h3>
              <p>{t(stat.noteHe, stat.noteEn)}</p>
            </article>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
