import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { DetailHeader } from '../../../components/DetailHeader';
import { Footer } from '../../../components/Footer';
import { QuickDock } from '../../../components/QuickDock';
import { getServiceBySlug, services } from '../../../lib/services';
import { getSiteUrl, SERVICE_AREAS, SITE } from '../../../lib/site';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Treatment Details' };
  const path = `/services/${service.slug}`;
  return {
    title: `${service.title} — Causes, Treatment & Prevention`,
    description: service.overview,
    keywords: [
      service.title,
      `${service.title} Chennai`,
      `${service.title} Mugappair West`,
      `${service.title} Tamil Nadu`,
      `${service.title} India`,
      `${service.title} Bangalore Hyderabad Coimbatore Madurai Hosur`,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${service.title} | ${SITE.name}`,
      description: service.overview,
      url: path,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const waHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I'd like to enquire about ${service.title}.`
  )}`;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/${service.slug}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.overview,
    url: pageUrl,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE.name,
      telephone: '+91-9791032252',
      email: SITE.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'No. 7/404, Mugappair West',
        addressLocality: 'Chennai',
        addressRegion: 'TN',
        postalCode: '600037',
        addressCountry: 'IN',
      },
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'State', name: 'Tamil Nadu' },
      ...SERVICE_AREAS.map((area) => ({
        '@type': 'Place',
        name: area,
      })),
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
    ],
  };

  return (
    <main className="detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <DetailHeader />

      <section className="detail-hero">
        <div className="detail-hero-inner">
          <Link href="/#services" className="detail-back">
            <ArrowLeft size={16} /> Back to services
          </Link>
          <div className="detail-hero-grid">
            <div className="detail-hero-copy">
              <p className="eyebrow">
                <span /> {service.num} · TREATMENT GUIDE
              </p>
              <h1>{service.title}</h1>
              {service.warrantyBadge && (
                <div className="detail-warranty-pill">
                  <Award size={15} /> {service.warrantyBadge} — Exclusive to Termite
                  Control
                </div>
              )}
              <p className="detail-overview">{service.overview}</p>
              <div className="detail-hero-actions">
                <Link href="/#contact" className="button button-dark">
                  Book free inspection <ArrowRight size={17} />
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-lime"
                >
                  WhatsApp our team <ArrowUpRight size={17} />
                </a>
                <a href={SITE.phoneHref} className="text-link detail-call">
                  <Phone size={15} /> {SITE.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="detail-hero-photo">
              <img src={service.image} alt={service.title} />
              <span className="service-num">{service.num}</span>
            </div>
          </div>

          <div className="detail-tabs" aria-label="Switch treatment guide">
            {services.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className={`detail-tab ${item.slug === service.slug ? 'active' : ''}`}
              >
                <span>{item.num}</span>
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-two-col">
          <article className="detail-box">
            <div className="detail-box-head">
              <AlertCircle size={20} />
              <div>
                <small>ROOT CAUSES</small>
                <h2>Why it comes</h2>
              </div>
            </div>
            <ul className="detail-list">
              {service.whyItComes.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </article>

          <article className="detail-box">
            <div className="detail-box-head">
              <ClipboardList size={20} />
              <div>
                <small>EARLY INDICATORS</small>
                <h2>Common signs to look for</h2>
              </div>
            </div>
            <ul className="detail-list">
              {service.signs.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="detail-treatment">
        <div className="detail-section-head">
          <p className="eyebrow light">
            <span /> STEP-BY-STEP PROCESS
          </p>
          <h2>
            Treatment <em>details</em>
          </h2>
          <p>
            How our team from Mugappair West, Chennai inspects, treats, and protects
            homes &amp; commercial spaces for {service.title.toLowerCase()} across all
            cities and states.
          </p>
        </div>
        <div className="detail-steps-grid">
          {service.treatmentDetails.map((item) => (
            <div className="detail-step-card" key={item.step}>
              <span>{item.step}</span>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-section-head dark">
          <p className="eyebrow">
            <span /> ACTION &amp; PREVENTION GUIDE
          </p>
          <h2>
            What <em>to do</em>
          </h2>
        </div>
        <div className="detail-two-col">
          {service.whatToDo.map((group) => (
            <article className="detail-box accent" key={group.title}>
              <div className="detail-box-head">
                <CheckCircle2 size={20} />
                <div>
                  <small>RECOMMENDED STEPS</small>
                  <h3>{group.title}</h3>
                </div>
              </div>
              <ul className="detail-list">
                {group.items.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-cta">
        <div>
          <p className="eyebrow light">
            <span /> READY FOR AN INSPECTION?
          </p>
          <h2>
            Need help with <em>{service.title.toLowerCase()}?</em>
          </h2>
          <p>
            {service.warrantyBadge
              ? `${service.warrantyBadge} on Termite Control across Mugappair West, Chennai, Tamil Nadu & all locations in India · ${SITE.hours}`
              : `Professional pest management across Mugappair West, Chennai, Tamil Nadu & all locations in India · ${SITE.hours}`}
          </p>
        </div>
        <div className="detail-cta-actions">
          <Link href="/#contact" className="button button-lime">
            Request free inspection <ArrowRight size={17} />
          </Link>
          <a href={SITE.phoneHref} className="button button-outline-light">
            <ShieldCheck size={17} /> Call {SITE.phoneDisplay}
          </a>
        </div>
      </section>

      <Footer fullLinks={false} />
      <QuickDock />
    </main>
  );
}
