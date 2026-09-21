import React from 'react';
import { CheckCircle2, Users2, Clock, Shield } from 'lucide-react';

export default function TrustStrip() {
  const metrics = [
    {
      icon: <CheckCircle2 size={18} color="#F25A19" />,
      number: '100%',
      label: 'Custom Engineering',
      subtext: 'No rigid generic templates'
    },
    {
      icon: <Shield size={18} color="#F25A19" />,
      number: '7-Stage',
      label: 'Verified Delivery Flow',
      subtext: 'From analysis to support'
    },
    {
      icon: <Users2 size={18} color="#F25A19" />,
      number: 'End-to-End',
      label: 'Enterprise Solutions',
      subtext: 'Software, web, mobile & AI'
    },
    {
      icon: <Clock size={18} color="#F25A19" />,
      number: '24/7 SLA',
      label: 'Dedicated Support',
      subtext: 'Proactive system maintenance'
    }
  ];

  return (
    <section
      style={{
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-surface-elevated)',
        padding: '18px 0',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            alignItems: 'center'
          }}
          className="trust-grid"
        >
          {metrics.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '6px 12px',
                borderRight: idx !== 3 ? '1px solid var(--border-subtle)' : 'none'
              }}
              className="trust-item"
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(242, 90, 25, 0.1)',
                  border: '1px solid rgba(242, 90, 25, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                {item.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
                  {item.number}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '2px' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '1px' }}>
                  {item.subtext}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .trust-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .trust-item {
            border-right: none !important;
          }
        }
        @media (max-width: 540px) {
          .trust-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
