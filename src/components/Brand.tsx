export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="brand"
      href="/"
      aria-label="Tessura. Página principal"
      onClick={onClick}
    >
      <img
        className="brand-logo"
        src="/images/logo-tessura-branca.png"
        alt="Tessura"
        width="1433"
        height="525"
      />
    </a>
  );
}
