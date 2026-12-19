import { useState } from "react";
import { X } from "lucide-react";

export default function Gallery({ images }: { images: string[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button
            key={src}
            className="gallery__item reveal"
            style={{ transitionDelay: `${(i % 3) * 80}ms` }}
            onClick={() => setActive(src)}
            aria-label={`Open image ${i + 1}`}
          >
            <img src={src} alt={`Salon work ${i + 1}`} loading="lazy" />
            <span className="gallery__overlay" />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="lightbox"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button className="lightbox__close" aria-label="Close image">
            <X size={24} />
          </button>
          <img src={active} alt="Enlarged salon work" />
        </div>
      )}
    </>
  );
}
