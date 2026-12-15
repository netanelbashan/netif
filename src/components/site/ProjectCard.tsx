import { ArrowUpLeft } from "lucide-react";
import type { CSSProperties } from "react";
import { useLang } from "@/lib/i18n";
import {
  DESKTOP_RATIO,
  MOBILE_RATIO,
  displayUrl,
  panDistance,
  type Project,
  type Shot,
} from "@/lib/projects";

function Capture({ shot, screenRatio }: { shot: Shot; screenRatio: number }) {
  return (
    <img
      src={shot.src}
      alt=""
      width={1000}
      height={Math.round(1000 * shot.ratio)}
      loading="lazy"
      decoding="async"
      className="work-shot"
      style={{ "--pan": `${-panDistance(shot, screenRatio)}%` } as CSSProperties}
    />
  );
}

/** A project in its own colours; the site inside the screens scrolls on hover or when `active`. */
export function ProjectCard({ project, active = false }: { project: Project; active?: boolean }) {
  const { t } = useLang();
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="work-card"
      data-active={active || undefined}
      aria-label={`${t("לצפייה באתר", "View website")}: ${t(project.name, project.nameEn)}`}
      style={{ "--world": project.world, "--world-ink": project.ink } as CSSProperties}
    >
      <div className="work-card-stage" aria-hidden="true">
        <div className="work-browser">
          <div className="work-browser-bar">
            <span className="work-browser-dots" />
            <span className="work-browser-url" dir="ltr">
              {displayUrl(project.url)}
            </span>
          </div>
          <div className="work-screen">
            <Capture shot={project.desktop} screenRatio={DESKTOP_RATIO} />
          </div>
        </div>
        <div className="work-phone">
          <div className="work-phone-screen">
            <Capture shot={project.mobile} screenRatio={MOBILE_RATIO} />
          </div>
        </div>
      </div>
      <div className="work-card-caption">
        <div>
          <p className="work-type">{t(project.type, project.typeEn)}</p>
          <h3>{t(project.name, project.nameEn)}</h3>
        </div>
        <span className="work-card-arrow" aria-hidden="true">
          <ArrowUpLeft className="flip-ltr" />
        </span>
      </div>
    </a>
  );
}
