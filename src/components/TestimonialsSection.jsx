import React from 'react';
import { Quote, CheckCircle2, Building2 } from 'lucide-react';

export default function TestimonialsSection({ testimonials = null }) {
  const defaultTestimonials = [
    {
      quote: "AASHA-SM TECHNOLOGIES delivered our custom ERP system within our exact milestone schedule. Their 7-step roadmap gave us complete visibility from database design to staff rollout.",
      author: "Senior Operations Director",
      company: "Manufacturing & Distribution Client",
      service: "Custom ERP & Workflow Suite"
    },
    {
      quote: "The WhatsApp Cloud API integration transformed our retail operations. Our customer support response time dropped significantly, and order confirmations are fully automated.",
      author: "Founder & Head of Growth",
      company: "Omnichannel Consumer Brand",
      service: "WhatsApp & API Integration"
    },
    {
      quote: "Their team engineered a clean, modern web application that passed all our QA security and cross-device testing with flying colors. Responsive, transparent, and technically rigorous.",
      author: "Technical Product Lead",
      company: "Healthcare Solutions Partner",
      service: "Web Application & QA Testing"
    }
  ];

  const list = (testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials).filter(t => t.visible !== false);

  return (
    <section id="testimonials" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>11 • Client Proof & Trust</span>
          </div>
          <h2 className="section-title">
            Trusted by Business Leaders Across <span className="text-gradient-orange">High-Growth Verticals</span>
          </h2>
          <p className="section-subtitle">
            Authentic client feedback reflecting our commitment to engineering excellence, transparent communication, and long-term reliability.
          </p>
        </div>

        {/* Testimonials Grid - Compact & Clean */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
          {list.map((t, idx) => (
            <div
              key={idx}
              className="card card-interactive"
              style={{
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <Quote size={22} color="#F25A19" style={{ opacity: 0.6, marginBottom: '10px' }} />
                <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.55, marginBottom: '14px' }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                  {t.author}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                  <Building2 size={13} color="#64748B" />
                  <span>{t.company}</span>
                </div>
                <div style={{ marginTop: '8px' }}>
                  <span className="badge badge-brand" style={{ fontSize: '10px', padding: '2px 7px' }}>
                    {t.service}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
