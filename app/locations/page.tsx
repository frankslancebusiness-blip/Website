import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { DetailHeader } from '../../components/DetailHeader';
import { Footer } from '../../components/Footer';
import { QuickDock } from '../../components/QuickDock';
import { LOCATION_SERVICE_GROUPS } from '../../lib/locations';
import { getSiteUrl, SERVICE_AREAS, SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Pest Control Services Across India | Locations',
  description:
    'Reliable termite, cockroach, bed bug, ant, rat & rodent, mosquito, bee removal, spider, snake removal, centipede, caterpillar, and weed control across Chennai, Bangalore, Hyderabad, Coimbatore, Mumbai, Delhi, Pune, Kochi, Hosur, and Madurai.',
  keywords: [
    'pest control Chennai Bangalore Hyderabad Coimbatore',
    'termite cockroach bed bug ant rat mosquito control India',
    'bee removal spider snake centipede caterpillar control Chennai',
    ...SERVICE_AREAS.map((area) => `pest control ${area}`),
  ],
  alternates: {
    canonical: '/locations',
  },
  openGraph: {
    title: `Pest Control Services Across India | ${SITE.name}`,
    description:
      'Termite, cockroach, bed bug, ant, rat, mosquito, bee, spider, snake, centipede, caterpillar, weed, and commercial pest control across major Indian cities.',
    url: '/locations',
  },
};

export default function LocationsPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Locations',
        item: `${siteUrl}/locations`,
      },
    ],
  };

  const locationServicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.name,
    url: `${siteUrl}/locations`,
    telephone: '+91-9791032252',
    email: SITE.email,
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'State', name: 'Tamil Nadu' },
      ...SERVICE_AREAS.map((area) => ({
        '@type': 'Place',
        name: area,
      })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pest Control Services by City',
      itemListElement: LOCATION_SERVICE_GROUPS.map((group) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: group.title,
          url: group.serviceSlug
            ? `${siteUrl}/services/${group.serviceSlug}`
            : `${siteUrl}/locations#${group.id}`,
        },
      })),
    },
  };

  return (
    <main className="detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationServicesSchema) }}
      />
      <DetailHeader />

      <section className="detail-hero">
        <div className="detail-hero-inner">
          <Link href="/#locations" className="detail-back">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="detail-section-head dark" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span /> SERVICE LOCATIONS
            </p>
            <h1>Pest Control Services Across India</h1>
            <p style={{ maxWidth: 680 }}>
              Reliable pest management solutions for homes, businesses and industries
              across multiple locations. Select any service and city below to request
              an inspection.
            </p>
          </div>

          <div className="detail-tabs" aria-label="Jump to service category">
            {LOCATION_SERVICE_GROUPS.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="detail-tab">
                <span>{group.num}</span>
                {group.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="loc-directory">
          {LOCATION_SERVICE_GROUPS.map((group) => (
            <article className="loc-group-card" id={group.id} key={group.id}>
              <div className="loc-group-head">
                <div>
                  <span className="loc-group-num">{group.num}</span>
                  <h2>{group.title}</h2>
                </div>
                {group.serviceSlug && (
                  <Link
                    href={`/services/${group.serviceSlug}`}
                    className="text-link"
                  >
                    Treatment guide <ArrowRight size={15} />
                  </Link>
                )}
              </div>

              <ul className="loc-city-list">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={`/?pest=${encodeURIComponent(
                        group.pestOption
                      )}&location=${encodeURIComponent(item.city)}#contact`}
                    >
                      <MapPin size={14} />
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-cta">
        <div>
          <p className="eyebrow light">
            <span /> BOOK IN YOUR CITY
          </p>
          <h2>
            Need pest control in <em>another town or city</em>
          </h2>
          <p>
            Headquartered in Mugappair West, Chennai · {SITE.hours}
          </p>
        </div>
        <div className="detail-cta-actions">
          <Link href="/#contact" className="button button-lime">
            Request free inspection <ArrowRight size={17} />
          </Link>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="button button-outline-light"
          >
            WhatsApp {SITE.phoneDisplay} <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <Footer fullLinks={false} />
      <QuickDock />
    </main>
  );
}
