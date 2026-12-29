import { projects } from "../data/projects";
export function WorkDetails() {
  return (
    <section className="work-details">
      <div className="wrap">
        {projects.map((project) => (
          <article
            className="work-detail"
            key={project.id}
            id={"detalhe-" + project.id}
          >
            <div className="work-detail-heading reveal">
              <p className="eyebrow ink-eyebrow">
                {project.niche} · {project.city}
              </p>
              <h2>{project.name}</h2>
              <a
                className="button button-price detail-anchor"
                href={"#detalhe-" + project.id}
              >
                Detalhes
              </a>
            </div>
            <div className="work-detail-grid">
              <div className="work-detail-media">
                <figure className="reveal">
                  <img
                    src={`/images/projects/${project.id}-desktop.jpg`}
                    width="1440"
                    height="900"
                    loading="lazy"
                    alt={`Página inicial do site ${project.name} no computador`}
                  />
                  <figcaption>Site no computador</figcaption>
                </figure>
                <figure className="reveal">
                  <img
                    src={`/images/projects/${project.id}-mobile.jpg`}
                    width="390"
                    height="844"
                    loading="lazy"
                    alt={`Página inicial do site ${project.name} no celular`}
                  />
                  <figcaption>Site no celular, onde o cliente chama</figcaption>
                </figure>
                <figure className="reveal">
                  <img
                    src={`/images/projects/${project.id}-interna-1.jpg`}
                    width="1440"
                    height="900"
                    loading="lazy"
                    alt={`Seção interna do site ${project.name}`}
                  />
                  <figcaption>Seção interna do site</figcaption>
                </figure>
              </div>
              <div className="work-detail-story">
                <p className="work-detail-lead reveal">{project.title}</p>
                <p className="work-detail-summary reveal">
                  {project.description}
                </p>
                {[
                  "O que o negócio precisava",
                  "O que o site apresenta",
                  "A conversa no WhatsApp",
                ].map((title, index) => (
                  <div className="reveal" key={title}>
                    <h3>{title}</h3>
                    <p>{project.story[index]}</p>
                  </div>
                ))}
                <a
                  className="button button-price live-site-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir site no ar
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
