import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { POPULAR_CITIES, SITE, SOCIAL_LINKS } from '../lib/site';

export function Footer({ fullLinks = true }: { fullLinks?: boolean }) {
  return (
    <footer>
      <div className="footer-top">
        <Link className="brand footer-brand" href="/">
          <span className="brand-icon">
            <img
              src="/images/logo.png"
              alt={`${SITE.name} logo`}
              width={54}
              height={54}
              className="brand-logo"
            />
          </span>
          <span>
            {SITE.shortName}
            <small>{SITE.tagline}</small>
          </span>
        </Link>
        <p>
          {SITE.slogan}
          <br />
          {SITE.address}
        </p>
        <a href={SITE.phoneHref} className="button button-lime">
          Let’s talk <ArrowUpRight size={16} />
        </a>
      </div>

      {fullLinks && (
        <div className="footer-links">
          <div>
            <b>EXPLORE</b>
            <a href="#about">About us</a>
            <a href="#services">Our services</a>
            <Link href="/locations">Locations</Link>
            <a href="#industries">Industries</a>
            <a href="#why">Why Rajuu</a>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/privacy">Privacy &amp; Policies</Link>
          </div>
          <div>
            <b>SERVICES</b>
            <Link href="/services/termite-control">Termite control</Link>
            <Link href="/services/general-pest-management">Home pest care</Link>
            <Link href="/services/commercial-pest-management">Commercial plans</Link>
            <Link href="/services">All treatments</Link>
          </div>
          <div>
            <b>GET IN TOUCH</b>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <a href={SITE.emailHref}>{SITE.email}</a>
            <span>{SITE.address}</span>
          </div>
          <div>
            <b>SOCIAL MEDIA</b>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.label} <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="footer-locations">
        <div className="footer-locations-head">
          <b>OUR POPULAR SERVICE LOCATIONS</b>
          <Link href="/locations">View all services by city →</Link>
        </div>
        <div className="footer-locations-list">
          {POPULAR_CITIES.map((city, idx) => (
            <span key={city}>
              <Link href={`/?location=${encodeURIComponent(city)}#contact`}>{city}</Link>
              {idx < POPULAR_CITIES.length - 1 && <i>|</i>}
            </span>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 {SITE.name}. All rights reserved.</span>
        <span className="footer-bottom-links">
          <Link href="/terms">Terms &amp; Conditions</Link>
          <i>·</i>
          <Link href="/privacy">Privacy &amp; Policies</Link>
          {!fullLinks && (
            <>
              <i>·</i>
              <Link href="/services">All treatment guides</Link>
            </>
          )}
        </span>
        <Link href="/">
          {fullLinks ? 'Back to top ↑' : 'Back to home ↑'}
        </Link>
      </div>
    </footer>
  );
}
