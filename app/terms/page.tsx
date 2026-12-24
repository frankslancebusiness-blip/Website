import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DetailHeader } from '../../components/DetailHeader';
import { Footer } from '../../components/Footer';
import { QuickDock } from '../../components/QuickDock';
import { getSiteUrl, SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for accessing the Rajuu Pest Control Services website, requesting an inspection, or booking pest-control services.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: `Terms & Conditions | ${SITE.name}`,
    description:
      'Service terms, safety guidance, pricing, follow-up, and booking conditions for Rajuu Pest Control Services.',
    url: '/terms',
  },
};

export default function TermsPage() {
  const siteUrl = getSiteUrl();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Terms & Conditions',
        item: `${siteUrl}/terms`,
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
            <h1>Terms &amp; Conditions</h1>
            <p style={{ maxWidth: 680 }}>
              Welcome to {SITE.name}. By accessing our website, requesting an inspection,
              or booking our pest-control services, you agree to the following Terms and
              Conditions.
            </p>
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="legal-wrap">
          <article className="legal-card">
            <h2>1. Services</h2>
            <p>
              {SITE.name} provides residential, commercial and industrial pest
              management solutions, including termite control, cockroach control, rodent
              control, mosquito control, bed bug treatment, weed control and other pest
              management services.
            </p>
            <p>
              All services are subject to availability, property inspection and the
              nature of the pest infestation.
            </p>
          </article>

          <article className="legal-card">
            <h2>2. Inspection and Service Assessment</h2>
            <ul>
              <li>
                Customers must provide accurate information about their property and
                pest-related concerns.
              </li>
              <li>
                Service recommendations will be based on the inspection and assessment.
              </li>
              <li>
                Treatment requirements and pricing may vary depending on property size,
                infestation severity and treatment method.
              </li>
              <li>Additional treatments may be recommended when necessary.</li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>3. Customer Responsibilities</h2>
            <p>Customers are responsible for:</p>
            <ul>
              <li>Providing accurate contact and property information.</li>
              <li>
                Informing technicians about children, elderly residents, pets and
                individuals who may require additional precautions.
              </li>
              <li>Following all preparation instructions before treatment.</li>
              <li>
                Following the technician&apos;s safety instructions during and after
                treatment.
              </li>
              <li>
                Providing access to the areas requiring inspection or treatment.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>4. Chemical Treatment and Safety</h2>
            <ul>
              <li>
                Pest-control products will be selected and applied according to
                applicable product instructions and safety requirements.
              </li>
              <li>
                Customers must follow all precautions communicated by our technicians.
              </li>
              <li>
                Children, pets and other occupants may need to stay away from treated
                areas for the specified period.
              </li>
              <li>
                Re-entry instructions and ventilation requirements will depend on the
                treatment and products used.
              </li>
              <li>
                No pest-control treatment can guarantee zero risk or permanent
                elimination of every pest.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>5. Pricing and Payments</h2>
            <ul>
              <li>Service charges will be communicated before treatment begins.</li>
              <li>
                Prices may vary depending on the type of service, property size and
                infestation level.
              </li>
              <li>
                Any additional charges must be communicated to the customer before
                additional work is undertaken.
              </li>
              <li>Payments must be made through the agreed payment methods.</li>
              <li>
                Applicable taxes and other charges will be communicated where relevant.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>6. Service Guarantee and Follow-Up</h2>
            <ul>
              <li>
                Any service warranty or follow-up commitment will be communicated
                separately before booking.
              </li>
              <li>
                The duration and conditions of coverage may differ depending on the
                treatment.
              </li>
              <li>Follow-up visits will be subject to the agreed service terms.</li>
              <li>
                Pest recurrence may depend on environmental conditions, property
                maintenance and other external factors.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>7. Cancellation and Rescheduling</h2>
            <ul>
              <li>
                Customers should inform us in advance if they wish to cancel or
                reschedule an appointment.
              </li>
              <li>
                Rescheduling is subject to technician and appointment availability.
              </li>
              <li>
                Any applicable cancellation or refund conditions will be communicated
                before confirmation.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>8. Service Limitations</h2>
            <ul>
              <li>
                Pest-control results may vary depending on infestation severity and
                environmental conditions.
              </li>
              <li>We cannot guarantee that pests will never return.</li>
              <li>
                Certain structural repairs, sanitation work and property modifications
                may be outside the scope of our services.
              </li>
              <li>Customers will be informed if additional work is required.</li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>9. Website Information</h2>
            <p>
              We make reasonable efforts to keep the information on our website accurate
              and updated. However, service availability, pricing and treatment
              recommendations may change.
            </p>
            <p>
              Website images and descriptions are illustrative and may not represent
              every treatment or service situation.
            </p>
          </article>

          <article className="legal-card">
            <h2>10. Privacy and Customer Information</h2>
            <p>
              Customer information collected through our website, enquiry forms and
              booking process will be handled according to our Privacy Policy and
              applicable data protection laws.
            </p>
          </article>

          <article className="legal-card">
            <h2>11. Limitation of Liability</h2>
            <p>
              To the extent permitted by applicable law, {SITE.name} shall not be
              responsible for losses arising from circumstances beyond its reasonable
              control or from a customer&apos;s failure to follow communicated treatment
              and safety instructions.
            </p>
            <p>
              Nothing in these terms excludes liability that cannot legally be excluded
              under applicable law.
            </p>
          </article>

          <article className="legal-card">
            <h2>12. Changes to Terms</h2>
            <p>
              {SITE.name} reserves the right to update these Terms and Conditions when
              necessary. Updated terms will be published on this page with a revised
              date.
            </p>
          </article>

          <article className="legal-card">
            <h2>13. Contact Information</h2>
            <p>
              For questions regarding these Terms and Conditions, service bookings or
              customer support, please contact:
            </p>
            <p>
              <strong>{SITE.name}</strong>
              <br />
              Location: Mugappair West, Chennai, Tamil Nadu.
              <br />
              Phone: <a href={SITE.phoneHref}>9791032252</a>
              <br />
              Email: <a href={SITE.emailHref}>{SITE.email}</a>
            </p>
          </article>

          <article className="legal-card">
            <h2>14. Acceptance of Terms</h2>
            <p>
              By submitting an enquiry or booking a service through our website,
              customers acknowledge that they have read and understood these Terms and
              Conditions.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link href="/#contact" className="button button-dark">
                Request free inspection <ArrowRight size={16} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <Footer fullLinks={false} />
      <QuickDock />
    </main>
  );
}
