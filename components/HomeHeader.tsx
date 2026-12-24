'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { HOME_NAV_LINKS, SITE } from '../lib/site';

export function HomeHeader() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const navEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = navEntry?.type === 'reload';
    const isBackForward = navEntry?.type === 'back_forward';

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = isBackForward ? 'auto' : 'manual';
    }

    if (isReload) {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (window.location.hash === '#home') {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (!isBackForward && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (!isBackForward && window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    }

    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function navigateSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setMenu(false);

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(href.slice(1));
      target?.scrollIntoView({ behavior: 'smooth' });
    }

    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }

  return (
    <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
      <a
        className="brand"
        href="/"
        onClick={(e) => navigateSection(e, '#home')}
      >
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
      </a>

      <button
        type="button"
        className="mobile-toggle"
        onClick={() => setMenu(!menu)}
        aria-label="Toggle menu"
        aria-expanded={menu}
      >
        {menu ? <X /> : <Menu />}
      </button>

      <nav className={menu ? 'nav-links open' : 'nav-links'}>
        {HOME_NAV_LINKS.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={(e) => navigateSection(e, href)}
          >
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href="#contact"
          onClick={(e) => navigateSection(e, '#contact')}
        >
          Get a quote <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}
