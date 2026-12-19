export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero__image scale-in">
        <img src={image} alt="" />
        <div className="page-hero__shade" />
      </div>
      <div className="container page-hero__content">
        {eyebrow && <span className="eyebrow page-hero__eyebrow fade-in">{eyebrow}</span>}
        <h1 className="page-hero__title fade-up">{title}</h1>
        {subtitle && <p className="page-hero__subtitle fade-up">{subtitle}</p>}
      </div>
    </section>
  );
}
