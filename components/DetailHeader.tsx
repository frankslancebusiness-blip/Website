'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE } from '../lib/site';

export function DetailHeader({ showAllTreatments = true }: { showAllTreatments?: boolean }) {
  const [menu, setMenu] = useState(false);

  return (
    <header className="nav nav-solid">
      <Link className="brand" href="/">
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

      <button
        type="button"
        className="mobile-toggle"
        onClick={() => setMenu((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={menu}
      >
        {menu ? <X /> : <Menu />}
      </button>

      <nav className={menu ? 'nav-links open' : 'nav-links'}>
        <Link href="/" onClick={() => setMenu(false)}>
          Home
        </Link>
        {showAllTreatments && (
          <Link href="/services" onClick={() => setMenu(false)}>
            All Treatments
          </Link>
        )}
        <Link href="/locations" onClick={() => setMenu(false)}>
          Locations
        </Link>
        <Link href="/#about" onClick={() => setMenu(false)}>
          About
        </Link>
        <Link href="/#why" onClick={() => setMenu(false)}>
          Why Rajuu
        </Link>
        <Link href="/#contact" onClick={() => setMenu(false)}>
          Contact
        </Link>
        <Link className="nav-cta" href="/#contact" onClick={() => setMenu(false)}>
          Get a quote <ArrowUpRight size={15} />
        </Link>
      </nav>
    </header>
  );
}
