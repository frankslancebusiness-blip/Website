import type { Metadata } from 'next';
import { ArrowRight, Award, Check, House, ShieldCheck } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { HomeHeader } from '../components/HomeHeader';
import { LocationsSection } from '../components/LocationsSection';
import { QuickDock } from '../components/QuickDock';
import { ReviewsSection } from '../components/ReviewsSection';
import { ServicesGrid } from '../components/ServicesGrid';
import { services } from '../lib/services';
import {
  FAQS,
  getSiteUrl,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICE_AREAS,
  SITE,
  SOCIAL_LINKS,
  WHY_ITEMS,
} from '../lib/site';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  const siteUrl = getSiteUrl();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#business`,
    name: SITE.name,
    slogan: SITE.slogan,
    description:
      'Residential, commercial, and industrial pest control services in Mugappair West, Chennai, Tamil Nadu, and across India — safe for children, elderly residents, and pets, covering termite control with 3-year warranty, cockroaches, bed bugs, mosquitoes, rodents, ants, bees, spiders, snakes, centipedes, caterpillars, and pre/post-construction anti-termite treatment.',
    url: siteUrl,
    telephone: '+91-9791032252',
    email: SITE.email,
    image: `${siteUrl}/images/about-office.jpg`,
    logo: `${siteUrl}/images/logo.png`,
    sameAs: [SOCIAL_LINKS[0].href, SOCIAL_LINKS[1].href],
    knowsAbout: [
      'Termite Control',
      'Cockroach Control',
      'Bed Bug Treatment',
      'Mosquito Control',
      'Rodent Control',
      'Rat Control',
      'Ant Control',
      'Bee Removal & Hive Control',
      'Centipede Control',
      'Caterpillar Control',
      'Pre-Construction Anti-Termite Treatment',
      'Post-Construction Anti-Termite Care',
      'Commercial Pest Management',
      'General Pest Management',
      'Snake Removal Services',
      'Spider Control Services',
      'Weed Control Services',
      '3-Year Warranty Termite Control',
      'Child and Elderly Safe Pest Control',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 7/404, Mugappair West',
      addressLocality: 'Chennai',
      addressRegion: 'TN',
      postalCode: '600037',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'State', name: 'Tamil Nadu' },
      ...SERVICE_AREAS.map((area) => ({
        '@type': 'Place',
        name: area,
      })),
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pest Control Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.shortDesc,
          url: `${siteUrl}/services/${s.slug}`,
        },
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <HomeHeader />
      <HeroSection />

      <section id="about" className="about section-pad">
        <div className="about-image">
          <img
            src="/images/about-office.jpg"
            alt={`${SITE.name} office in Mugappair West, Chennai`}
          />
        </div>
        <div className="about-content">
          <p className="eyebrow">
            <span /> About us
          </p>
          <h2>
            Your safety is our priority
            <br />
            Your space is <em>our responsibility</em>
          </h2>
          <p className="body-copy">
            At {SITE.name}, we believe every home and workplace deserves a clean, safe,
            and pest-free environment. Based in Mugappair West, Chennai, we provide
            reliable residential and commercial pest control solutions tailored to your
            needs.
          </p>
          <p className="body-copy">
            From termites and cockroaches to rodents, bed bugs, and other unwanted pests,
            our team focuses on effective treatments, responsible methods, and customer
            satisfaction across Chennai, Tamil Nadu, and all cities &amp; states across India.
          </p>
          <div className="value-list">
            <div>
              <span className="value-icon">
                <House size={18} />
              </span>
              <span>
                <b>Made for real spaces</b>
                <small>Tailored treatments for homes, apartments, and businesses.</small>
              </span>
            </div>
            <div>
              <span className="value-icon">
                <Award size={18} />
              </span>
              <span>
                <b>3-year termite warranty</b>
                <small>Written 3-year warranty provided exclusively for termite control.</small>
              </span>
            </div>
            <div>
              <span className="value-icon">
                <ShieldCheck size={18} />
              </span>
              <span>
                <b>Mugappair West, Chennai - 600 037</b>
                <small>
                  Direct support at {SITE.phoneDisplay} · {SITE.email}
                </small>
              </span>
            </div>
          </div>
          <a href="#why" className="text-link">
            Meet the Rajuu approach <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section id="services" className="services section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> What we take care of
            </p>
            <h2>
              Thoughtful care
              <br />
              <em>Lasting peace of mind</em>
            </h2>
          </div>
          <p className="body-copy">
            From a single inspection to ongoing protection, explore each treatment guide
            for causes, methods, and prevention steps.
          </p>
        </div>

        <ServicesGrid />

        <div className="services-end">
          <span>Not sure what you need? We’ll help you figure it out.</span>
          <a
            href={SITE.whatsappTeamHref}
            target="_blank"
            rel="noreferrer"
            className="button button-dark"
          >
            Talk to our team <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section id="family-safety" className="split-section home-protect">
        <div className="split-copy">
          <p className="eyebrow light">
            <span /> For the place you call home
          </p>
          <h2>
            Your Family’s Safety
            <br />
            <em>Is Our Priority</em>
          </h2>
          <p className="split-lead">
            At {SITE.name}, we understand that your home is more than just a space –
            it’s where your family lives.
          </p>
          <p className="split-text">
            We carefully select pest-control products and treatment methods, taking into
            consideration the safety of children, elderly family members, pets and
            everyone in the household.
          </p>
          <p className="split-text">
            Our trained professionals follow recommended application procedures and
            necessary safety precautions to help minimize unnecessary exposure during
            and after treatment.
          </p>

          <div className="safety-box">
            <h3>Our Commitment to Your Safety</h3>
            <ul className="safety-list">
              {[
                'Carefully selected pest-control products',
                'Professional and responsible application',
                'Safety precautions for children and elderly people',
                'Guidance on pets and sensitive household areas',
                'Clear instructions about treatment and re-entry times',
                'Proper ventilation and post-treatment guidance where required',
              ].map((item) => (
                <li key={item}>
                  <Check size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="safety-motto">
              Effective Pest Control · Responsible Protection · Peace of Mind
            </p>
          </div>

          <a href="#contact" className="button button-lime">
            Protect your home <ArrowRight size={17} />
          </a>
        </div>
        <div className="split-photo">
          <img
            src="/images/services/general-pest-management.jpg"
            alt="Rajuu Pest Control technician performing family-safe home treatment"
            loading="lazy"
          />
          <span className="photo-stamp">
            <ShieldCheck size={21} />
            Home, safely
            <br />
            protected
          </span>
        </div>
      </section>

      <section id="industries" className="commercial section-pad">
        <div className="commercial-image">
          <img
            src="/images/services/commercial-pest-management.jpg"
            alt="Technician performing commercial kitchen pest inspection for Rajuu Pest Control Services"
            loading="lazy"
          />
          <div className="commercial-note">
            <span>01 — 08</span>
            <b>
              Spaces we
              <br />
              help care for
            </b>
          </div>
        </div>
        <div className="commercial-copy">
          <p className="eyebrow">
            <span /> For the way you work
          </p>
          <h2>
            Protection that
            <br />
            works <em>behind the scenes</em>
          </h2>
          <p className="body-copy">
            A pest concern can interrupt the rhythm of a business. We create tailored
            inspection and treatment plans for commercial properties across Chennai.
          </p>
          <div className="industry-list">
            {INDUSTRIES.map((industry, i) => (
              <span key={industry}>
                <i>0{i + 1}</i>
                {industry}
              </span>
            ))}
          </div>
          <a href="#contact" className="button button-dark">
            Request a commercial consultation <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <LocationsSection />

      <section id="why" className="why section-pad">
        <div className="why-heading">
          <p className="eyebrow light">
            <span /> The Rajuu difference
          </p>
          <h2>
            Good care is in
            <br />
            <em>the details</em>
          </h2>
          <p>
            We believe pest management should feel clear, considered and built around
            the people who live and work in each space.
          </p>
        </div>
        <div className="why-grid">
          {WHY_ITEMS.map(([num, title, desc]) => (
            <div className="why-card" key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="process section-pad">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> Simple from the start
            </p>
            <h2>
              Four steps to a<br />
              <em>more comfortable space</em>
            </h2>
          </div>
          <p className="body-copy">
            We keep the process clear, so you always know what comes next.
          </p>
        </div>
        <div className="steps">
          {PROCESS_STEPS.map(([num, title, desc], i) => (
            <div className="step" key={num}>
              <div className="step-top">
                <span>{num}</span>
                <i>{i < 3 && <ArrowRight size={17} />}</i>
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ReviewsSection />
      <FaqSection />
      <ContactSection />
      <Footer fullLinks />
      <QuickDock />
    </main>
  );
}
