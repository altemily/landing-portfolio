import { ArrowDownRight, Github } from "lucide-react";
import heroDark from "../../assets/hero/hero-dark.webp";
import heroLight from "../../assets/hero/hero-light.webp";
import { socialLinks } from "../../data/portfolio";
import { useTheme } from "../../theme/ThemeProvider";
import "./HeroSection.style.css";

function HeroSection() {
  const { theme } = useTheme();
  const illustration = theme === "dark" ? heroDark : heroLight;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <img
          className="hero-illustration"
          src={illustration}
          alt=""
          width={1536}
          height={1024}
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <div className="wrap hero-foreground">
        <div className="hero-content">
          <p className="hero-role">
            <span aria-hidden="true" />
            Desenvolvedora de Software Mobile
          </p>

          <h1 id="hero-title">
            Ariane
            <br />{" "}
            <span className="hero-surname">Carvalho</span>
            <span className="hero-dot">.</span>
          </h1>

          <p className="hero-description">
            Desenvolvo aplicativos móveis com foco em produto, experiência do
            usuário e soluções para problemas reais.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Ver projetos <ArrowDownRight aria-hidden="true" />
            </a>
            <a
              className="button button-secondary"
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Github aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
