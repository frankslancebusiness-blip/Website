'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Search, X } from 'lucide-react';
import { SITE } from '../lib/site';

type CheckResult = {
  area: string;
  tier: string;
  detail: string;
};

const CHENNAI_HINTS = [
  'mugappair',
  'mogappair',
  'anna nagar',
  'annanagar',
  'ambattur',
  'korattur',
  'nolambur',
  'padi',
  'koyambedu',
  'maduravoyal',
  'porur',
  't. nagar',
  't nagar',
  'tnagar',
  'adyar',
  'velachery',
  'tambaram',
  'omr',
  'ecr',
  'guindy',
  'chennai',
];

const TN_HINTS = [
  'tamil nadu',
  'tamilnadu',
  'coimbatore',
  'madurai',
  'tiruchirappalli',
  'trichy',
  'salem',
  'tirunelveli',
  'erode',
  'vellore',
  'thoothukudi',
  'tuticorin',
  'thanjavur',
  'hosur',
  'nagercoil',
  'tiruppur',
  'kanchipuram',
  'cuddalore',
];

function evaluateArea(raw: string): CheckResult {
  const area = raw.trim();
  const q = area.toLowerCase();

  if (CHENNAI_HINTS.some((k) => q.includes(k)) || /^600\d{3}$/.test(q)) {
    return {
      area,
      tier: 'Priority Local Dispatch · Chennai',
      detail: `Yes! ${area} is covered directly from our Mugappair West hub with same-day or next-day inspection slots.`,
    };
  }

  if (TN_HINTS.some((k) => q.includes(k)) || /^6[0-4]\d{4}$/.test(q)) {
    return {
      area,
      tier: 'Tamil Nadu District Coverage',
      detail: `Yes! We serve residential and commercial properties in ${area} across Tamil Nadu on scheduled booking.`,
    };
  }

  return {
    area,
    tier: 'Pan-India Service Available',
    detail: `Yes! We accept residential, commercial, and project enquiries in ${area}. Contact our team to confirm your preferred date.`,
  };
}

export function LocationsSection() {
  const [checkerOpen, setCheckerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);

  function runCheck(value: string) {
    const trimmed = value.trim();
    if (trimmed.length < 2) return;
    setCheckerOpen(true);
    setQuery(trimmed);
    setResult(evaluateArea(trimmed));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runCheck(query);
  }

  function bookForArea(area: string) {
    window.dispatchEvent(new CustomEvent('rajuu-select-location', { detail: area }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="locations" className="locations section-pad">
      <div className="locations-head">
        <div>
          <p className="eyebrow">
            <span /> Where we serve
          </p>
          <h2>
            Every city, every state
            <br />
            <em>Wherever pests appear</em>
          </h2>
        </div>
        <p className="body-copy">
          Based in Mugappair West, Chennai — serving Tamil Nadu and all cities &amp;
          states across India.
        </p>
      </div>

      {checkerOpen && (
        <div className="area-checker" role="region" aria-label="Service area checker">
          <div className="area-checker-top">
            <div>
              <small>INSTANT AREA CHECK</small>
              <h3>Check pest control availability in your area</h3>
            </div>
            <button
              type="button"
              className="area-close"
              onClick={() => setCheckerOpen(false)}
              aria-label="Close area checker"
            >
              <X size={16} />
            </button>
          </div>

          <form className="area-form" onSubmit={handleSubmit}>
            <div className="area-input-wrap">
              <Search size={17} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your area, city, pincode, or state…"
                required
                minLength={2}
              />
            </div>
            <button type="submit" className="button button-dark">
              Check availability <ArrowRight size={16} />
            </button>
          </form>

          {result && (
            <div className="area-result">
              <div className="area-result-copy">
                <CheckCircle2 size={20} />
                <div>
                  <b>{result.tier}</b>
                  <p>{result.detail}</p>
                </div>
              </div>
              <div className="area-result-actions">
                <button
                  type="button"
                  className="button button-lime"
                  onClick={() => bookForArea(result.area)}
                >
                  Book for {result.area} <ArrowRight size={16} />
                </button>
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                    `Hello, I'd like to check pest control service availability in ${result.area}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-dark"
                >
                  WhatsApp us <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="locations-foot">
        <span>
          Enter your locality, pincode, or state to check service availability.
        </span>
        <div className="locations-foot-actions">
          <Link href="/locations" className="text-link locations-all-link">
            All services by city <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="button button-dark"
            onClick={() => setCheckerOpen((v) => !v)}
            aria-expanded={checkerOpen}
          >
            {checkerOpen ? 'Hide area checker' : 'Check service in your area'}{' '}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
