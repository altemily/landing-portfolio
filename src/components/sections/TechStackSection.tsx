import {
  Boxes,
  Braces,
  Database,
  FlaskConical,
  GitCompareArrows,
  Globe,
  Network,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { techStack } from "../../data/portfolio";
import type { SemanticIcon } from "../../types/portfolio";
import "./TechStackSection.style.css";

const semanticIcons: Record<SemanticIcon, LucideIcon> = {
  api: Globe,
  webhook: Webhook,
  auth: ShieldCheck,
  integration: Workflow,
  database: Database,
  "data-model": Network,
  migrations: GitCompareArrows,
  automation: Terminal,
  "data-processing": Braces,
  testing: FlaskConical,
  "error-handling": ShieldAlert,
  idempotency: Repeat,
  containers: Boxes,
};

function TechStackSection() {
  return (
    <section className="tech-stack-section" id="stack" aria-labelledby="stack-title">
      <div className="wrap experience-layout">
        <div className="experience-heading">
          <p className="section-label">03 / TECH STACK</p>
          <h2 id="stack-title">Minha caixa de <span>ferramentas.</span></h2>
          <p>Tecnologias que transformam minhas ideias em software.</p>
        </div>
        <div className="tech-stack-groups">
          {techStack.map(({ title, tools }) => (
            <div className="tech-stack-group" key={title}>
              <h3>{title}</h3>
              <ul>
                {tools.map(({ name, icon, semanticIcon, invertInDark }) => {
                  const Semantic = semanticIcon ? semanticIcons[semanticIcon] : undefined;
                  return (
                    <li key={name}>
                      {icon ? (
                        <img
                          src={icon}
                          className={invertInDark ? "tech-icon-invert" : undefined}
                          width={18}
                          height={18}
                          alt=""
                        />
                      ) : Semantic ? (
                        <Semantic className="tech-semantic-icon" size={18} aria-hidden="true" />
                      ) : null}
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
