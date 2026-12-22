import React from 'react';
import { X, CheckCircle2, ArrowRight, Code, ShieldCheck, TrendingUp } from 'lucide-react';

export default function CaseStudyModal({ project, isOpen, onClose, onStartProject }) {
  if (!isOpen || !project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '820px', padding: '40px' }}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Close case study"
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

        {/* Case Study Header */}
        <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '24px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px', paddingRight: '40px' }}>
            <span className="badge badge-brand">{project.badge}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Industry: {project.industry}</span>
          </div>

          <h2 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', marginBottom: '14px', lineHeight: 1.25 }}>
            {project.title}
          </h2>

          <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {project.summary}
          </p>
        </div>

        {/* 1. Problem & 2. Solution Grid */}
        <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '20px', borderRadius: '10px' }}>
            <div style={{ fontSize: '12px', color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '8px' }}>
              The Business Challenge / Problem
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
              {project.problem}
            </p>
          </div>

          <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '20px', borderRadius: '10px' }}>
            <div style={{ fontSize: '12px', color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, marginBottom: '8px' }}>
              The Engineered Solution
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
              {project.solution}
            </p>
          </div>
        </div>

        {/* 3. Key Features & Modules */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '14px' }}>
            Key Engineered Capabilities & Modules
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '10px' }}>
            {(project.features || []).map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-surface-elevated)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <CheckCircle2 size={16} color="#F25A19" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Technology Stack */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code size={18} color="#F25A19" /> Technologies Leveraged
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(project.techStack || []).map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '12px',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-medium)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 5. Business Outcome */}
        <div style={{ background: 'linear-gradient(135deg, rgba(242, 90, 25, 0.1) 0%, var(--bg-surface-elevated) 100%)', border: '1px solid rgba(242, 90, 25, 0.3)', padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <TrendingUp size={20} color="#F25A19" />
            <h5 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0 }}>Measurable Outcome</h5>
          </div>
          <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            {project.outcome}
          </p>
        </div>

        {/* Final Action CTA */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
            Need a similar custom solution for your business?
          </span>
          <button
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="btn btn-md btn-primary"
          >
            Start a Similar Project <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
