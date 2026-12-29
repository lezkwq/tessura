import { nav } from "../data/site";
import { SocialLinks, useModal } from "./Shared";
export function Header({
  open,
  setOpen,
  home,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  home: boolean;
}) {
  const ref = useModal(open, () => setOpen(false));
  const dest = (id: string) => (home ? "" : "/") + "#" + id;
  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a
            href="/"
            className="brand"
            aria-label="Leandro Rosa, Tessura. Página principal"
          >
            <span className="brand-mark">T</span>
            <span className="brand-name">
              LEANDRO ROSA<small>TESSURA</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {nav.map(([label, id]) => (
              <a href={dest(id)} key={id}>
                {label}
              </a>
            ))}
            <a className="nav-contact" href={dest("contato")}>
              Contato
            </a>
          </nav>
          <button
            className="menu-button"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
      {open && (
        <div
          ref={ref}
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div className="menu-top">
            <span className="brand-mark">T</span>
            <button className="close-button" onClick={() => setOpen(false)}>
              Fechar <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Menu de celular">
            {[...nav, ["Contato", "contato"]].map(([label, id]) => (
              <a key={id} href={dest(id)} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="menu-bottom">
            <SocialLinks />
            <div>
              <a href="/privacidade/">Privacidade</a>
              <a href="/cookies/">Cookies</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
