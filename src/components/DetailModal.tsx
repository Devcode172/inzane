import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CaseStudyItem, ServiceItem } from '../data/agencyData';
import './DetailModal.css';

interface DetailModalProps {
  service: ServiceItem | null;
  caseStudy: CaseStudyItem | null;
  onClose: () => void;
  onRequestProposal: (topic: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  service,
  caseStudy,
  onClose,
  onRequestProposal,
}) => {
  if (!service && !caseStudy) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        {service && (
          <div className="modal-content">
            <span className="eyebrow">SERVICE BREAKDOWN</span>
            <h3 className="modal-title">{service.title}</h3>
            <p className="modal-desc">{service.description}</p>

            <ul className="modal-list">
              {service.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#fb2000" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-primary btn-primary--full"
              onClick={() => {
                onClose();
                onRequestProposal(service.title);
              }}
            >
              Get a Proposal for {service.title}
            </button>
          </div>
        )}

        {caseStudy && (
          <div className="modal-content">
            <span className="eyebrow">{caseStudy.industry} • CASE STUDY</span>
            <h3 className="modal-title">{caseStudy.title}</h3>
            <p className="modal-tags">{caseStudy.tags.join(' / ')}</p>

            <div className="modal-metrics-row">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="modal-metric-box">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="modal-block">
              <h4>The Challenge</h4>
              <p>{caseStudy.challenge}</p>
            </div>
            <div className="modal-block">
              <h4>Our Solution</h4>
              <p>{caseStudy.solution}</p>
            </div>

            <button
              type="button"
              className="btn-primary btn-primary--full"
              onClick={() => {
                onClose();
                onRequestProposal(`Results like ${caseStudy.client}`);
              }}
            >
              Achieve Similar Results
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
