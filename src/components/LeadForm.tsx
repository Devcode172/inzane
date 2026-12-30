import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { COUNTRY_CODES } from '../data/countryCodes';
import './LeadForm.css';

interface LeadFormProps {
  prefillTopic?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ prefillTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryIso, setCountryIso] = useState('PK');
  const [phone, setPhone] = useState('');

  const selectedCountry =
    COUNTRY_CODES.find((c) => c.iso === countryIso) ??
    COUNTRY_CODES.find((c) => c.iso === 'PK')!;
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setMessage(`I'm interested in ${prefillTopic} for my business.`);
    }
  }, [prefillTopic]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('https://formsubmit.co/ajax/zain@inzane.marketing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() ? `${selectedCountry.dial} ${phone.trim()}` : 'Not provided',
          website: website.trim() || 'Not provided',
          message: message.trim(),
          _subject: `Strategy Session Request from ${name.trim()} — inzane.marketing`,
          _replyto: email.trim(),
          _captcha: 'false',
          _template: 'table',
        }),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section lead-section">
      <div className="container lead-container">
        <div className="lead-header">
          <h2 className="section-heading lead-heading">Get a Free Strategy Session</h2>
          <p className="lead-subcopy">
            Tell us about your website, ad spend, or automation goals. We’ll audit your funnel
            and send a clear growth roadmap within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="lead-success" role="status">
            <CheckCircle2 size={42} color="#10b981" />
            <h3>Request Received</h3>
            <p>
              Thanks, <strong>{name || 'there'}</strong>! Our growth team will reach out to{' '}
              <strong>{email}</strong> shortly to schedule your strategy session.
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
              }}
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form className="lead-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="lead-name">Full name</label>
              <input
                id="lead-name"
                type="text"
                required
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="lead-email">
                Email <span style={{ color: '#fb2000' }} aria-hidden="true">*</span>
              </label>
              <input
                id="lead-email"
                type="email"
                required
                aria-required="true"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="lead-phone">Phone number</label>
              <div className="phone-input-group">
                <div className="lf-select-box">
                  <span className="lf-select-display" aria-hidden="true">
                    <span className="lf-select-iso">{selectedCountry.iso}</span>
                    <strong className="lf-select-dial">{selectedCountry.dial}</strong>
                    <ChevronDown size={14} className="lf-select-chevron" />
                  </span>
                  <select
                    aria-label="Country code"
                    className="lf-select-native"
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
                  id="lead-phone"
                  type="tel"
                  className="lf-phone-input"
                  placeholder="300 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="lead-website">Your company website</label>
              <input
                id="lead-website"
                type="text"
                placeholder="https://yourcompany.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="lead-message">How can we help you?</label>
              <textarea
                id="lead-message"
                rows={4}
                required
                placeholder="Tell us about your goals (Web Dev, Meta Ads, Google Ads, GoHighLevel, Video/Design)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn-primary btn-primary--full lead-submit-btn"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
