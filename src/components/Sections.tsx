import { useState } from "react";
import {
  deliverables,
  faqs,
  helpOption,
  plans,
  processSteps,
  services,
} from "../data/site";
import { LineIcon } from "./Shared";
import { Portrait } from "./Hero";
export function Services() {
  return (
    <section id="servicos" className="section section-dark services">
      <div className="wrap">
        <div className="center-intro">
          <h2 className="reveal">O que eu faço por você</h2>
          <p className="lead-serif reveal">
            Você fala direto comigo, do primeiro rascunho à entrega.
            <br className="desktop-break" /> Sem robô, sem call center e sem
            você precisar aprender painel.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <article className="reveal" key={s.title}>
              <LineIcon type={s.icon} />
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Deliverables() {
  return (
    <section id="entrega" className="section deliverables">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow ink-eyebrow reveal">
            Do primeiro toque à conversa
          </p>
          <h2 className="reveal">O que você recebe</h2>
          <p className="lead-serif reveal">
            Não é só uma página bonita. É a estrutura para seu cliente
            <br className="desktop-break" /> entender seu negócio, confiar e
            chamar você.
          </p>
        </div>
        <div className="deliverable-grid">
          {deliverables.map(([title, body], i) => (
            <article
              className={
                "deliverable reveal " + (i === 4 ? "deliverable-wide" : "")
              }
              key={title}
            >
              <span className="item-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
        <aside className="more-block reveal">
          <h3>Quando seu negócio precisa de mais</h3>
          <p className="lead-serif">
            Loja para vender pelo site, calendário para mostrar data livre e
            ocupada, ou solicitação de agendamento que já chega pronta no seu
            WhatsApp. A gente vê junto o que faz sentido para o seu caso.
          </p>
        </aside>
      </div>
    </section>
  );
}
export function Process() {
  return (
    <section id="como-funciona" className="section section-dark process">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow reveal">Uma conversa de cada vez</p>
          <h2 className="reveal">Como funciona</h2>
        </div>
        <div className="process-grid">
          {processSteps.map(([title, body], i) => (
            <article className="process-step reveal" key={title}>
              <span className="step-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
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
export function About() {
  return (
    <section id="sobre" className="about">
      <div className="about-band section-dark" />
      <div className="wrap about-content">
        <Portrait circle />
        <h2 className="reveal">Prazer, eu sou o Leandro</h2>
        <span className="blue-rule" />
        <div className="about-text">
          <p className="lead-serif reveal">
            Trabalho com sites há 4 anos e atendo donos de negócio que precisam
            ser encontrados, passar confiança e receber cliente no WhatsApp.
          </p>
          <p className="reveal">
            Sou eu quem conversa com você, monta a demonstração, ajusta o que
            precisar e entrega o site no seu domínio. Sem robô e sem você falar
            com atendente que não conhece seu projeto.
          </p>
          <p className="about-location reveal">
            Base em Gaspar, Santa Catarina, atendendo online.
          </p>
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
