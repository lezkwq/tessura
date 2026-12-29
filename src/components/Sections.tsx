import { useState } from "react";
import { faqs, helpOption, plans, processSteps } from "../data/site";
import { deliverySummary, aboutCopy } from "../data/summary";
import { LineIcon } from "./Shared";
import { Portrait } from "./Hero";

export function DeliverySummary() {
  return (
    <section id="entrega" className="section section-dark delivery-summary">
      <div className="wrap">
        <div className="center-intro">
          <h2 className="reveal">O que você recebe</h2>
          <p className="lead-serif reveal">
            O essencial para seu cliente entender seu negócio, confiar e chamar
            você.
          </p>
        </div>
        <div className="service-grid">
          {deliverySummary.map((item) => (
            <article className="reveal" key={item.title}>
              <LineIcon type={item.icon} />
              <h3>{item.title}</h3>
              <ul>
                {item.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="summary-process">
          <h3 className="reveal">Como funciona, em poucas etapas</h3>
          <ol>
            {processSteps.map(([title], i) => (
              <li className="reveal" key={title}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {title}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
export function Pricing({ onChoose }: { onChoose: (v: string) => void }) {
  return (
    <section id="precos" className="section pricing">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow ink-eyebrow reveal">Sem esconder o valor</p>
          <h2 className="reveal">Investimento</h2>
          <p className="lead-serif reveal">
            Preço aberto para você decidir sem perder tempo. Se não souber qual
            opção serve para o seu negócio, responde o formulário que eu te digo
            com sinceridade.
          </p>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <article key={p.name} className="price-card reveal">
              <span className="price-index">0{i + 1}</span>
              <h3>{p.name}</h3>
              <p className="price-description">{p.description}</p>
              <div className="price-value">
                {i === 2 && <small>A partir de</small>}
                <span>
                  <b>R$</b> {p.price}
                </span>
                <small>no Pix</small>
              </div>
              <p className="installment">Ou {p.installment}.</p>
              <p>{p.payment}</p>
              <p className="price-details">{p.details}</p>
              <button
                className={
                  "button " + (i === 1 ? "button-navy" : "button-price")
                }
                onClick={() => onChoose(p.label)}
              >
                {p.button}
              </button>
            </article>
          ))}
        </div>
        <div className="choose-help reveal">
          <div>
            <h3>Não sabe qual faz sentido?</h3>
            <p>
              Responde o formulário que eu analiso seu negócio e te digo qual
              opção serve, mesmo que seja a mais barata.
            </p>
          </div>
          <button className="text-button" onClick={() => onChoose(helpOption)}>
            Me ajuda a escolher
          </button>
        </div>
      </div>
    </section>
  );
}
export function About({ full = false }: { full?: boolean }) {
  return (
    <section
      id="sobre"
      className={"about " + (full ? "about-page" : "")}
      aria-labelledby="about-title"
    >
      <div className="about-band section-dark" />
      <div className="wrap about-content">
        <Portrait circle priority={full} />
        {full ? (
          <h1 id="about-title" className="reveal">
            {aboutCopy.title}
          </h1>
        ) : (
          <h2 id="about-title" className="reveal">
            {aboutCopy.title}
          </h2>
        )}
        <span className="blue-rule" />
        <div className="about-text">
          <p className="lead-serif reveal">{aboutCopy.opening}</p>
          <p className="reveal">{aboutCopy.body}</p>
          {full && (
            <div className="about-approach">
              <h2 className="reveal">Meu jeito de trabalhar</h2>
              {aboutCopy.approach.map((text) => (
                <p className="reveal" key={text}>
                  {text}
                </p>
              ))}
            </div>
          )}
          <p className="about-location reveal">{aboutCopy.location}</p>
          {full ? (
            <div className="about-actions">
              <a className="button button-navy" href="/trabalhos">
                Ver trabalhos
              </a>
              <a className="button button-price" href="#contato">
                Quero meu site
              </a>
            </div>
          ) : (
            <p className="about-more">
              <a href="/sobre">Conheça melhor o Leandro</a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="duvidas" className="section faq-section">
      <div className="wrap faq-layout">
        <div>
          <p className="eyebrow ink-eyebrow reveal">Antes de começar</p>
          <h2 className="reveal">
            Dúvidas
            <br className="desktop-break" /> frequentes
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <article
              key={q}
              className={"faq-item " + (open === i ? "open" : "")}
            >
              <h3>
                <button
                  aria-expanded={open === i}
                  aria-controls={"faq-answer-" + i}
                  id={"faq-question-" + i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {q}
                  <span aria-hidden="true">{open === i ? "−" : "+"}</span>
                </button>
              </h3>
              <div
                className="faq-answer"
                id={"faq-answer-" + i}
                role="region"
                aria-labelledby={"faq-question-" + i}
                inert={open !== i}
              >
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
