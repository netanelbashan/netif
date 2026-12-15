import { m, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useRef, type ReactNode } from "react";

/**
 * Moves its children along the Y axis while the element crosses the viewport.
 * `speed` is the fraction of the travel distance: positive values move slower
 * than the page (sink), negative values move faster (rise).
 */
export function Parallax({
  children,
  speed = 0.15,
  className = "",
  as = "div",
}: {
  children?: ReactNode;
  speed?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], [`${speed * 100}%`, `${speed * -100}%`]);
  const Component = as === "span" ? m.span : m.div;
  return (
    <Component ref={ref} className={className} style={reduceMotion ? {} : { y: raw }}>
      {children}
    </Component>
  );
}
