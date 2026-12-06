import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "../../components/Layout/Footer";
import Header from "../../components/Layout/Header";
import SmartphoneMockup from "../../components/projects/SmartphoneMockup";
import { SITE_URL, useDocumentMeta } from "../../hooks/useDocumentMeta";
import { Link } from "../../router/RouterProvider";
import type { ProductCase } from "../../types/caseStudy";
import "./ProductCasePage.style.css";

type ProductCasePageProps = {
  productCase: ProductCase;
};

function ProductCasePage({ productCase }: ProductCasePageProps) {
  const showcase = productCase.heroScreenshot;
  useDocumentMeta(productCase.meta.title, productCase.meta.description, {
    canonicalUrl: `${SITE_URL}${productCase.route}/`,
    ogType: "article",
    ogImage: showcase && new URL(showcase.src, new URL(SITE_URL).origin).href,
    ogImageAlt: showcase && productCase.meta.imageAlt,
    ogImageWidth: showcase?.width,
    ogImageHeight: showcase?.height,
    twitterCard: showcase ? "summary_large_image" : undefined,
  });

  const {
    accent,
    label,
    name,
    subtitle,
    description,
    icon,
    heroScreenshot,
    tags,
    storeLink,
    facts,
    problem,
    solution,
    engineering,
    experience,
    evolution,
  } = productCase;

  const hasExperienceContent =
    experience &&
    (experience.screenshots.length > 0 ||
      (experience.highlights && experience.highlights.length > 0) ||
      Boolean(experience.intro));

  const hasEvolutionContent = evolution && evolution.milestones.length > 0;
  const evolutionIndex = hasExperienceContent ? "05" : "04";

  return (
    <>
      <Header />
      <main className={`case-page case-${accent}`} id="topo-case">
        <section className="case-hero" aria-labelledby="case-title">
          <div className="wrap">
            <Link to="/" hash="projetos" className="case-back-link">
              <ArrowLeft aria-hidden="true" />
              Voltar aos projetos
            </Link>

            <div className="case-hero-grid">
              <div className="case-hero-content">
                <p className="case-label">{label}</p>

                <div className="case-identity">
                  <img
                    className="case-app-icon"
                    src={icon}
                    alt=""
                    width={56}
                    height={56}
                  />
                  <h1 id="case-title">{name}</h1>
                </div>

                <p className="case-subtitle">{subtitle}</p>
                <p className="case-description">{description}</p>

                <ul className="case-tags" aria-label={`Tecnologias do ${name}`}>
                  {tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                {storeLink && (
                  <div className="case-actions">
                    <a
                      className="case-cta"
                      href={storeLink.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${storeLink.label} — ${name} (abre em nova aba)`}
                    >
                      {storeLink.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              <div className={heroScreenshot?.framed === false ? "case-hero-visual case-hero-visual-showcase" : "case-hero-visual"}>
                {heroScreenshot?.framed === false ? (
                  <div className="case-hero-showcase">
                    <img src={heroScreenshot.src} alt={heroScreenshot.alt} width={heroScreenshot.width} height={heroScreenshot.height} />
                  </div>
                ) : (
                  <SmartphoneMockup icon={icon} screenshot={heroScreenshot} />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="case-facts-section" aria-label="Informações do produto">
          <div className="wrap">
            <dl className="case-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="case-section" aria-labelledby="case-problem-title">
          <div className="wrap case-section-grid">
            <div className="case-section-heading">
              <p className="case-section-index">01</p>
              <h2 id="case-problem-title">{problem.title}</h2>
            </div>
            <div className="case-prose">
              {problem.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section" aria-labelledby="case-solution-title">
          <div className="wrap case-section-grid">
            <div className="case-section-heading">
              <p className="case-section-index">02</p>
              <h2 id="case-solution-title">{solution.title}</h2>
            </div>
            <div className="case-prose">
              {solution.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section" aria-labelledby="case-engineering-title">
          <div className="wrap case-section-grid">
            <div className="case-section-heading">
              <p className="case-section-index">03</p>
              <h2 id="case-engineering-title">{engineering.title}</h2>
            </div>
            <div className="case-engineering">
              <p className="case-lead">{engineering.intro}</p>

              <ul className="case-confirmed-stack" aria-label="Tecnologias confirmadas">
                {engineering.confirmedStack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="case-stages">
                {engineering.stages.map((stage) => (
                  <div className="case-stage" key={stage.title}>
                    <p className="case-stage-badge">{stage.badge}</p>
                    <h3>{stage.title}</h3>
                    <p className="case-stage-summary">{stage.summary}</p>
                    <ul>
                      {stage.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {hasExperienceContent && experience && (
          <section className="case-section" aria-labelledby="case-ux-title">
            <div className="wrap case-section-grid">
              <div className="case-section-heading">
                <p className="case-section-index">04</p>
                <h2 id="case-ux-title">{experience.title}</h2>
              </div>
              <div className="case-ux">
                <p className="case-lead">{experience.intro}</p>

                {experience.highlights && experience.highlights.length > 0 && (
                  <dl className="case-highlights">
                    {experience.highlights.map((item) => (
                      <div key={item.title}>
                        <dt>{item.title}</dt>
                        <dd>{item.description}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {experience.screenshots.length > 0 && (
                  <div className="case-gallery" aria-label={`Capturas de tela do ${name}`}>
                    {experience.screenshots.map((shot) =>
                      shot.framed === false ? (
                        <figure className="case-showcase-item" key={shot.src}>
                          <div className="case-showcase-frame">
                            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
                          </div>
                          {shot.caption && <figcaption>{shot.caption}</figcaption>}
                        </figure>
                      ) : (
                        <figure className="case-gallery-item" key={shot.src}>
                          <SmartphoneMockup icon={icon} screenshot={shot} />
                          {shot.caption && <figcaption>{shot.caption}</figcaption>}
                        </figure>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {hasEvolutionContent && evolution && (
          <section className="case-section" aria-labelledby="case-evolution-title">
            <div className="wrap case-section-grid">
              <div className="case-section-heading">
                <p className="case-section-index">{evolutionIndex}</p>
                <h2 id="case-evolution-title">{evolution.title}</h2>
              </div>
              <div className="case-evolution">
                <p className="case-lead">{evolution.intro}</p>
                <ol className="case-milestones">
                  {evolution.milestones.map((milestone) => (
                    <li key={milestone.title}>
                      <h3>{milestone.title}</h3>
                      <p>{milestone.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        <section className="case-footer-nav" aria-label="Navegação do case">
          <div className="wrap case-footer-nav-inner">
            <Link to="/" hash="projetos" className="case-back-link">
              <ArrowLeft aria-hidden="true" />
              Voltar aos projetos
            </Link>
            {storeLink && (
              <a
                className="case-secondary-link"
                href={storeLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${storeLink.label} — ${name} (abre em nova aba)`}
              >
                {storeLink.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ProductCasePage;
