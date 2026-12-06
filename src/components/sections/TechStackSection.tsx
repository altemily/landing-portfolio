import { Database } from "lucide-react";
import { techStack } from "../../data/portfolio";
import "./TechStackSection.style.css";

const iconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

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
                {tools.map(({ name, icon }) => (
                  <li key={name}>
                    {icon ? (
                      <img src={icon.startsWith("https://") ? icon : `${iconBase}/${icon}.svg`}
                        width={18} height={18} alt="" />
                    ) : <Database size={18} aria-hidden="true" />}
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
