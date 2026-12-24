import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { DetailHeader } from '../../components/DetailHeader';
import { Footer } from '../../components/Footer';
import { QuickDock } from '../../components/QuickDock';
import { services } from '../../lib/services';

export const metadata: Metadata = {
  title: 'Treatment Guides & Pest Control Services Across Chennai, Tamil Nadu & India',
  description:
    'Learn why termites, cockroaches, bed bugs, ants, rats, mosquitoes, bees, spiders, snakes, centipedes, and caterpillars appear, how Rajuu Pest Control Services treats them across every city and state, and what you can do.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Treatment Guides & Pest Control Services | Rajuu Pest Control Services',
    description:
      'Complete treatment guides for termites, cockroaches, bed bugs, ants, rats, mosquitoes, bees, spiders, snakes, centipedes, and caterpillars across Chennai, Tamil Nadu, and India.',
    url: '/services',
  },
};

export default function ServicesDirectoryPage() {
  return (
    <main className="detail-page">
      <DetailHeader showAllTreatments={false} />

      <section className="detail-hero">
        <div className="detail-hero-inner">
          <Link href="/#services" className="detail-back">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="detail-section-head dark" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span /> COMPLETE TREATMENT GUIDE
            </p>
            <h1>
              Treatment details, causes <em>&amp; what to do</em>
            </h1>
            <p style={{ maxWidth: 640 }}>
              Choose any service below to read why the pest problem occurs, how Rajuu
              Pest Control Services treats it, and practical steps you can take right away.
            </p>
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="service-grid">
          {services.map((s, i) => (
            <article className="service-card" key={s.slug}>
              <Link href={`/services/${s.slug}`} className="service-card-link">
                <div className="service-img">
                  <Image
                    src={s.image}
                    alt={s.title}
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
                    View treatment details <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <Footer fullLinks={false} />
      <QuickDock />
    </main>
  );
}
