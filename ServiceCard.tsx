import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import type { ServiceItem } from "../data/services";

export default function ServiceCard({
  service,
  slug,
}: {
  service: ServiceItem;
  slug: string;
}) {
  return (
    <article className="service-card reveal">
      <div className="service-card__body">
        <div className="service-card__head">
          <h3 className="service-card__name">{service.name}</h3>
          <span className="service-card__price">{service.price}</span>
        </div>
        <p className="service-card__desc">{service.description}</p>
        <div className="service-card__meta">
          <span className="service-card__duration">
            <Clock size={14} />
            {service.duration}
          </span>
        </div>
      </div>
      <Link
        to="/contact#book"
        className="service-card__link"
        state={{ preselectedService: `${slug} — ${service.name}` }}
      >
        Book this <ArrowRight size={14} />
      </Link>
    </article>
  );
}
