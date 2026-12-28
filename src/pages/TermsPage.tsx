import React from 'react';
import { ChevronRight } from 'lucide-react';
import './Pages.css';
import './LegalPage.css';

interface TermsPageProps {
  onNavigateRoute: (path: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigateRoute }) => {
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
              <span>Terms &amp; Conditions</span>
            </nav>

            <h1 className="legal-title">Terms &amp; Conditions</h1>
            <div className="legal-meta">
              <span>
                Effective Date: <strong>December 28, 2026</strong>
              </span>
              <span>|</span>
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
              These Terms &amp; Conditions govern your use of the inzane.marketing website and set
              the general expectations when working with us on web development, paid advertising,
              GoHighLevel automation, or creative projects.
            </p>

            <section className="legal-section">
              <h2>1. Using Our Website</h2>
              <p>
                By browsing inzane.marketing or submitting an inquiry form, you agree to use this
                site lawfully and not attempt to disrupt, scrape, or misuse our content, forms, or
                infrastructure.
              </p>
            </section>

            <section className="legal-section">
              <h2>2. Scope of Services &amp; Proposals</h2>
              <p>
                Every client engagement starts with a written proposal or Statement of Work (SOW)
                that defines the exact deliverables, timeline, pricing model (Fixed Price, Time
                &amp; Materials, Dedicated Team, or Hybrid), and payment schedule. If anything on
                this website differs from a signed agreement, the signed agreement always takes
                priority.
              </p>
            </section>

            <section className="legal-section">
              <h2>3. Client Responsibilities &amp; Ad Spend</h2>
              <ul>
                <li>
                  <strong>Timely feedback &amp; access:</strong> Project timelines depend on
                  receiving brand assets, account access (such as Meta Business Manager, Google
                  Ads, GoHighLevel, or hosting), and approvals on schedule.
                </li>
                <li>
                  <strong>Direct ad spend:</strong> Unless explicitly agreed otherwise in writing,
                  media budgets paid to Meta, Google, or other ad platforms are billed directly to
                  the client&apos;s own ad account and payment method.
                </li>
                <li>
                  <strong>Compliance:</strong> Clients are responsible for ensuring their products,
                  claims, and offers comply with applicable laws and platform advertising policies.
                </li>
              </ul>
            </section>

            <section className="legal-section">
              <h2>4. Intellectual Property &amp; Ownership</h2>
              <p>
                Once full payment for a project is received, you own the custom website code,
                landing pages, ad creatives, and edited videos produced specifically for your brand,
                excluding any pre-existing third-party libraries, fonts, stock assets, or internal
                agency templates that remain licensed for your use.
              </p>
            </section>

            <section className="legal-section">
              <h2>5. Performance &amp; Results</h2>
              <p>
                Case studies and benchmarks shared on our website reflect real past engagements, not
                a guarantee of identical future results. Paid advertising and conversion performance
                depend on many factors outside any agency&apos;s sole control, including product
                market fit, pricing, seasonality, and platform algorithm changes.
              </p>
            </section>

            <section className="legal-section">
              <h2>6. Payments, Revisions &amp; Cancellations</h2>
              <p>
                Invoices are due according to the schedule in your proposal. Ongoing monthly
                retainers may be paused or cancelled with written notice as outlined in your
                service agreement. Completed milestones and hours already worked remain billable.
              </p>
            </section>

            <section className="legal-section">
              <h2>7. Confidentiality</h2>
              <p>
                We treat your business metrics, ad account data, customer lists, and internal
                workflows as confidential and will not share them outside the team members working
                on your account.
              </p>
            </section>

            <section className="legal-section">
              <h2>8. Contact Information</h2>
              <p>
                If you have questions about these terms before starting a project, please reach out:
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
