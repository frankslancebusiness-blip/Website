'use client';
import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQS } from '../lib/site';

export function FaqSection() {
  const [faq, setFaq] = useState<number | null>(0);

  return (
    <section className="faq-section section-pad">
      <div className="faq-intro">
        <p className="eyebrow">
          <span /> A few helpful answers
        </p>
        <h2>
          Good questions
          <br />
          <em>Clear answers</em>
        </h2>
        <p>
          Can’t find what you’re looking for? We’re always happy to talk it through.
        </p>
        <a href="#contact" className="text-link">
          Get in touch <ArrowRight size={16} />
        </a>
      </div>
      <div className="faq-list">
        {FAQS.map(([question, answer], i) => (
          <div className={`faq-item ${faq === i ? 'active' : ''}`} key={question}>
            <button
              type="button"
              onClick={() => setFaq(faq === i ? null : i)}
              aria-expanded={faq === i}
            >
              <span>{question}</span>
              <ChevronDown size={18} />
            </button>
            {faq === i && <p>{answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
