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
              <a className="detail-anchor" href={"#detalhe-" + project.id}>
                Detalhes deste trabalho
              </a>
            </div>
            <div className="work-detail-grid">
              <figure className="reveal">
                <img
                  src={`/images/projects/${project.id}-desktop.jpg`}
                  width="1440"
                  height="900"
                  loading="lazy"
                  alt={`Página inicial do site ${project.name} no computador`}
                />
                <figcaption>Site entregue · versão de computador</figcaption>
              </figure>
              <div className="work-detail-story">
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
                  className="live-site-link"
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
