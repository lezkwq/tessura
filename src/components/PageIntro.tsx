export function PageIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro section-dark">
      <div className="wrap">
        <p className="eyebrow">Leandro, da Tessura.</p>
        <h1>{title}</h1>
        <p className="lead-serif">{description}</p>
      </div>
    </section>
  );
}
