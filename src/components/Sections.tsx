import { useState } from "react";
import { faqs, helpOption, plans, processSteps } from "../data/site";
import { deliverySummary, aboutCopy } from "../data/summary";
import { LineIcon } from "./Shared";
import { Portrait } from "./Hero";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section how-it-works">
      <div className="wrap">
        <h2 className="reveal">Como funciona</h2>
        <ol className="process-steps">
          {processSteps.map(([title, text], i) => (
            <li className="process-step reveal" key={title}>
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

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
      </div>
    </section>
  );
}

export function Pricing({ onChoose }: { onChoose: (v: string) => void }) {
  return (
    <section id="precos" className="section pricing">
      <div className="wrap">
        <div className="section-intro">
          <h2 className="reveal">Investimento</h2>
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
            <h3>Não sabe qual escolher?</h3>
            <p>
              Me conta como seu negócio vende hoje. Eu indico a opção que faz
              sentido, mesmo que seja a mais barata.
            </p>
          </div>
          <button
            className="button button-navy"
            onClick={() => onChoose(helpOption)}
          >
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
        <h1 id="about-title" className="reveal">
          {aboutCopy.title}
        </h1>
        <span className="blue-rule" />
        <div className="about-text">
          <p className="lead-serif reveal">{aboutCopy.opening}</p>
          <p className="reveal">{aboutCopy.body}</p>
          <ul className="about-principles" aria-label="Meu jeito de trabalhar">
            {aboutCopy.principles.map((text) => (
              <li className="reveal" key={text}>
                {text}
              </li>
            ))}
          </ul>
          {full && (
            <section
              className="about-symbol reveal"
              aria-labelledby="about-symbol-title"
            >
              <img
                src={aboutCopy.symbol.image}
                alt={aboutCopy.symbol.alt}
                width="800"
                height="800"
                loading="lazy"
              />
              <div>
                <h2 id="about-symbol-title">{aboutCopy.symbol.title}</h2>
                <p>{aboutCopy.symbol.text}</p>
              </div>
            </section>
          )}
          <div className="about-approach">
            <h2 className="reveal">Meu jeito de trabalhar</h2>
            {aboutCopy.approach.map((text) => (
              <p className="reveal" key={text}>
                {text}
              </p>
            ))}
          </div>
          <div className="about-services">
            <h2 className="reveal">O que eu faço</h2>
            <div className="about-service-grid">
              {aboutCopy.services.map(([title, text]) => (
                <article className="reveal" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
          <p className="about-location reveal">{aboutCopy.location}</p>
          <div className="about-actions">
            <a className="button button-price" href="/trabalhos">
              Ver trabalhos
            </a>
            <a className="button button-navy" href="/#contato">
              Quero meu site
            </a>
          </div>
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
