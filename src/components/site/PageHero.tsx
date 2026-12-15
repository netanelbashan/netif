import { m, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useRef, type ReactNode } from "react";
import { SplitHeading } from "@/components/site/SplitHeading";

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
};

/**
 * Inner-page opening section: the copy drifts and fades as the page scrolls,
 * while background shapes move at their own speeds and follow the pointer.
 */
export function PageHero({
  eyebrow,
  title,
  text,
  glyph = "✳",
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  glyph?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const copyY = useTransform(progress, [0, 1], [0, 120]);
  const copyOpacity = useTransform(progress, [0, 0.85], [1, 0]);
  const blobOneY = useTransform(progress, [0, 1], [0, 200]);
  const blobTwoY = useTransform(progress, [0, 1], [0, -140]);
  const glyphY = useTransform(progress, [0, 1], [0, 260]);
  const glyphRotate = useTransform(progress, [0, 1], [0, 90]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 80, damping: 20 });
  const pointerY = useSpring(rawY, { stiffness: 80, damping: 20 });
  const glyphX = useTransform(pointerX, (v) => v * -30);
  const glyphPY = useTransform(pointerY, (v) => v * -20);
  const ringX = useTransform(pointerX, (v) => v * 18);

  return (
    <section
      ref={ref}
      className="page-intro page-hero"
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const b = event.currentTarget.getBoundingClientRect();
        rawX.set(((event.clientX - b.left) / b.width) * 2 - 1);
        rawY.set(((event.clientY - b.top) / b.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
    >
      <m.span
        className="hero-blob page-hero-blob-one"
        aria-hidden="true"
        style={reduceMotion ? {} : { y: blobOneY }}
      />
      <m.span
        className="hero-blob page-hero-blob-two"
        aria-hidden="true"
        style={reduceMotion ? {} : { y: blobTwoY }}
      />
      <m.span
        className="page-hero-ring"
        aria-hidden="true"
        style={reduceMotion ? {} : { y: blobTwoY, x: ringX }}
      />
      <m.span
        className="page-hero-glyph-wrap"
        aria-hidden="true"
        style={reduceMotion ? {} : { x: glyphX, y: glyphPY }}
      >
        <m.span
          className="page-hero-glyph"
          style={reduceMotion ? {} : { y: glyphY, rotate: glyphRotate }}
        >
          {glyph}
        </m.span>
      </m.span>
      <m.div
        className="page-heading"
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        style={reduceMotion ? {} : { y: copyY, opacity: copyOpacity }}
      >
        <m.span className="section-eyebrow" variants={item}>
          {eyebrow}
        </m.span>
        <SplitHeading immediate as="h1" text={title} />
        <m.p variants={item}>{text}</m.p>
        {children && <m.div variants={item}>{children}</m.div>}
      </m.div>
    </section>
  );
}
