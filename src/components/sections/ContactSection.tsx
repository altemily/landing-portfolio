import { Download, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { contactTopics, publicEmail } from "../../data/portfolio";
import "./ContactSection.style.css";

function ContactSection() {
  return (
    <section className="sec contact-section" id="contato">
      <div className="wrap">
        <div className="contact-box">
          <div>
            <h2 className="contact-h">
              Vamos construir
              <br />
              <em>algo juntos?</em>
            </h2>
            <p className="contact-sub">
              Aberta a oportunidades CLT, projetos estratégicos e
              desenvolvimento de soluções web e mobile. Atuo com sistemas, APIs,
              dashboards, prototipagem e MVPs.
              <p>
                Se você tem uma vaga, uma ideia, um processo para melhorar ou um
                sistema para tirar do papel, podemos conversar.
              </p>
            </p>
            <div className="contact-topics">
              {contactTopics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </div>
          <div className="contact-links">
            <a href={`mailto:${publicEmail}`} className="clink">
              <Mail size={15} />
              {publicEmail}
            </a>
            <a
              href="https://www.linkedin.com/in/arianebcarvalho/"
              target="_blank"
              rel="noreferrer"
              className="clink"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a
              href="https://github.com/altemily"
              target="_blank"
              rel="noreferrer"
              className="clink"
            >
              <Github size={15} />
              GitHub
            </a>
            <a
              href="https://instagram.com/builtbyariane"
              target="_blank"
              rel="noreferrer"
              className="clink"
            >
              <Instagram size={15} />
              @builtbyariane
            </a>
            <a
              href="/Ariane-Carvalho-CV.pdf"
              className="clink clink-accent"
              download
            >
              <Download size={15} />
              Baixar currículo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
