'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SITE } from '../lib/site';

const INDIAN_STATES = [
  'Tamil Nadu',
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

function inferStateFromArea(raw: string): string {
  const q = raw.trim().toLowerCase();
  if (!q) return '';
  if (
    /chennai|mugappair|mogappair|anna nagar|ambattur|porur|velachery|adyar|tambaram|coimbatore|madurai|hosur|salem|trichy|tiruchirappalli|erode|vellore|tirunelveli|thanjavur|thoothukudi|nagercoil|tiruppur|kanchipuram|cuddalore|tamil nadu/.test(
      q
    ) ||
    /^6[0-4]\d{4}$/.test(q)
  ) {
    return 'Tamil Nadu';
  }
  if (/bengaluru|bangalore|mysuru|mysore|karnataka/.test(q)) return 'Karnataka';
  if (/hyderabad|secunderabad|warangal|telangana/.test(q)) return 'Telangana';
  if (/vijayawada|visakhapatnam|vizag|tirupati|andhra/.test(q)) return 'Andhra Pradesh';
  if (/kochi|cochin|trivandrum|thiruvananthapuram|kozhikode|kerala/.test(q)) return 'Kerala';
  if (/mumbai|pune|nagpur|thane|nashik|maharashtra/.test(q)) return 'Maharashtra';
  if (/delhi|new delhi/.test(q)) return 'Delhi';
  if (/noida|lucknow|kanpur|uttar pradesh/.test(q)) return 'Uttar Pradesh';
  if (/gurugram|gurgaon|faridabad|haryana/.test(q)) return 'Haryana';
  if (/ahmedabad|surat|vadodara|gujarat/.test(q)) return 'Gujarat';
  if (/kolkata|howrah|west bengal/.test(q)) return 'West Bengal';
  if (/jaipur|udaipur|rajasthan/.test(q)) return 'Rajasthan';
  if (/pondicherry|puducherry/.test(q)) return 'Puducherry';
  return '';
}

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [today, setToday] = useState('');
  const [stateValue, setStateValue] = useState('');
  const [cityValue, setCityValue] = useState('');
  const [pincodeValue, setPincodeValue] = useState('');
  const [pestValue, setPestValue] = useState('');

  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
    const params = new URLSearchParams(window.location.search);
    const paramLoc = params.get('location')?.trim();
    const paramState = params.get('state')?.trim();
    const paramPest = params.get('pest')?.trim();
    if (paramLoc) {
      if (/^\d{6}$/.test(paramLoc)) {
        setPincodeValue(paramLoc);
      } else {
        setCityValue(paramLoc);
      }
      const guessed = inferStateFromArea(paramLoc);
      if (guessed) setStateValue(guessed);
    }
    if (paramState) setStateValue(paramState);
    if (paramPest) setPestValue(paramPest);

    const onSelectLocation = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail?.trim();
      if (!detail) return;
      if (/^\d{6}$/.test(detail)) {
        setPincodeValue(detail);
      } else {
        setCityValue(detail);
      }
      const guessed = inferStateFromArea(detail);
      if (guessed) setStateValue(guessed);
    };
    window.addEventListener('rajuu-select-location', onSelectLocation);
    return () => window.removeEventListener('rajuu-select-location', onSelectLocation);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    setBusy(true);
    setFormError('');
    try {
      const data = Object.fromEntries(new FormData(form));
      const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || '/api/enquiry';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(
          body.error ||
            `We could not send your request. Please try again or call/WhatsApp ${SITE.phoneDisplay}.`
        );
      }
      setSent(true);
      setStateValue('');
      setCityValue('');
      setPincodeValue('');
      setPestValue('');
      form.reset();
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : `We could not send your request. Please try again or call/WhatsApp ${SITE.phoneDisplay}.`
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-info">
        <p className="eyebrow light">
          <span /> Let’s make a start
        </p>
        <h2>
          A more peaceful
          <br />
          space is <em>closer than
          <br />
          you think</em>
        </h2>
        <p>
          Tell us a little about what’s going on. We’ll be in touch to discuss the next
          step.
        </p>
        <div className="contact-detail">
          <small>CALL US</small>
          <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
        </div>
        <div className="contact-detail">
          <small>EMAIL</small>
          <a href={SITE.emailHref}>{SITE.email}</a>
        </div>
        <div className="contact-detail">
          <small>LOCATION</small>
          <span>{SITE.address}</span>
        </div>
        <div className="hours">
          <span>WORKING HOURS</span>
          <span>{SITE.hours}</span>
        </div>
        <a className="whatsapp" href={SITE.whatsappHref} target="_blank" rel="noreferrer">
          Message us on WhatsApp <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="form-wrap">
        <div className="form-card">
          <div className="form-heading">
            <span>01 / GET IN TOUCH</span>
            <h3>
              Request your free
              <br />
              inspection
            </h3>
            <p>Fields marked * are required.</p>
          </div>

          {sent ? (
            <div className="success-state">
              <span>
                <Check size={28} />
              </span>
              <h3>Thank you — we’ve got it</h3>
              <p>
                Your enquiry has been received. We’ll be in touch soon to talk about your
                space.
              </p>
              <button className="text-link" onClick={() => setSent(false)}>
                Send another enquiry <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-grid">
                <label>
                  Full name *
                  <input
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    minLength={2}
                  />
                </label>
                <label>
                  Phone number *
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your mobile number"
                    required
                    pattern="[+0-9\(\) .\-]{7,20}"
                    title="Enter a valid phone number"
                  />
                </label>
                <label>
                  Email address *
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Your email address"
                    required
                  />
                </label>
                <label>
                  Property type *
                  <select name="property" required defaultValue="">
                    <option value="" disabled>
                      Select a property
                    </option>
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Office</option>
                    <option>Commercial</option>
                  </select>
                </label>
                <label>
                  Pest concern *
                  <select
                    name="pest"
                    required
                    value={pestValue}
                    onChange={(e) => setPestValue(e.target.value)}
                  >
                    <option value="" disabled>
                      Select a concern
                    </option>
                    <option>Termites</option>
                    <option>Cockroaches</option>
                    <option>Bed bugs</option>
                    <option>Ants</option>
                    <option>Rats &amp; Rodents</option>
                    <option>Mosquitoes</option>
                    <option>Bees &amp; Wasps</option>
                    <option>Spiders</option>
                    <option>Snakes</option>
                    <option>Centipedes</option>
                    <option>Caterpillars</option>
                    <option>Weed Control</option>
                    <option>Commercial Pest Control</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Preferred inspection date
                  <input type="date" name="date" min={today || undefined} />
                </label>
                <div className="form-location-row">
                  <label>
                    State *
                    <select
                      name="state"
                      required
                      value={stateValue}
                      onChange={(e) => setStateValue(e.target.value)}
                    >
                      <option value="" disabled>
                        Select state
                      </option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    City / Area *
                    <input
                      name="city"
                      autoComplete="address-level2"
                      value={cityValue}
                      onChange={(e) => setCityValue(e.target.value)}
                      placeholder="Enter city or locality"
                      required
                      minLength={2}
                    />
                  </label>
                  <label>
                    Pincode *
                    <input
                      name="pincode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      value={pincodeValue}
                      onChange={(e) =>
                        setPincodeValue(e.target.value.replace(/\D/g, '').slice(0, 6))
                      }
                      placeholder="Enter 6-digit pincode"
                      required
                      pattern="[1-9][0-9]{5}"
                      maxLength={6}
                      title="Enter a valid 6-digit Indian pincode"
                    />
                  </label>
                </div>
                <label className="full-label">
                  Anything else we should know?
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us a little about what you’ve noticed…"
                  />
                </label>
              </div>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
              <div className="submit-row">
                <button className="button button-dark" disabled={busy}>
                  {busy ? 'Sending…' : 'Request my inspection'} <ArrowRight size={18} />
                </button>
                <small>By submitting, you agree to be contacted about your enquiry.</small>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
