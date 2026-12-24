'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Award, BadgeCheck, Building2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE, unsplashPhoto } from '../lib/site';

const HERO_SLIDES = [
  {
    src: unsplashPhoto('photo-1600585154340-be6161a56a0c', 2200),
    alt: 'Modern pest-protected home exterior',
  },
  {
    src: '/images/services/general-pest-management.jpg',
    alt: 'Uniformed technician treating apartment living space',
  },
  {
    src: '/images/services/commercial-pest-management.jpg',
    alt: 'Discreet commercial pest management inspection',
  },
  {
    src: '/images/services/post-construction-care.jpg',
    alt: 'Clean residential post-construction pest protection',
  },
] as const;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            className={`hero-slide ${idx === activeSlide ? 'active' : ''} ${
              idx % 2 === 0 ? 'pan-a' : 'pan-b'
            }`}
            loading={idx === 0 ? 'eager' : 'lazy'}
            fetchPriority={idx === 0 ? 'high' : 'auto'}
          />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-grain" />

      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Professional Pest Control
          <br />
          <em>Services Across India</em>
        </motion.h1>

        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <strong className="hero-mark">
            Protecting homes and businesses, wherever you need us.
          </strong>{' '}
          {SITE.name} provides residential and commercial pest management solutions across
          multiple cities and locations in India.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <a href="#contact" className="button button-lime">
            Get a free inspection <ArrowRight size={17} />
          </a>
          <a href={SITE.phoneHref} className="hero-phone-pill">
            <Phone size={15} /> {SITE.phoneDisplay}
          </a>
          <a href="#services" className="text-link light-link">
            Explore services <ArrowDown size={15} />
          </a>
        </motion.div>

        <div className="hero-trust">
          <span className="hero-trust-warranty">
            <Award size={16} /> 3-Year Termite Warranty
          </span>
          <span>
            <ShieldCheck size={16} /> Free Inspection
          </span>
          <span>
            <BadgeCheck size={16} /> Responsible Methods
          </span>
          <span>
            <Building2 size={16} /> Homes &amp; Commercial
          </span>
          <span>
            <MapPin size={16} /> Chennai &amp; All India
          </span>
        </div>
      </div>

      <div className="hero-side">
        {SITE.slogan.toUpperCase()} <span />
      </div>
      <a href="#about" className="scroll-cue">
        <span className="scroll-line" />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}
