import React, { useState } from 'react';
import { 
  FileSearch, 
  Compass, 
  PenTool, 
  Code, 
  CheckCheck, 
  Rocket, 
  LifeBuoy,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Analysis',
      icon: <FileSearch size={22} />,
      clientJourney: 'Client shares idea, current business bottleneck, and project expectations.',
      deliverables: 'Detailed requirements documentation, project scope, technical feasibility analysis, and defined user roles.'
    },
    {
      num: '02',
      title: 'Strategy',
      icon: <Compass size={22} />,
      clientJourney: 'Client reviews implementation plan, architecture proposal, and milestone estimates.',
      deliverables: 'System architecture diagram, development roadmap, database ERD schema, technology stack selection, and milestone estimates.'
    },
    {
      num: '03',
      title: 'Design',
      icon: <PenTool size={22} />,
      clientJourney: 'Client reviews interactive wireframes, component design systems, and responsive layouts.',
      deliverables: 'Interactive wireframes, clickable UI/UX prototype, design system tokens, and mobile-first responsive interfaces.'
    },
    {
      num: '04',
      title: 'Development',
      icon: <Code size={22} />,
      clientJourney: 'Client receives regular weekly milestone sprint demonstrations on live staging URLs.',
      deliverables: 'Clean frontend UI code, backend microservices, database schemas, REST APIs, WhatsApp/payment integrations, and documentation.'
    },
    {
      num: '05',
      title: 'QA & Testing',
      icon: <CheckCheck size={22} />,
      clientJourney: 'Client reviews staging validation results and conducts user acceptance testing (UAT).',
      deliverables: 'Functional, API, responsive multi-device, regression, and security checks with a comprehensive QA sign-off audit.'
    },
    {
      num: '06',
      title: 'Deployment',
      icon: <Rocket size={22} />,
      clientJourney: 'Client grants go-live approval and provides domain / cloud DNS access credentials.',
      deliverables: 'Cloud production hosting, domain SSL configuration, environment variables, database indexing, and live release launch.'
    },
    {
      num: '07',
      title: 'Support',
      icon: <LifeBuoy size={22} />,
      clientJourney: 'Client enjoys post-launch peace of mind with continuous collaboration and assistance.',
      deliverables: 'Bug fixes, uptime monitoring, server performance tuning, periodic maintenance, and feature enhancements under SLA.'
    }
  ];

  return (
    <section id="process" className="section" style={{ backgroundColor: 'rgba(7, 9, 14, 0.6)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>08 • Project Delivery Flow</span>
          </div>
          <h2 className="section-title">
            Our Transparent <span className="text-gradient-orange">7-Stage Roadmap</span> From Concept to Scale
          </h2>
          <p className="section-subtitle">
            Every project follows our structured delivery framework mapping your client journey directly to concrete internal engineering deliverables.
          </p>
        </div>

        {/* Step Selector Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            marginBottom: '20px'
          }}
        >
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className="btn btn-sm"
              style={{
                backgroundColor: activeStep === idx ? 'var(--brand-primary)' : 'var(--bg-surface-elevated)',
                color: activeStep === idx ? '#FFFFFF' : 'var(--text-secondary)',
                borderColor: activeStep === idx ? 'var(--brand-primary)' : 'var(--border-medium)',
                fontWeight: 600,
                fontSize: '0.78rem',
                padding: '6px 12px',
                gap: '6px'
              }}
            >
              <span style={{ opacity: 0.8, fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>{step.num}</span>
              <span>{step.title}</span>
            </button>
          ))}
        </div>

        {/* Active Stage Detailed Breakdown Card - Sleek & Compact */}
        <div
          className="card"
          style={{
            padding: '22px',
            background: 'var(--bg-surface-card)',
            border: '1px solid rgba(242, 90, 25, 0.2)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'center' }} className="process-details-grid">
            
            {/* Left: Client Journey */}
            <div style={{ paddingRight: '16px', borderRight: '1px solid var(--border-subtle)' }} className="process-col-left">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span className="badge badge-brand" style={{ fontSize: '11px', padding: '3px 8px' }}>
                  Stage {steps[activeStep].num} • {steps[activeStep].title}
                </span>
                <span style={{ fontSize: '11px', color: '#10B981', fontWeight: 600 }}>Client Interaction</span>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                What You Experience (Client Journey)
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
                {steps[activeStep].clientJourney}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <ShieldCheck size={15} color="#F25A19" />
                <span>Continuous communication & zero hidden surprises</span>
              </div>
            </div>

            {/* Right: Internal Deliverables */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F25A19' }} />
                <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)', fontWeight: 700 }}>
                  Internal Deliverables
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                What Our Engineering Team Delivers
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '14px' }}>
                {steps[activeStep].deliverables}
              </p>

              <div style={{ display: 'flex', gap: '10px' }}>
                {activeStep > 0 && (
                  <button
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="btn btn-sm btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    ← {steps[activeStep - 1].title}
                  </button>
                )}
                {activeStep < steps.length - 1 && (
                  <button
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="btn btn-sm btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    Next: {steps[activeStep + 1].title} →
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 860px) {
          .process-details-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .process-col-left {
            padding-right: 0 !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-bottom: 24px;
          }
        }
      `}</style>
    </section>
  );
}
