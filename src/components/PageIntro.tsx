export function PageIntro({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="page-intro section-dark">
      <div className="wrap">
        <h1>{title}</h1>
        {description && <p className="lead-serif">{description}</p>}
      </div>
    </section>
  );
}
