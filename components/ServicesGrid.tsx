import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { services } from '../lib/services';

export function ServicesGrid() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article className="service-card" key={s.slug}>
          <Link href={`/services/${s.slug}`} className="service-card-link">
            <div className="service-img">
              <Image
                src={s.image}
                alt={`${s.title} service in Chennai by Rajuu Pest Control Services`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                priority={i < 3}
              />
              <span className="service-num">{s.num}</span>
              <span className="service-img-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </div>
            <div className="service-text">
              <div className="service-badges">
                <span className="service-cat">{s.category}</span>
                {s.warrantyBadge && (
                  <span className="service-warranty">
                    <Award size={12} /> {s.warrantyBadge}
                  </span>
                )}
              </div>
              <h3>{s.title}</h3>
              <p>{s.shortDesc}</p>
              <span className="text-link">
                Learn more <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
