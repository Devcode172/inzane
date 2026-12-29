import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { COUNTRY_CODES } from '../data/countryCodes';
import { SERVICES } from '../data/agencyData';
import './Pages.css';
import './ContactPage.css';

interface ContactPageProps {
  prefillTopic?: string;
  onNavigateRoute: (path: string) => void;
}

const SERVICE_OPTIONS = SERVICES.map((s) => s.shortTitle);

const TIMELINE_OPTIONS = [
  'Ready to start this week',
  'Planning for this month',
  'Just exploring options',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  prefillTopic,
  onNavigateRoute,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<string>('Ready to start this week');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryIso, setCountryIso] = useState('PK');
  const [phone, setPhone] = useState('');

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.iso === countryIso) ??
    COUNTRY_CODES.find((c) => c.iso === 'PK')!;
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefillTopic) return;
    const match = SERVICE_OPTIONS.find((opt) =>
      prefillTopic.toLowerCase().includes(opt.toLowerCase().split(' ')[0])
    );
    if (match) {
      setSelectedServices((prev) => (prev.includes(match) ? prev : [...prev, match]));
    }
    setMessage(`I would like to discuss ${prefillTopic} for my business.`);
  }, [prefillTopic]);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Centered Hero + Direct Channels Bar */}
      <section className="cp-hero">
        <div className="container cp-hero-inner">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Contact Us</span>
          </nav>

          <h1 className="cp-hero-title">
            Start a <span className="cp-hero-title__accent">Conversation</span>
          </h1>
          <p className="cp-hero-sub">
            Share what you are working on below, or reach us directly on phone, WhatsApp, or email.
            We reply within one business day.
          </p>

          <div className="cp-channels">
            <a
              href="https://wa.me/923067788910"
              target="_blank"
              rel="noreferrer"
              className="cp-channel-card"
            >
              <span className="cp-channel-card__icon" aria-hidden="true">
                <Phone size={19} />
              </span>
              <div>
                <span className="cp-channel-card__label">Call or WhatsApp</span>
                <span className="cp-channel-card__value">+92 306 778 8910</span>
              </div>
            </a>

            <a href="mailto:hello@inzane.marketing" className="cp-channel-card">
              <span className="cp-channel-card__icon" aria-hidden="true">
                <Mail size={19} />
              </span>
              <div>
                <span className="cp-channel-card__label">Email Us</span>
                <span className="cp-channel-card__value">hello@inzane.marketing</span>
              </div>
            </a>

            <div className="cp-channel-card">
              <span className="cp-channel-card__icon" aria-hidden="true">
                <MapPin size={19} />
              </span>
              <div>
                <span className="cp-channel-card__label">Studio Location</span>
                <span className="cp-channel-card__value">Lahore, Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Project Brief Form */}
      <section className="cp-form-band">
        <div className="container">
          <div className="cp-brief-wrap">
            {submitted ? (
              <div className="cp-success" role="status">
                <CheckCircle2 size={46} color="#10b981" />
                <h2>Thanks, {name || 'there'}! We Got Your Message.</h2>
                <p>
                  Our team has your brief
                  {selectedServices.length > 0 ? ` for ${selectedServices.join(', ')}` : ''} and
                  will reply to <strong>{email}</strong> within one business day.
                </p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setWebsite('');
                    setMessage('');
                    setSelectedServices([]);
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="cp-form-section">
                  <div className="cp-section-head">
                    <span className="cp-section-num">01</span>
                    <h2>What do you need help with?</h2>
                  </div>

                  <div>
                    <span className="cp-field-label">Select one or more services</span>
                    <div className="cp-chip-group">
                      {SERVICE_OPTIONS.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            className={`cp-chip ${active ? 'cp-chip--active' : ''}`}
                            onClick={() => toggleService(service)}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="cp-sub-group">
                    <span className="cp-field-label">When are you looking to start?</span>
                    <div className="cp-chip-group">
                      {TIMELINE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`cp-chip ${timeline === opt ? 'cp-chip--active' : ''}`}
                          onClick={() => setTimeline(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="cp-form-section">
                  <div className="cp-section-head">
                    <span className="cp-section-num">02</span>
                    <h2>Your contact &amp; project details</h2>
                  </div>

                  <div className="cp-grid-2">
                    <div>
                      <label htmlFor="cp-name" className="cp-field-label">
                        Full name
                      </label>
                      <input
                        id="cp-name"
                        type="text"
                        required
                        className="cp-input"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="cp-email" className="cp-field-label">
                        Work email
                      </label>
                      <input
                        id="cp-email"
                        type="email"
                        required
                        className="cp-input"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="cp-grid-2">
                    <div>
                      <label htmlFor="cp-phone" className="cp-field-label">
                        Phone / WhatsApp
                      </label>
                      <div className="cp-phone-group">
                        <div className="cp-select-box">
                          <span className="cp-select-display" aria-hidden="true">
                            <span className="cp-select-iso">{selectedCountry.iso}</span>
                            <strong className="cp-select-dial">{selectedCountry.dial}</strong>
                            <ChevronDown size={14} className="cp-select-chevron" />
                          </span>
                          <select
                            aria-label="Country code"
                            className="cp-select-native"
                            value={countryIso}
                            onChange={(e) => setCountryIso(e.target.value)}
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={c.iso} value={c.iso}>
                                {c.name} ({c.dial})
                              </option>
                            ))}
                          </select>
                        </div>
                        <input
                          id="cp-phone"
                          type="tel"
                          className="cp-phone-input"
                          placeholder="300 123 4567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cp-website" className="cp-field-label">
                        Company website
                      </label>
                      <input
                        id="cp-website"
                        type="text"
                        className="cp-input"
                        placeholder="https://yourcompany.com"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cp-message" className="cp-field-label">
                      Tell us about your goals
                    </label>
                    <textarea
                      id="cp-message"
                      rows={4}
                      required
                      className="cp-textarea"
                      placeholder="Share your current website, ad accounts, or what you want to improve..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className="cp-submit-row">
                    <p className="cp-form-note">
                      Direct reply from our team. No automated spam or sales scripts.
                    </p>
                    <button type="submit" className="btn-primary cp-submit-btn">
                      <span>Send Message</span>
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          <div className="cp-assurances">
            <div className="cp-assurance-card">
              <Clock size={20} color="#fb2000" />
              <div>
                <strong>24-Hour Response</strong>
                <span>We review every inquiry and reply within one business day.</span>
              </div>
            </div>
            <div className="cp-assurance-card">
              <Users size={20} color="#fb2000" />
              <div>
                <strong>Direct Team Access</strong>
                <span>You speak directly with the people building your site or ads.</span>
              </div>
            </div>
            <div className="cp-assurance-card">
              <ShieldCheck size={20} color="#fb2000" />
              <div>
                <strong>Honest Audit</strong>
                <span>Clear recommendations with zero obligation to sign a retainer.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
