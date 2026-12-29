import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../data/projects";
import { useModal } from "./Shared";
export function ProjectCard({
  project,
  revealed,
  onReveal,
  onOpen,
}: {
  project: Project;
  revealed: boolean;
  onReveal: () => void;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!revealed || !ref.current) return;
    const ob = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) ref.current?.classList.remove("is-revealed");
      },
      { threshold: 0 },
    );
    ob.observe(ref.current);
    return () => ob.disconnect();
  }, [revealed]);
  return (
    <article className="project-item reveal">
      <div
        ref={ref}
        className={"project-card " + (revealed ? "is-revealed" : "")}
        onPointerDown={(e) => {
          start.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          if (
            e.pointerType !== "mouse" &&
            Math.hypot(
              e.clientX - start.current.x,
              e.clientY - start.current.y,
            ) < 10
          )
            onReveal();
        }}
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            !matchMedia(
              "(hover: hover) and (prefers-reduced-motion: no-preference)",
            ).matches
          )
            return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--rx",
            `${(-(e.clientY - r.top - r.height / 2) / r.height) * 3}deg`,
          );
          e.currentTarget.style.setProperty(
            "--ry",
            `${((e.clientX - r.left - r.width / 2) / r.width) * 3}deg`,
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.setProperty("--rx", "0deg");
          e.currentTarget.style.setProperty("--ry", "0deg");
        }}
      >
        <img
          src={`/images/projects/${project.id}-card.jpg`}
          alt={`Site do ${project.name} apresentado em um computador`}
          width="1440"
          height="850"
          loading="lazy"
          style={{ objectPosition: project.focal }}
        />
        <span className="tap-hint" aria-hidden="true">
          Toque para ver
        </span>
        <div className="project-overlay">
          <h3 className="project-overlay-title">{project.title}</h3>
          <p className="project-overlay-meta">{project.description}</p>
          <button
            className="project-overlay-button"
            aria-label={"Ver projeto " + project.name}
            onClick={(e) => {
              if (matchMedia("(hover: none)").matches && !revealed) {
                e.preventDefault();
                onReveal();
              } else onOpen();
            }}
          >
            Ver projeto
          </button>
        </div>
      </div>
      <div className="project-caption">
        <h3>{project.name}</h3>
        <p>
          {project.niche}
          <span aria-hidden="true"> · </span>
          {project.city}
        </p>
      </div>
    </article>
  );
}
export function Projects({
  onOpen,
  page = false,
}: {
  onOpen: (i: number) => void;
  page?: boolean;
}) {
  const [revealed, setRevealed] = useState<number | null>(null);
  useEffect(() => {
    const out = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".project-card")) setRevealed(null);
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, []);
  return (
    <section
      id="trabalhos"
      className={"section projects-section " + (page ? "projects-page" : "")}
    >
      <div className="wrap">
        {page && <h2 className="sr-only">Sites entregues</h2>}
        {!page && (
          <div className="section-intro">
            <p className="eyebrow ink-eyebrow reveal">
              Sites reais. Negócios reais.
            </p>
            <h2 className="reveal">Trabalhos entregues.</h2>
            <p className="lead-serif reveal">Conheça o que já está no ar.</p>
          </div>
        )}
        <div className="project-grid">
          {projects.map((p, i) => (
            <ProjectCard
              project={p}
              key={p.id}
              revealed={revealed === i}
              onReveal={() => setRevealed(i)}
              onOpen={() => onOpen(i)}
            />
          ))}
        </div>
        {!page && (
          <p className="all-projects-link">
            <a href="/trabalhos">Ver todos os trabalhos</a>
          </p>
        )}
      </div>
    </section>
  );
}
export function ProjectGallery({
  index,
  onClose,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onNext: () => void;
}) {
  const project = projects[index],
    ref = useModal(true, onClose),
    scrollRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const pics = [
    ["card", "O projeto"],
    ["mobile", "No celular"],
    ["interna-1", "Por dentro do site"],
    ["interna-2", "Mais do projeto"],
  ];
  useEffect(() => {
    setCurrent(1);
    scrollRef.current?.scrollTo(0, 0);
    const ratios = new Map<Element, number>();
    const ob = new IntersectionObserver(
      (es) => {
        for (const e of es) ratios.set(e.target, e.intersectionRatio);
        const visible = [...ratios].sort((a, b) => b[1] - a[1])[0];
        if (visible && visible[1] > 0)
          setCurrent(Number((visible[0] as HTMLElement).dataset.image));
      },
      { root: scrollRef.current, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    scrollRef.current
      ?.querySelectorAll("[data-image]")
      .forEach((x) => ob.observe(x));
    return () => ob.disconnect();
  }, [index]);
  return (
    <div
      ref={ref}
      className="gallery"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-name"
    >
      <div className="gallery-top">
        <button onClick={onClose} className="gallery-back">
          <span aria-hidden="true">←</span> Voltar
        </button>
        <h2 id="gallery-name">{project.name}</h2>
        <span className="gallery-counter" aria-live="polite">
          {current} / 4
        </span>
      </div>
      <div ref={scrollRef} className="gallery-scroll">
        <div className="gallery-content">
          <p className="eyebrow ink-eyebrow">
            {project.niche} · {project.city}
          </p>
          <p className="project-tags">Site · WhatsApp</p>
          {pics.map(([suffix, label], i) => (
            <figure
              key={project.id + suffix}
              data-image={i + 1}
              className={
                "gallery-figure " +
                (suffix === "mobile" ? "gallery-mobile" : "")
              }
            >
              <img
                src={`/images/projects/${project.id}-${suffix}.jpg`}
                width={suffix === "mobile" ? 390 : 1440}
                height={
                  suffix === "mobile" ? 844 : suffix === "card" ? 850 : 900
                }
                alt={`${label}: ${project.name}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
              <figcaption>
                {String(i + 1).padStart(2, "0")} — {label}
              </figcaption>
            </figure>
          ))}
          <div className="gallery-story">
            {[
              "O que o negócio precisava",
              "O que o site apresenta",
              "A conversa no WhatsApp",
            ].map((t, i) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{project.story[i]}</p>
              </div>
            ))}
          </div>
          <div className="gallery-end">
            <button className="button button-navy" onClick={onNext}>
              Próximo trabalho <span aria-hidden="true">→</span>
            </button>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              Abrir site no ar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
