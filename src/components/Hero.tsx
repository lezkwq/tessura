import { useEffect, useRef } from "react";
export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      active = false,
      t = 0,
      w = 0,
      h = 0;
    const points = Array.from({ length: 23 }, (_, i) => ({
      x: ((i * 139 + 43) % 997) / 997,
      y: ((i * 173 + 131) % 701) / 701,
      p: i * 1.7,
    }));
    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = w * devicePixelRatio;
      c.height = h * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const ps = points.map((p) => ({
        x: p.x * w + Math.sin(t / 180 + p.p) * 17,
        y: p.y * h + Math.cos(t / 210 + p.p) * 17,
      }));
      ctx.lineWidth = 0.8;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const a = ps[i],
            b = ps[j],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 300) {
            ctx.strokeStyle = `rgba(100,178,252,${0.18 * (1 - d / 300)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(100,178,252,.22)";
        ctx.beginPath();
        ctx.arc(ps[i].x, ps[i].y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      t++;
      if (active && !document.hidden && !media.matches)
        frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (active && !document.hidden && !media.matches) draw();
      else ctx.clearRect(0, 0, w, h);
    };
    const obs = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      sync();
    });
    obs.observe(c);
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, []);
  return <canvas ref={ref} className="network" aria-hidden="true" />;
}
export function Portrait({
  circle = false,
  priority = false,
}: {
  circle?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={"portrait " + (circle ? "portrait-circle" : "")}>
      <img
        src="/images/leandro.jpg"
        width="640"
        height="640"
        alt="Leandro Rosa, da Tessura"
        loading={circle && !priority ? "lazy" : "eager"}
        fetchPriority={circle && !priority ? "auto" : "high"}
      />
    </div>
  );
}
export function Hero() {
  return (
    <section className="hero section-dark" aria-labelledby="hero-title">
      <Network />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Leandro, da Tessura.</p>
          <h1 id="hero-title">
            Eu monto o site do seu negócio. <span>Você só paga se gostar.</span>
          </h1>
          <p className="lead-serif hero-support">
            Trabalho com sites há 4 anos para negócios locais. Monto a
            demonstração com suas fotos e seus dados reais, feita primeiro para
            o celular e pronta para seu cliente chamar você no WhatsApp.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#contato">
              Quero meu site
            </a>
            <a className="button button-outline" href="/trabalhos">
              Ver trabalhos
            </a>
          </div>
          <p className="trust-line">
            Demonstração antes de pagar. Sem mensalidade de hospedagem. Domínio
            no seu nome.
          </p>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
