'use client';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  PenLine,
  Star,
  X,
} from 'lucide-react';
import { services } from '../lib/services';

type ReviewItem = {
  id: string;
  tag: string;
  initial: string;
  author: string;
  note: string;
  quote: string;
  rating: number;
  source?: 'google' | 'site';
  photoUrl?: string;
};

type GoogleMeta = {
  connected: boolean;
  rating: number | null;
  totalCount: number | null;
  writeReviewUrl: string | null;
  mapsUrl: string | null;
};

function GoogleBadgeIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.28a12 12 0 0 0 0 10.78l4-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.09C6.23 6.86 8.88 4.75 12 4.75z"
      />
    </svg>
  );
}

export function ReviewsSection() {
  const [reviewList, setReviewList] = useState<ReviewItem[]>([]);
  const [googleMeta, setGoogleMeta] = useState<GoogleMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [writeOpen, setWriteOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSaved, setReviewSaved] = useState(false);

  const reviewRef = useRef<HTMLDivElement>(null);
  const pauseRef = useRef(false);
  const posRef = useRef(0);
  const manualTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data: { reviews?: ReviewItem[]; googleMeta?: GoogleMeta }) => {
        if (!active) return;
        if (Array.isArray(data.reviews)) {
          setReviewList(data.reviews);
        }
        if (data.googleMeta) {
          setGoogleMeta(data.googleMeta);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = reviewRef.current;
    if (!el || reviewList.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      if (!last) last = now;
      const dt = Math.min(now - last, 64);
      last = now;

      const half = el.scrollWidth / 2;
      if (!pauseRef.current && half > 0) {
        posRef.current += dt * 0.045;
        if (posRef.current >= half) posRef.current -= half;
        el.scrollLeft = Math.round(posRef.current);
      } else {
        posRef.current = el.scrollLeft;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
    };
  }, [reviewList.length]);

  function scrollReviews(dir: number) {
    const el = reviewRef.current;
    if (!el || reviewList.length === 0) return;
    const half = reviewList.length > 1 ? el.scrollWidth / 2 : el.scrollWidth;

    if (reviewList.length > 1) {
      if (dir < 0 && el.scrollLeft < 40 && half > 0) {
        el.scrollLeft += half;
        posRef.current = el.scrollLeft;
      }
      if (dir > 0 && half > 0 && el.scrollLeft >= half - 40) {
        el.scrollLeft -= half;
        posRef.current = el.scrollLeft;
      }
    }

    pauseRef.current = true;
    if (manualTimerRef.current) window.clearTimeout(manualTimerRef.current);
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
    manualTimerRef.current = window.setTimeout(() => {
      if (reviewRef.current) posRef.current = reviewRef.current.scrollLeft;
      pauseRef.current = false;
    }, 700);
  }

  async function submitReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload = {
      author: String(fd.get('author') || '').trim(),
      service: String(fd.get('service') || 'Termite control').trim(),
      location: String(fd.get('location') || '').trim(),
      rating: reviewRating,
      quote: String(fd.get('quote') || '').trim(),
    };

    setSubmitting(true);
    setReviewError('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        reviews?: ReviewItem[];
        review?: ReviewItem;
        googleMeta?: GoogleMeta;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Could not post your review right now.');
      }

      if (Array.isArray(data.reviews)) {
        setReviewList(data.reviews);
      } else if (data.review) {
        setReviewList((prev) => [data.review!, ...prev]);
      }
      if (data.googleMeta) {
        setGoogleMeta(data.googleMeta);
      }

      form.reset();
      setReviewRating(5);
      setReviewSaved(true);
      setWriteOpen(false);
      posRef.current = 0;
      if (reviewRef.current) reviewRef.current.scrollLeft = 0;
    } catch (err) {
      setReviewError(
        err instanceof Error ? err.message : 'Could not post your review right now.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const loops = reviewList.length > 1 ? [0, 1] : [0];

  return (
    <section className="testimonial" aria-label="Customer reviews">
      <span className="quote-mark">“</span>
      <div className="testimonial-top">
        <div>
          <p className="eyebrow light">
            <span /> Verified customer feedback
          </p>
          <h2>
            Trusted across homes
            <br />
            and <em>local businesses</em>
          </h2>
          {googleMeta?.connected && (
            <a
              href={googleMeta.mapsUrl || googleMeta.writeReviewUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="google-rating-pill"
            >
              <GoogleBadgeIcon size={16} />
              <strong>{googleMeta.rating?.toFixed(1) ?? '5.0'}</strong>
              <span className="google-pill-stars">
                <Star size={13} fill="currentColor" />
              </span>
              <span>
                Google Reviews
                {googleMeta.totalCount ? ` · ${googleMeta.totalCount} verified` : ''}
              </span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        <div className="review-controls">
          {reviewList.length > 0 && (
            <>
              <span className="review-count">
                01 — {String(reviewList.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="review-btn"
                onClick={() => scrollReviews(-1)}
                aria-label="Scroll reviews left"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="review-btn"
                onClick={() => scrollReviews(1)}
                aria-label="Scroll reviews right"
              >
                <ArrowRight size={16} />
              </button>
            </>
          )}
          {googleMeta?.writeReviewUrl && (
            <a
              href={googleMeta.writeReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="review-google-btn"
            >
              <GoogleBadgeIcon size={14} />
              <span>Review on Google</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          <button
            type="button"
            className="review-write-btn"
            onClick={() => {
              setWriteOpen((v) => !v);
              setReviewSaved(false);
              setReviewError('');
            }}
            aria-expanded={writeOpen}
          >
            <PenLine size={14} />
            <span>{writeOpen ? 'Close' : 'Write a review'}</span>
          </button>
        </div>
      </div>

      {reviewSaved && !writeOpen && (
        <div className="review-toast">
          <Check size={15} />
          <span>Thank you! Your review is now live for all visitors.</span>
        </div>
      )}

      {writeOpen && (
        <form className="review-composer" onSubmit={submitReview}>
          <div className="composer-head">
            <div>
              <span>SHARE YOUR EXPERIENCE</span>
              <h3>Write a review for Rajuu Pest Control</h3>
            </div>
            <button
              type="button"
              className="composer-close"
              onClick={() => setWriteOpen(false)}
              aria-label="Close review form"
            >
              <X size={16} />
            </button>
          </div>
          <div className="composer-grid">
            <label>
              Your name *
              <input name="author" placeholder="Your full name" required minLength={2} />
            </label>
            <label>
              Service used *
              <select name="service" required defaultValue="Termite control">
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Area or property type
              <input name="location" placeholder="Your area or property type" />
            </label>
            <div className="rating-field">
              <span>Your rating *</span>
              <div className="star-picker" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={n <= reviewRating ? 'active' : ''}
                    onClick={() => setReviewRating(n)}
                    aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  >
                    <Star size={17} fill={n <= reviewRating ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>
            <label className="full-label">
              Your review *
              <textarea
                name="quote"
                rows={3}
                placeholder="Tell others about the inspection, team, and results…"
                required
                minLength={8}
              />
            </label>
          </div>
          {reviewError && (
            <p className="review-error" role="alert">
              {reviewError}
            </p>
          )}
          <div className="composer-actions">
            <button type="submit" className="button button-dark" disabled={submitting}>
              {submitting ? 'Posting…' : 'Post review'} <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="composer-cancel"
              onClick={() => setWriteOpen(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {!loading && reviewList.length === 0 ? (
        <div className="review-empty">
          <CheckCircle2 size={24} />
          <div>
            <b>Customer reviews appear here automatically</b>
            <p>
              Used our pest control service? Click <strong>Write a review</strong> above
              to share your genuine feedback for future customers.
            </p>
          </div>
          {!writeOpen && (
            <div className="review-empty-actions">
              {googleMeta?.writeReviewUrl && (
                <a
                  href={googleMeta.writeReviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-lime"
                >
                  <GoogleBadgeIcon size={16} /> Review on Google <ArrowUpRight size={16} />
                </a>
              )}
              <button
                type="button"
                className="button button-dark"
                onClick={() => setWriteOpen(true)}
              >
                Write the first review <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          ref={reviewRef}
          className="review-viewport"
          onMouseEnter={() => {
            pauseRef.current = true;
          }}
          onMouseLeave={() => {
            if (reviewRef.current) posRef.current = reviewRef.current.scrollLeft;
            pauseRef.current = false;
          }}
          onTouchStart={() => {
            pauseRef.current = true;
          }}
          onTouchEnd={() => {
            if (reviewRef.current) posRef.current = reviewRef.current.scrollLeft;
            pauseRef.current = false;
          }}
          onFocus={() => {
            pauseRef.current = true;
          }}
          onBlur={() => {
            if (reviewRef.current) posRef.current = reviewRef.current.scrollLeft;
            pauseRef.current = false;
          }}
        >
          <div className="review-track">
            {loops.map((loop) =>
              reviewList.map((item, idx) => (
                <article
                  className="review-card"
                  key={`${loop}-${item.id}`}
                  aria-hidden={loop === 1}
                >
                  <div className="review-card-top">
                    <span className="review-tag">
                      {item.source === 'google' && <GoogleBadgeIcon size={13} />}
                      {String(idx + 1).padStart(2, '0')} · {item.tag}
                    </span>
                    <span
                      className="review-stars"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={12}
                          fill={s <= item.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </span>
                  </div>
                  <blockquote>{item.quote}</blockquote>
                  <div className="quote-credit">
                    {item.photoUrl ? (
                      <img
                        src={item.photoUrl}
                        alt={item.author}
                        className="avatar avatar-img"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="avatar">{item.initial}</span>
                    )}
                    <div>
                      <b>{item.author}</b>
                      <small>{item.note}</small>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}
