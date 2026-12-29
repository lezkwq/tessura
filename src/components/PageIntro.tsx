export function PageIntro({ title }: { title: string }) {
  return (
    <section className="page-intro section-dark">
      <div className="wrap">
        <h1>{title}</h1>
      </div>
    </section>
  );
}
