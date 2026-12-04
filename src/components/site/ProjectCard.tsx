import { ArrowUpLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";

type Project = {
  name: string;
  type: string;
  typeEn: string;
  nameEn: string;
  url: string;
  img: string;
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLang();
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="project-card project-live-card"
      aria-label={`${t("לצפייה באתר", "View website")}: ${t(project.name, project.nameEn)}`}
    >
      <div className="project-visual project-live-visual">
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
        <span className="project-live-cta">{t("לצפייה באתר", "View website")}</span>
      </div>
      <div className="project-caption">
        <div>
          <p>{t(project.type, project.typeEn)}</p>
          <h2>{t(project.name, project.nameEn)}</h2>
        </div>
        <span className="project-caption-index">
          <span className="sr-only">{t("פרויקט ", "Project ")}</span>0{index + 1}
          <ArrowUpLeft className="project-live-arrow flip-ltr h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
