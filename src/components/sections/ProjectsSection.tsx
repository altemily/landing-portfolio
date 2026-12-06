import { projects } from "../../data/portfolio";
import ProjectCard from "../projects/ProjectCard";
import "./ProjectsSection.style.css";

function ProjectsSection() {
  return <section className="projects-section" id="projetos" aria-labelledby="projects-title"><div className="wrap"><div className="projects-heading"><p className="section-label">01 / Projetos em destaque</p><h2 id="projects-title">Produtos pensados para<br />{" "}a vida <span>real.</span></h2><p>Ideias autorais transformadas em experiências mobile simples, úteis e consistentes.</p></div><div className="projects-list">{projects.map((project) => <ProjectCard project={project} key={project.name} />)}</div></div></section>;
}

export default ProjectsSection;
