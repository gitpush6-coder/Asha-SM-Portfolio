import React from 'react';
import { X, CheckCircle, ArrowRight, Layers, Workflow, PackageCheck } from 'lucide-react';
import { renderServiceIcon } from './ServicesSection';

export default function ServiceDetailModal({ service, isOpen, onClose, onStartProject }) {
  if (!isOpen || !service) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '780px', padding: '40px', maxHeight: '90vh', overflowY: 'auto' }}>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Close service details"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {/* 1. Hero: Service Name + Business Problem Solved + CTA */}
        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '24px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                background: 'rgba(242, 90, 25, 0.12)',
                border: '1px solid rgba(242, 90, 25, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {renderServiceIcon(service.icon, service.id, 28, '#F25A19')}
            </div>
          </div>
          <div>
            <span className="badge badge-brand" style={{ marginBottom: '6px' }}>Service Specification</span>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', margin: 0 }}>{service.title}</h2>
          </div>
        </div>

        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>
          {service.summary}
        </p>

        <button
          onClick={() => {
            onClose();
            onStartProject(service.id);
          }}
          className="btn btn-md btn-primary"
          style={{ marginBottom: '28px' }}
        >
          {service.ctaText} <ArrowRight size={16} />
        </button>

        {/* 2. What We Provide (4-8 Capabilities) */}
        {service.capabilities && (
          <div style={{ marginBottom: '28px' }}>
            <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} color="#F25A19" />
              What We Provide (Granular Capabilities)
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '12px' }}>
              {service.capabilities.map((cap, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-surface-elevated)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <CheckCircle size={16} color="#10B981" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{cap}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Typical Workflow: discovery → design → build → test → launch */}
        {service.workflow && (
          <div style={{ marginBottom: '28px' }}>
            <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Workflow size={18} color="#F25A19" />
              Typical Engineering Workflow
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {service.workflow.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span style={{ fontSize: '0.88rem', padding: '6px 12px', borderRadius: '6px', background: 'rgba(242, 90, 25, 0.08)', border: '1px solid rgba(242, 90, 25, 0.25)', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {idx + 1}. {step}
                  </span>
                  {idx < service.workflow.length - 1 && <span style={{ color: '#64748B' }}>→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* 4. Expected Deliverables & Use Cases */}
        <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
          {service.deliverables && (
            <div style={{ background: 'var(--bg-surface-elevated)', padding: '18px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <h5 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <PackageCheck size={16} color="#F25A19" /> Expected Deliverables
              </h5>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {service.deliverables}
              </p>
            </div>
          )}

          {service.useCases && (
            <div style={{ background: 'var(--bg-surface-elevated)', padding: '18px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
              <h5 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                Target Business Use Cases
              </h5>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {service.useCases}
              </p>
            </div>
          )}
        </div>

        {/* Final Enquiry CTA */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Ready to explore this capability for your organization?
          </span>
          <button
            onClick={() => {
              onClose();
              onStartProject(service.id);
            }}
            className="btn btn-md btn-primary"
          >
            {service.ctaText} Now <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}

