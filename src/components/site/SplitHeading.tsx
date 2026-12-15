import { m, type Variants } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { createElement, Fragment } from "react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const word: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 4 },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.75, ease: [0.2, 0.7, 0.2, 1] },
  },
};

/** A heading whose words rise into view one after another. */
export function SplitHeading({
  text,
  as = "h2",
  className = "",
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Animate on mount instead of waiting to scroll into view (for page titles). */
  immediate?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return createElement(as, { className }, text);
  const Tag = as === "h1" ? m.h1 : as === "h3" ? m.h3 : m.h2;
  return (
    <Tag
      className={`split-heading ${className}`}
      aria-label={text}
      variants={container}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.6 } })}
    >
      {text.split(" ").map((part, index, all) => (
        <Fragment key={`${part}-${index}`}>
          <span className="split-word" aria-hidden="true">
            <m.span className="split-word-inner" variants={word}>
              {part}
            </m.span>
          </span>
          {index < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
