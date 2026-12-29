import { useEffect, useState } from "react";
import { setConsent } from "../lib/analytics";
export function CookieBanner({
  revision,
  hidden,
  onVisible,
}: {
  revision: number;
  hidden: boolean;
  onVisible: (v: boolean) => void;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem("tessura-consent");
    } catch {}
    setVisible(!choice);
    onVisible(!choice);
    setConsent(choice === "accepted");
  }, []);
  useEffect(() => {
    if (revision) {
      setVisible(true);
      onVisible(true);
    }
  }, [revision]);
  const choose = (value: boolean) => {
    try {
      localStorage.setItem("tessura-consent", value ? "accepted" : "rejected");
    } catch {}
    setConsent(value);
    setVisible(false);
    onVisible(false);
  };
  if (!visible || hidden) return null;
  return (
    <aside className="cookie-banner" aria-label="Preferências de cookies">
      <div>
        <strong>Seu site, sua escolha.</strong>
        <p>
          Cookies de medição só com sua permissão. Você pode recusar e continuar
          usando o site. <a href="/cookies/">Entenda os cookies</a>.
        </p>
      </div>
      <div className="cookie-actions">
        <button onClick={() => choose(true)}>Aceitar</button>
        <button onClick={() => choose(false)}>Recusar</button>
      </div>
    </aside>
  );
}
