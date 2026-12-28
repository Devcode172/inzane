import React from 'react';
import { ChevronRight } from 'lucide-react';
import './Pages.css';
import './LegalPage.css';

interface PrivacyPolicyPageProps {
  onNavigateRoute: (path: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateRoute,
}) => {
  return (
    <div>
      <section className="legal-hero">
        <div className="container">
          <div className="legal-hero__inner">
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <span>Privacy Policy</span>
            </nav>

            <h1 className="legal-title">Privacy Policy</h1>
            <div className="legal-meta">
              <span>
                Effective Date: <strong>December 28, 2026</strong>
              </span>
              <span>•</span>
              <span>
                Applies to: <strong>inzane.marketing</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="legal-body">
        <div className="container">
          <article className="legal-article">
            <p className="legal-intro">
              At inzane.marketing, we respect your privacy and handle your personal and business
              information with care. This policy explains what information we collect when you
              visit our website or reach out to work with us, how we use it, and the choices you
              have.
            </p>

            <section className="legal-section">
              <h2>1. Information We Collect</h2>
              <p>
                We only collect information that helps us respond to your inquiry, deliver our
                services, and keep our website working properly. This includes:
              </p>
              <ul>
                <li>
                  <strong>Contact details you share with us:</strong> Your name, work email
                  address, phone or WhatsApp number, company website, and project details when you
                  fill out a form or book a call.
                </li>
                <li>
                  <strong>Basic usage and device data:</strong> Browser type, device screen size,
                  pages visited, and referral source collected through standard analytics tools to
                  help us improve site performance.
                </li>
                <li>
                  <strong>Client project records:</strong> Information needed to manage active web
                  development, Meta &amp; Google Ads, GoHighLevel CRM, or creative projects.
                </li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>2. How We Use Your Information</h2>
              <p>We use the information you provide strictly for legitimate business purposes:</p>
              <ul>
                <li>To reply to your messages, review your project brief, and schedule calls.</li>
                <li>To prepare proposals, statements of work, and invoices.</li>
                <li>
                  To set up, manage, and report on websites, ad campaigns, and CRM workflows you
                  hire us to build.
                </li>
                <li>To improve our website experience and fix technical issues.</li>
              </ul>
              <p>
                We do not sell, rent, or trade your personal information or client data to third
                parties.
              </p>
            </section>

            <section className="legal-section">
              <h2>3. Cookies &amp; Analytics</h2>
              <p>
                Like most modern websites, inzane.marketing may use lightweight cookies or browser
                storage (for example, to remember your light or dark theme preference) and standard
                analytics tools to understand which pages are helpful to visitors. You can clear or
                block cookies anytime through your browser settings.
              </p>
            </section>

            <section className="legal-section">
              <h2>4. Sharing Information With Trusted Tools</h2>
              <p>
                To run our agency operations, we rely on trusted third-party tools such as cloud
                hosting providers, email services, and CRM software (including GoHighLevel). These
                providers only process your information as needed to deliver those services and are
                expected to protect your data.
              </p>
            </section>

            <section className="legal-section">
              <h2>5. Data Security &amp; Retention</h2>
              <p>
                We take practical technical and organizational steps to keep client files,
                credentials, and contact records secure. We keep inquiry and project records only
                as long as needed to support your project, maintain business records, or meet legal
                obligations.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. Your Rights</h2>
              <p>
                You can contact us at any time to ask what personal information we hold about you,
                request a correction, or ask us to delete your contact details from our records.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Questions About This Policy</h2>
              <p>
                If you have any questions about how your data is handled, reach out directly and a
                real person on our team will respond.
              </p>
              <div className="legal-contact-box">
                <div>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:hello@inzane.marketing">hello@inzane.marketing</a>
                  </p>
                  <p>
                    <strong>Phone / WhatsApp:</strong>{' '}
                    <a href="tel:+923296672190">+92 329 667 2190</a>
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onNavigateRoute('/contact')}
                >
                  Contact Us
                </button>
              </div>
            </section>
          </article>
        </div>
      </section>
    </div>
  );
};
