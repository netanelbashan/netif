import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";

export type StackItem = { title: string; text: string; titleEn: string; textEn: string };

function StackCard({
  item,
  index,
  total,
  progress,
}: {
  item: StackItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  // Each card shrinks slightly once later cards slide over it.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.045]);
  const dim = useTransform(progress, [start, 1], [0, (total - index - 1) * 0.12]);

  return (
    <div className="stack-card-slot" style={{ top: `calc(7.5rem + ${index * 1.4}rem)` }}>
      <m.article
        className={`stack-card stack-card-${index % 4}`}
        style={reduceMotion ? {} : { scale }}
      >
        <span className="stack-card-index">0{index + 1}</span>
        <div>
          <h3>{t(item.title, item.titleEn)}</h3>
          <p>{t(item.text, item.textEn)}</p>
        </div>
        <span className="stack-card-glyph" aria-hidden="true">
          ✳
        </span>
        {!reduceMotion && <m.span className="stack-card-shade" style={{ opacity: dim }} />}
      </m.article>
    </div>
  );
}

/** Cards pin under the header and pile up on each other as the visitor scrolls. */
export function StackedCards({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="stack-list">
      {items.map((item, index) => (
        <StackCard
          key={item.titleEn}
          item={item}
          index={index}
          total={items.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
