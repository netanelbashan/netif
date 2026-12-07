import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { useLang } from "@/lib/i18n";

type Project = {
  name: string;
  type: string;
  typeEn: string;
  nameEn: string;
  url: string;
  img: string;
};

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useLang();
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 22, mass: 0.5 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 22, mass: 0.5 });

  function tilt(event: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set(((bounds.top + bounds.height / 2 - event.clientY) / bounds.height) * 5);
    rotateY.set(((event.clientX - bounds.left - bounds.width / 2) / bounds.width) * 5);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <m.a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="project-card project-live-card"
      aria-label={`${t("לצפייה באתר", "View website")}: ${t(project.name, project.nameEn)}`}
      style={reduceMotion ? {} : { rotateX: springX, rotateY: springY, transformPerspective: 1100 }}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
    >
      <div className="project-visual project-live-visual">
        <div className="project-laptop">
          <div className="project-laptop-display">
            <div className="project-browser project-live-window">
              <div className="project-browser-bar">
                <i />
                <i />
                <i />
              </div>
              <img
                src={project.img}
                alt=""
                loading="lazy"
                decoding="async"
                className="project-live-image"
              />
            </div>
          </div>
          <div className="project-laptop-base" aria-hidden="true" />
        </div>
      </div>
      <div className="project-caption">
        <div>
          <p>{t(project.type, project.typeEn)}</p>
          <h2>{t(project.name, project.nameEn)}</h2>
        </div>
      </div>
    </m.a>
  );
}
