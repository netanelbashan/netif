import { m, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { PointerEvent, ReactNode } from "react";

/** Tilts toward the pointer and lights a soft spotlight where the cursor is. */
export function TiltCard({
  children,
  className = "",
  strength = 6,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduceMotion = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 20, mass: 0.5 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 20, mass: 0.5 });

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const b = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - b.left) / b.width;
    const py = (event.clientY - b.top) / b.height;
    rx.set((0.5 - py) * strength);
    ry.set((px - 0.5) * strength);
    event.currentTarget.style.setProperty("--spot-x", `${px * 100}%`);
    event.currentTarget.style.setProperty("--spot-y", `${py * 100}%`);
  }

  function reset() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <m.div
      className={`tilt-card ${className}`}
      style={reduceMotion ? {} : { rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
      <span className="tilt-card-spot" aria-hidden="true" />
    </m.div>
  );
}
