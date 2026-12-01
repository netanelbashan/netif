import { ArrowUpLeft } from "lucide-react";

type Project = {
  name: string;
  type: string;
  url: string;
  img: string;
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      className="project-card project-live-card"
      aria-label={`לצפייה באתר: ${project.name}`}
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
        <span className="project-live-cta">לצפייה באתר</span>
      </div>
      <div className="project-caption">
        <div>
          <p>{project.type}</p>
          <h2>{project.name}</h2>
        </div>
        <span className="project-caption-index">
          <span className="sr-only">פרויקט </span>0{index + 1}
          <ArrowUpLeft className="project-live-arrow h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
