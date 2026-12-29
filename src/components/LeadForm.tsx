import { useEffect, useRef, useState } from "react";
import {
  helpOption,
  investmentOptions,
  plans,
  questions,
  situationOptions,
  site,
} from "../data/site";
import { directLink, formLink } from "../lib/conversation";
import { track } from "../lib/analytics";
export function LeadForm({
  selection,
}: {
  selection: { value: string; key: number } | null;
}) {
  const [answers, setAnswers] = useState<string[]>(["", "", "", "", "", ""]);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null),
    title = useRef<HTMLHeadingElement>(null),
    engaged = useRef(false),
    timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (selection) {
      setAnswers((a) => a.map((v, i) => (i === 3 ? selection.value : v)));
      engaged.current = true;
      if (step >= 6) setStep(0);
    }
  }, [selection]);
  useEffect(() => {
    if (engaged.current) {
      if (step < 3) input.current?.focus({ preventScroll: true });
      else title.current?.focus({ preventScroll: true });
    }
  }, [step]);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const next = () => {
    if (!answers[step]?.trim() && step < 3) {
      setError("Me conta essa informação para continuar.");
      return;
    }
    engaged.current = true;
    setError("");
    setStep((s) => (s === 2 && answers[3] ? 4 : s + 1));
  };
  const choose = (v: string) => {
    if (busy) return;
    engaged.current = true;
    setAnswers((a) => a.map((old, i) => (i === step ? v : old)));
    setBusy(true);
    timer.current = setTimeout(() => {
      setStep((s) => s + 1);
      setBusy(false);
    }, 180);
  };
  const back = () => {
    if (timer.current) clearTimeout(timer.current);
    setBusy(false);
    setError("");
    engaged.current = true;
    setStep((s) => Math.max(0, s - 1));
  };
  const options =
    step === 3
      ? [...plans.map((p) => p.label), helpOption]
      : step === 4
        ? situationOptions
        : investmentOptions;
  const declined = step === 6 && answers[5] === investmentOptions[2];
  return (
    <section id="contato" className="section section-dark contact-section">
      <div className="wrap contact-layout">
        <div className="contact-intro">
          <p className="eyebrow reveal">Direto comigo, do começo ao fim</p>
          <h2 className="reveal">
            Vamos montar
            <br className="desktop-break" /> o seu?
          </h2>
          <p className="lead-serif reveal">
            Responde uma pergunta por vez. No fim, eu recebo tudo organizado no
            meu WhatsApp e te respondo pessoalmente.
          </p>
          <a
            className="direct-contact"
            href={directLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("clique_whatsapp")}
          >
            Prefiro falar direto no WhatsApp
          </a>
          <p className="contact-note">{site.phone} · Atendimento humano</p>
        </div>
        <div className="lead-form" aria-label="Conte sobre o seu negócio">
          <div
            className="form-progress"
            role="progressbar"
            aria-label="Progresso do formulário"
            aria-valuemin={0}
            aria-valuemax={6}
            aria-valuenow={Math.min(step + 1, 6)}
          >
            <span style={{ width: (Math.min(step + 1, 6) / 6) * 100 + "%" }} />
          </div>
          <div className="form-content">
            <div className="form-top">
              <button
                className="form-back"
                onClick={back}
                disabled={step === 0}
              >
                ← Voltar
              </button>
              <span>
                {step < 6
                  ? `Pergunta ${step + 1} de 6`
                  : declined
                    ? "Tudo bem."
                    : "Vamos conversar."}
              </span>
            </div>
            {step < 6 ? (
              <form
                key={step}
                className="question-panel"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step < 3) next();
                }}
                noValidate
              >
                <h3 ref={title} tabIndex={-1} id="question-title">
                  {questions[step]}
                </h3>
                {step < 3 ? (
                  <>
                    <label className="sr-only" htmlFor="lead-input">
                      {questions[step]}
                    </label>
                    <input
                      ref={input}
                      id="lead-input"
                      name={["name", "organization", "address-level2"][step]}
                      autoComplete={
                        ["given-name", "organization", "address-level2"][step]
                      }
                      type="text"
                      maxLength={120}
                      value={answers[step]}
                      onChange={(e) => {
                        setAnswers((a) =>
                          a.map((v, i) => (i === step ? e.target.value : v)),
                        );
                        setError("");
                      }}
                      placeholder={
                        ["Seu nome", "Nome do negócio", "Cidade e estado"][step]
                      }
                      aria-describedby={error ? "field-error" : undefined}
                      aria-invalid={!!error}
                      required
                    />
                    <p className="field-error" id="field-error" role="status">
                      {error}
                    </p>
                    <button
                      type="submit"
                      className="button button-navy form-continue"
                      disabled={!answers[step].trim()}
                    >
                      Continuar
                    </button>
                  </>
                ) : (
                  <div className="option-list" aria-labelledby="question-title">
                    {options.map((v) => (
                      <button
                        type="button"
                        key={v}
                        className={
                          "option-button " +
                          (answers[step] === v ? "selected" : "")
                        }
                        aria-pressed={answers[step] === v}
                        disabled={busy}
                        onClick={() => choose(v)}
                      >
                        {v}
                        <span className="option-dot" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </form>
            ) : declined ? (
              <div className="question-panel end-panel">
                <p className="eyebrow ink-eyebrow">No seu tempo</p>
                <h3 ref={title} tabIndex={-1}>
                  Obrigado pela conversa, {answers[0]}.
                </h3>
                <p>
                  Quando fizer sentido para o seu negócio, estou por aqui.
                  Enquanto isso, acompanhe a Tessura no Instagram.
                </p>
                <a
                  className="button button-navy"
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acompanhar tessura.studio
                </a>
                <button className="text-button" onClick={back}>
                  Quero mudar minha resposta
                </button>
              </div>
            ) : (
              <div className="question-panel summary-panel">
                <h3 ref={title} tabIndex={-1}>
                  Tudo pronto, {answers[0]}.
                </h3>
                <p>Confira o que vai chegar para mim:</p>
                <dl>
                  {[
                    "Nome",
                    "Negócio",
                    "Cidade",
                    "O que procura",
                    "Na internet hoje",
                    "Investimento",
                  ].map((label, i) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{answers[i]}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  className="button button-navy send-whatsapp"
                  href={formLink(answers)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("conclusao_formulario");
                    track("clique_whatsapp");
                  }}
                >
                  Enviar para o WhatsApp do Leandro
                </a>
                <p className="form-small">
                  O WhatsApp abre com a mensagem pronta. Você confere e envia
                  por lá.
                </p>
              </div>
            )}
            <p className="form-privacy">
              Suas respostas ficam só nesta página. Elas só chegam ao Leandro se
              você enviar a mensagem no WhatsApp.{" "}
              <a href="/privacidade/">Privacidade</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
