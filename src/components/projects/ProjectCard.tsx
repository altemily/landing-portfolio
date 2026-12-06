import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types/portfolio";
import SmartphoneMockup from "./SmartphoneMockup";
import "./ProjectCard.style.css";

function ProjectCard({ project }: { project: Project }) {
  const { name, description, stack, icon, accent, featured, screenshot, caseUrl, storeUrl } = project;

  return (
    <article className={`project-card project-${accent}${featured ? " project-featured" : ""}`}>
      <div className="project-copy">
        <div className="project-title">
          <img src={icon} alt="" width={44} height={44} />
          <h3>{name}</h3>
        </div>
        <p>{description}</p>
        <ul className="project-stack" aria-label={`Tecnologias de ${name}`}>
          {stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {storeUrl ? (
          <a href={storeUrl} target="_blank" rel="noreferrer"
            aria-label={`Ver ${name} na Play Store (abre em nova aba)`}>
            Ver na Play Store <ArrowUpRight aria-hidden="true" />
          </a>
        ) : caseUrl && (
          <a href={caseUrl}>Conhecer projeto <ArrowUpRight aria-hidden="true" /></a>
        )}
      </div>
      <div className="project-preview">
        <SmartphoneMockup icon={icon} screenshot={screenshot} />
      </div>
    </article>
  );
}

export default ProjectCard;
