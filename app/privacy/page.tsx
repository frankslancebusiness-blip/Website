import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DetailHeader } from '../../components/DetailHeader';
import { Footer } from '../../components/Footer';
import { QuickDock } from '../../components/QuickDock';
import { getSiteUrl, SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy and data handling practices for Rajuu Pest Control Services — how we collect, use, and protect inspection enquiry and customer review details.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: `Privacy Policy | ${SITE.name}`,
    description:
      'Learn how Rajuu Pest Control Services collects, uses, and protects your contact details, inspection enquiries, and customer reviews.',
    url: '/privacy',
  },
};

export default function PrivacyPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Privacy & Policies',
        item: `${siteUrl}/privacy`,
      },
    ],
  };

  return (
    <main className="detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <DetailHeader />

      <section className="detail-hero">
        <div className="detail-hero-inner">
          <Link href="/" className="detail-back">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <div className="detail-section-head dark" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              <span /> LAST UPDATED: DECEMBER 2026
            </p>
            <h1>Privacy &amp; Policies</h1>
            <p style={{ maxWidth: 680 }}>
              {SITE.name} respects your privacy. This Privacy Policy explains what
              information we collect when you use our website, request an inspection, or
              submit a customer review, and how we keep your details safe.
            </p>
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="legal-wrap">
          <article className="legal-card">
            <h2>1. Information We Collect</h2>
            <p>
              When you submit an inspection request or contact us through our website, we
              collect only the details you voluntarily provide:
            </p>
            <ul>
              <li>Full name, phone number, and email address.</li>
              <li>
                Property type, pest concern, preferred inspection date, and any notes
                you share.
              </li>
              <li>
                Property location details including state, city or area, and pincode.
              </li>
              <li>
                Customer review details (name, area/locality, service taken, star rating,
                and review message) if you choose to post feedback.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>2. How We Use Your Information</h2>
            <ul>
              <li>
                To review your pest concern, verify technician availability in your area,
                and contact you by phone, WhatsApp, or email.
              </li>
              <li>
                To schedule property inspections, share treatment recommendations and
                quotations, and arrange follow-up service visits.
              </li>
              <li>
                To display verified customer feedback you submit in the website reviews
                section.
              </li>
              <li>
                We do not sell, rent, or trade your personal contact details to third-party
                marketers or lead brokers.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>3. Inspection Enquiry &amp; Email Handling</h2>
            <p>
              Information submitted through our free inspection form is transmitted over
              encrypted HTTPS to our enquiry service and delivered directly to our
              official business email ({SITE.email}) so our team can respond promptly.
            </p>
          </article>

          <article className="legal-card">
            <h2>4. Customer Reviews Policy</h2>
            <ul>
              <li>
                Reviews submitted on our website should reflect genuine service
                experiences.
              </li>
              <li>
                Avoid sharing sensitive personal information (such as full house numbers,
                gate codes, or private financial details) inside public review text.
              </li>
              <li>
                We reserve the right to remove spam, abusive language, or off-topic
                submissions.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>5. Browser Storage &amp; External Links</h2>
            <ul>
              <li>
                Our website may use minimal local browser storage for visual display
                preferences (such as preview theme selection) without invasive advertising
                trackers.
              </li>
              <li>
                Links to WhatsApp, phone dialers, email apps, Instagram, and Facebook
                open external platforms governed by their own privacy policies.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>6. Service &amp; Safety Policy</h2>
            <ul>
              <li>
                Pest-control treatments are planned taking into consideration children,
                elderly residents, pets, and sensitive household areas.
              </li>
              <li>
                Technicians communicate clear preparation, ventilation, and re-entry
                guidance before and after service.
              </li>
              <li>
                All bookings and treatment warranties are also governed by our{' '}
                <Link href="/terms" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                  Terms &amp; Conditions
                </Link>
                .
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>7. Data Retention &amp; Correction Requests</h2>
            <p>
              We retain enquiry and service records only as long as reasonably required to
              provide pest-control services, follow-up support, or warranty assistance.
              You may request updates or deletion of your contact information or a
              submitted review at any time by emailing {SITE.email} or calling{' '}
              {SITE.phoneDisplay}.
            </p>
          </article>

          <article className="legal-card">
            <h2>8. Contact Us</h2>
            <p>
              For privacy questions, data correction requests, or policy enquiries,
              please contact:
            </p>
            <p>
              <strong>{SITE.name}</strong>
              <br />
              Location: {SITE.address}
              <br />
              Phone: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              <br />
              Email: <a href={SITE.emailHref}>{SITE.email}</a>
            </p>
          </article>
        </div>
      </section>

      <section className="detail-cta">
        <div>
          <p className="eyebrow light">
            <span /> SAFE &amp; TRANSPARENT SERVICE
          </p>
          <h2>
            Ready to book your <em>free inspection</em>
          </h2>
          <p>
            {SITE.address} · {SITE.hours}
          </p>
        </div>
        <div className="detail-cta-actions">
          <Link href="/#contact" className="button button-lime">
            Request free inspection <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <Footer fullLinks={false} />
      <QuickDock />
    </main>
  );
}
