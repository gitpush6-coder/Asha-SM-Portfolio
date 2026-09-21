import React from 'react';
import { ShoppingCart, GraduationCap, HeartPulse, Briefcase, Rocket, ArrowRight } from 'lucide-react';

export default function IndustriesSection({ onOpenContact }) {
  const industries = [
    {
      icon: <ShoppingCart size={28} color="#F25A19" />,
      title: 'Retail & E-Commerce',
      challenges: 'High checkout drop-offs, inventory sync discrepancies across multiple sales channels, and delayed customer order alerts.',
      solution: 'Custom e-commerce platforms, official WhatsApp Business API order tracking, payment gateway failovers, and centralized inventory ledgers.'
    },
    {
      icon: <GraduationCap size={28} color="#F25A19" />,
      title: 'Education & EdTech',
      challenges: 'Manual student record tracking, delayed fee collection notifications, and disconnected course materials.',
      solution: 'Custom Learning Management Systems (LMS), automated tuition fee payment links via WhatsApp/SMS, and digital student performance portals.'
    },
    {
      icon: <HeartPulse size={28} color="#F25A19" />,
      title: 'Healthcare & Diagnostics',
      challenges: 'Long waiting lines at diagnostic centers, slow paper report distribution, and disjointed clinic appointments.',
      solution: 'Patient appointment booking portals, automated test-ready WhatsApp alerts, secure digital health record vaults, and clinic CRM systems.'
    },
    {
      icon: <Briefcase size={28} color="#F25A19" />,
      title: 'Corporate & Field Services',
      challenges: 'Disconnected field teams, delayed client job completion signoffs, and manual invoice reconciliations.',
      solution: 'Offline-ready mobile field apps, role-based internal approval workflows, real-time GPS dispatching, and automated GST billing.'
    },
    {
      icon: <Rocket size={28} color="#F25A19" />,
      title: 'Startups & Scaleups',
      challenges: 'Need to rapidly build an investor-ready MVP with limited technical resources without accumulating heavy technical debt.',
      solution: 'Full-stack MVP sprint engineering, scalable cloud architecture, modern design systems, and rapid time-to-market deployments.'
    }
  ];

  return (
    <section id="industries" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>09 • Industries & Solutions</span>
          </div>
          <h2 className="section-title">
            Mapping Engineering Capabilities to <span className="text-gradient-orange">Real Business Domains</span>
          </h2>
          <p className="section-subtitle">
            We understand the distinct operational bottlenecks across major industries and tailor software solutions that solve them permanently.
          </p>
        </div>

        {/* Industries Grid - Compact */}
        <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px' }}>
          {industries.map((ind, idx) => (
            <div key={idx} className="card card-interactive" style={{ padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'rgba(242, 90, 25, 0.1)',
                      border: '1px solid rgba(242, 90, 25, 0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {ind.icon}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    {ind.title}
                  </h3>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <div style={{ fontSize: '10px', color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: '2px' }}>
                    Industry Challenge
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {ind.challenges}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '10px', color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, marginBottom: '2px' }}>
                    Engineered Solution
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.45 }}>
                    {ind.solution}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '14px', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
                <button
                  onClick={onOpenContact}
                  className="btn btn-sm btn-ghost"
                  style={{ color: 'var(--brand-primary)', padding: 0, fontSize: '0.8rem' }}
                >
                  Discuss Solution For {ind.title.split(' ')[0]} <ArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
