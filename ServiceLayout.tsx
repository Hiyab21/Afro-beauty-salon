import type { ServiceCategory } from "../data/services";
import ServiceCard from "./ServiceCard";
import Gallery from "./Gallery";
import PageHero from "./PageHero";

export default function ServiceLayout({ category }: { category: ServiceCategory }) {
  return (
    <>
      <PageHero
        eyebrow={category.tagline}
        title={category.title}
        image={category.heroImage}
      />

      <section className="section section--intro">
        <div className="container service-intro">
          <p className="service-intro__text reveal">{category.description}</p>
        </div>
      </section>

      <section className="section section--tight service-prices">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Menu</span>
            <h2>Services &amp; Pricing</h2>
          </div>
          <div className="service-grid">
            {category.services.map((s) => (
              <ServiceCard key={s.name} service={s} slug={category.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight service-gallery">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Portfolio</span>
            <h2>Selected Work</h2>
          </div>
          <Gallery images={category.gallery} />
        </div>
      </section>
    </>
  );
}
