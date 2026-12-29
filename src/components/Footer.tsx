import { nav } from "../data/site";
import { SocialLinks } from "./Shared";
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
        </div>
        <nav className="footer-links" aria-label="Links rápidos">
          <h2>Explore</h2>
          <div>
            {[...nav, ["Formulário", "#contato"]].map(([label, href]) => (
              <a key={href} href={navigationHref(href, path, option)}>
                {label}
              </a>
            ))}
          </div>
        </nav>
        <div className="footer-contact">
          <h2>Vamos conversar</h2>
          <SocialLinks />
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>
          © {new Date().getFullYear()} Leandro Rosa · Tessura · Gaspar, Santa
          Catarina.
        </p>
        <div className="footer-legal">
          <a href="/privacidade">Privacidade</a>
          <a href="/cookies">Cookies</a>
          <button onClick={onCookies}>Preferências de cookies</button>
        </div>
      </div>
    </footer>
  );
}
