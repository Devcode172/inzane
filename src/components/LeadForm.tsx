import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import './LeadForm.css';

interface LeadFormProps {
  prefillTopic?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ prefillTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+92');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setMessage(`I'm interested in ${prefillTopic} for my business.`);
    }
  }, [prefillTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section lead-section">
      <div className="container lead-container">
        <div className="lead-header">
          <span className="eyebrow">GET STARTED</span>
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
              <label htmlFor="lead-email">Email</label>
              <input
                id="lead-email"
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="lead-phone">Phone number</label>
              <div className="phone-input-group">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  <option value="+92">PK +92</option>
                  <option value="+1">US +1</option>
                  <option value="+44">UK +44</option>
                  <option value="+971">AE +971</option>
                  <option value="+61">AU +61</option>
                </select>
                <input
                  id="lead-phone"
                  type="tel"
                  placeholder="329 667 2190"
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

            <button type="submit" className="btn-primary btn-primary--full lead-submit-btn">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
