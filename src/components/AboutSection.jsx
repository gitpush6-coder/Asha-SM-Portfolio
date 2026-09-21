import React from 'react';
import { 
  CheckCircle, 
  Code2, 
  Eye, 
  Cpu, 
  Headphones, 
  ShieldAlert, 
  ArrowRight, 
  Sparkles,
  Award,
  Users
} from 'lucide-react';

export default function AboutSection({ onOpenContact }) {
  const differentiators = [
    {
      icon: <Code2 size={18} color="#F25A19" />,
      title: '100% Custom Engineering',
      desc: 'We engineer custom code tailored to your exact business workflow and operational requirements — avoiding rigid cookie-cutter templates.',
      image: '/images/differentiators/custom-engineering.jpg'
    },
    {
      icon: <Eye size={18} color="#F25A19" />,
      title: 'Transparent Delivery Process',
      desc: 'Weekly milestone demos, clear sprint progress tracking, and open communication channels keep you in control at every stage.',
      image: '/images/differentiators/transparent-delivery.jpg'
    },
    {
      icon: <Cpu size={18} color="#F25A19" />,
      title: 'Scalable Enterprise Architecture',
      desc: 'Modular cloud foundations, optimized database schemas, and microservices built to seamlessly handle your business growth.',
      image: '/images/differentiators/enterprise-architecture.jpg'
    },
    {
      icon: <Headphones size={18} color="#F25A19" />,
      title: 'Responsive Post-Launch Support',
      desc: 'We don’t abandon you after launch. Our dedicated technical support and monitoring ensure ongoing reliability and enhancements.',
      image: '/images/differentiators/post-launch-support.jpg'
    },
    {
      icon: <CheckCircle size={18} color="#F25A19" />,
      title: 'Rigorous Quality Assurance (QA)',
      desc: 'Multi-stage validation covering functional, API, responsive, regression, and security checks before any line of code enters production.',
      image: '/images/differentiators/quality-assurance.jpg'
    }
  ];

  const values = [
    { name: 'Quality', desc: 'Crafting reliable, well-tested code without technical shortcuts.' },
    { name: 'Transparency', desc: 'Honest communication, transparent timelines, and clear estimates.' },
    { name: 'Innovation', desc: 'Leveraging modern frameworks, AI workflows, and cloud technologies.' },
    { name: 'Collaboration', desc: 'Working as your dedicated in-house software engineering partner.' },
    { name: 'Continuous Improvement', desc: 'Iterating, monitoring, and upgrading systems for long-term ROI.' }
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'rgba(10, 13, 20, 0.4)' }}>
      <div className="container">
        
        {/* ================================================================= */}
        {/* 05 — WHO WE ARE */}
        {/* ================================================================= */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '32px', alignItems: 'center', marginBottom: '36px' }} className="about-grid">
          <div>
            <div className="section-badge">
              <span>05 • Who We Are</span>
            </div>
            <h2 style={{ marginBottom: '12px', lineHeight: 1.2, fontSize: 'clamp(1.7rem, 2.4vw + 0.6rem, 2.3rem)' }}>
              Engineering High-Trust <span className="text-gradient-orange">Software & Digital Solutions</span> For Growing Enterprises
            </h2>
            <p style={{ marginBottom: '12px', fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong>AASHA-SM TECHNOLOGIES PRIVATE LIMITED</strong> is a technology partner committed to engineering 
              custom software, responsive web applications, mobile apps, and business automations that deliver concrete business outcomes.
            </p>
            <p style={{ marginBottom: '20px', fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              We bridge strategic business objectives with enterprise-grade software architecture. By combining clean frontend development, 
              robust backend APIs, WhatsApp Business automation, and modern AI capabilities, we help businesses eliminate operational bottlenecks.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={onOpenContact} className="btn btn-sm btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                Talk to Our Team <ArrowRight size={14} />
              </button>
              <a href="#process" className="btn btn-sm btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                View Our 7-Stage Process
              </a>
            </div>
          </div>

          {/* Company Values Card - Sleek & Compact */}
          <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-card)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} color="#F25A19" />
              Our Core Company Values
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {values.map((val, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F25A19', marginTop: '6px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ color: 'var(--text-primary)', fontSize: '0.88rem' }}>{val.name}: </strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>{val.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: '0.78rem', color: '#64748B' }}>Engineering • Design • QA • Support</div>
              <span className="badge badge-brand" style={{ fontSize: '10px', padding: '2px 7px' }}>AASHA-SM Tech</span>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 06 — WHY CHOOSE US */}
        {/* ================================================================= */}
        <div>
          <div className="section-header" style={{ marginBottom: '24px' }}>
            <div className="section-badge">
              <span>06 • Why Choose Us</span>
            </div>
            <h2 className="section-title">
              Practical Differentiators That Set Us Apart
            </h2>
            <p className="section-subtitle">
              We focus on technical rigor, transparent execution, and long-term partnership rather than superficial promises.
            </p>
          </div>

          {/* 5 Feature Cards in ONE Horizontal Line on Desktop with Premium Images */}
          <div
            className="differentiators-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '14px',
              alignItems: 'stretch'
            }}
          >
            {differentiators.map((diff, idx) => (
              <div
                key={idx}
                className="card differentiator-card"
                style={{
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  justifyContent: 'flex-start',
                  overflow: 'hidden',
                  borderRadius: '14px',
                  background: 'var(--bg-surface-card)',
                  border: '1px solid var(--border-medium)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative'
                }}
              >
                {/* Visual Image Header */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '115px',
                    overflow: 'hidden',
                    backgroundColor: '#07090E'
                  }}
                >
                  <img
                    src={diff.image}
                    alt={diff.title}
                    className="differentiator-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.4s ease'
                    }}
                    loading="lazy"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.1) 0%, rgba(7, 9, 14, 0.75) 100%)',
                      pointerEvents: 'none'
                    }}
                  />
                  {/* Floating Icon Badge on Image */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '12px',
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(14, 18, 27, 0.9)',
                      border: '1px solid rgba(242, 90, 25, 0.4)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                      zIndex: 2
                    }}
                  >
                    {diff.icon}
                  </div>
                </div>

                {/* Card Content Area */}
                <div
                  style={{
                    padding: '14px 14px 16px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1
                  }}
                >
                  <h4
                    style={{
                      fontSize: '0.88rem',
                      marginBottom: '6px',
                      color: 'var(--text-primary)',
                      fontWeight: 700,
                      lineHeight: 1.35
                    }}
                  >
                    {diff.title}
                  </h4>
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      marginTop: 'auto',
                      margin: 0
                    }}
                  >
                    {diff.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .differentiator-card:hover {
          border-color: rgba(242, 90, 25, 0.5) !important;
          transform: translateY(-3px);
          box-shadow: 0 12px 28px -5px rgba(242, 90, 25, 0.18) !important;
        }
        .differentiator-card:hover .differentiator-img {
          transform: scale(1.08);
        }
        @media (max-width: 1100px) {
          .differentiators-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 768px) {
          .differentiators-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }
        @media (max-width: 480px) {
          .differentiators-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
