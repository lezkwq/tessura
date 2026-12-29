import { nav, site } from "../data/site";
import { SocialLinks } from "./Shared";
import { directLink } from "../lib/conversation";
import { track } from "../lib/analytics";
import { navigationHref } from "../data/routes";
export function Footer({
  onCookies,
  path = "/",
  option = "",
}: {
  onCookies: () => void;
  path?: string;
  option?: string;
}) {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/">
            <span className="brand-mark">T</span>
            <span>Leandro, da Tessura.</span>
          </a>
          <p>
            Sites para negócio local ser encontrado, passar confiança e receber
            cliente no WhatsApp.
          </p>
        </div>
        <nav aria-label="Links rápidos">
          <h2>Explore</h2>
          {[...nav, ["Formulário", "#contato"]].map(([label, href]) => (
            <a key={href} href={navigationHref(href, path, option)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="footer-contact">
          <h2>Vamos conversar</h2>
          <a
            className="footer-phone"
            href={directLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("clique_whatsapp")}
          >
            {site.phone}
          </a>
          <SocialLinks />
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} Leandro Rosa · Tessura · Gaspar, Santa
          Catarina.
        </p>
        <div>
          <a href="/privacidade">Privacidade</a>
          <a href="/cookies">Cookies</a>
          <button onClick={onCookies}>Preferências de cookies</button>
        </div>
      </div>
    </footer>
  );
}
