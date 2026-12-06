import "./ExperienceSection.style.css";

const experiences = [
  { company: "Grupo G Trigueiro", context: "Full Stack Developer", description: "Atuação conectando desenvolvimento, necessidades do negócio e evolução de produto.", tags: ["Produto", "Desenvolvimento"] },
  { company: "Senac Labs", context: "Educação e inovação", description: "Experiência prática em desenvolvimento de software para educação, segurança pública, gestão e melhoria de processos.", tags: ["Full Stack", "Mobile", "Produto"] },
  { company: "Alt. Software Lab", context: "Founder & Mobile Software Developer", description: "Desenvolvimento de produtos digitais autorais, unindo engenharia de software mobile e visão de produto.", tags: ["Mobile", "Engenharia de software", "Produto"] },
];

function ExperienceSection() {
  return <section className="experience-section" id="experiencia" aria-labelledby="experience-title"><div className="wrap experience-layout"><div className="experience-heading"><p className="section-label">02 / Experiência</p><h2 id="experience-title">Código, contexto<br />e <span>produto.</span></h2><p>Experiências que aproximam tecnologia de problemas reais.</p></div><ol className="experience-list">{experiences.map((experience,index) => <li key={experience.company}><span className="experience-number">0{index+1}</span><div className="experience-copy"><div className="experience-title-row"><h3>{experience.company}</h3><p>{experience.context}</p></div><p className="experience-description">{experience.description}</p><ul aria-label={`Áreas de atuação na ${experience.company}`}>{experience.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div></li>)}</ol></div></section>;
}

export default ExperienceSection;
