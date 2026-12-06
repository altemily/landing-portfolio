import { ArrowUpRight } from "lucide-react";
import { experiences } from "../../data/portfolio";
import "./ExperienceSection.style.css";

function ExperienceSection() {
  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="wrap experience-layout">
        <div className="experience-heading">
          <p className="section-label">02 / Experiência</p>
          <h2 id="experience-title">Código, contexto<br />e <span>produto.</span></h2>
          <p>Experiências que aproximam tecnologia de problemas reais.</p>
        </div>
        <ol className="experience-list">
          {experiences.map((experience, index) => (
            <li key={experience.company}>
              <span className="experience-number">0{index + 1}</span>
              <div className="experience-copy">
                <div className="experience-title-row">
                  <h3>{experience.company}</h3>
                  <p className="experience-role">{experience.role}</p>
                  <p className="experience-meta">
                    {[experience.period, ...experience.context].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <p className="experience-description">{experience.description}</p>
                {experience.projects && (
                  <dl className="experience-projects" aria-label={`Projetos e contribuições na ${experience.company}`}>
                    {experience.projects.map((project) => (
                      <div key={project.name}>
                        <dt>{project.name}</dt>
                        <dd>{project.description}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul aria-label={`Tecnologias e competências na ${experience.company}`}>
                  {experience.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                {experience.link && (
                  <a className="experience-link" href={experience.link.href} target="_blank" rel="noreferrer">
                    {experience.link.label} <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSection;
