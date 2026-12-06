import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "../../router/RouterProvider";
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
        {(caseUrl || storeUrl) && (
          <div className="project-actions">
            {caseUrl && (
              <Link to={caseUrl} className="project-case-link">
                Conhecer projeto <ArrowRight aria-hidden="true" />
              </Link>
            )}
            {storeUrl && (
              <a
                href={storeUrl}
                className="project-store-link"
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver ${name} na Google Play (abre em nova aba)`}
              >
                Google Play <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
      <div className="project-preview">
        <SmartphoneMockup icon={icon} screenshot={screenshot} />
      </div>
    </article>
  );
}

export default ProjectCard;
