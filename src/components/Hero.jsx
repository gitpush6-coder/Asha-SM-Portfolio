import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Globe, Layers, CreditCard, MessageSquare, ExternalLink, Activity } from 'lucide-react';

const SOLUTIONS_TABS = [
  {
    id: 'web',
    label: 'Web Platforms',
    icon: Globe,
    title: 'Modern Web Apps & Business Portals',
    subtitle: 'High Conversion · SEO',
    metric: '< 1.2s Core Web Vitals',
    description: 'Ultra-fast, responsive web applications built with React 19, custom CSS, and SEO architecture.',
    tags: ['React 19', 'Vite', 'Firestore', 'Tailwind/CSS']
  },
  {
    id: 'erp',
    label: 'Custom ERP',
    icon: Layers,
    title: 'Custom ERP & Workflow Portals',
    subtitle: 'High Scalability · Role Access',
    metric: '99.9% Uptime SLA',
    description: 'Modular enterprise software tailored for operational workflows, role permissions, inventory, and analytics.',
    tags: ['Node.js', 'PostgreSQL', 'Express', 'Docker']
  },
  {
    id: 'payment',
    label: 'Payment APIs',
    icon: CreditCard,
    title: 'Secure Payment Gateway & Subscription APIs',
    subtitle: 'Instant Webhooks · Fintech Grade',
    metric: 'Zero Failure Rate',
    description: 'End-to-end integration for Razorpay, Stripe, automated invoicing, recurring billing, and UPI collections.',
    tags: ['Razorpay', 'Stripe', 'REST APIs', 'Webhooks']
  },
  {
    id: 'ai',
    label: 'AI & WhatsApp',
    icon: MessageSquare,
    title: 'WhatsApp Cloud API & AI Chatbots',
    subtitle: '24/7 Automation · CRM Sync',
    metric: '< 3s Response Time',
    description: 'Official Meta WhatsApp Business Cloud API integration, intelligent auto-replies, and customer lead routing.',
    tags: ['WhatsApp Cloud API', 'OpenAI / LLMs', 'Webhooks', 'Node.js']
  }
];

export default function Hero({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState(SOLUTIONS_TABS[0]);
  return (
    <section
      id="home"
      style={{
        paddingTop: '86px',
        paddingBottom: '36px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Subtle Ambient Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(242, 90, 25, 0.12) 0%, rgba(7, 9, 14, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '36px', alignItems: 'center' }} className="hero-grid">

          {/* Left Column: Value Proposition & Conversion Cluster */}
          <div style={{ minWidth: 0 }}>
            {/* Live Status Pill */}
            <div className="section-badge" style={{ maxWidth: '100%' }}>
              <span className="badge-dot" style={{ backgroundColor: '#10B981', animation: 'pulse 2s infinite', flexShrink: 0 }} />
              <span style={{ minWidth: 0, lineHeight: 1.35 }}>AASHA-SM TECHNOLOGIES • DIGITAL SOLUTIONS</span>
            </div>

            {/* Headline (H1) - Strict PDF alignment */}
            <h1 style={{ marginBottom: '14px', lineHeight: 1.12, letterSpacing: '-0.025em', fontSize: 'clamp(1.75rem, 3.4vw + 0.7rem, 3.2rem)' }}>
              Building Scalable <span className="text-gradient-orange">Digital Solutions</span> & Custom Software For High-Growth Enterprises
            </h1>

            {/* Supporting Copy - Exact PDF Scope */}
            <p style={{ fontSize: '1.05rem', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '640px' }}>
              We engineer mission-critical custom software, high-converting web platforms, mobile applications,
              WhatsApp Business API workflows, secure payment gateways, and autonomous AI automation.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
              <button
                onClick={onOpenContact}
                className="btn btn-md btn-primary"
                style={{ fontSize: '0.92rem', padding: '11px 22px' }}
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </button>

              <a
                href="#projects"
                className="btn btn-md btn-secondary"
                style={{ fontSize: '0.92rem', padding: '11px 20px' }}
              >
                <span>View Our Work</span>
              </a>
            </div>

            {/* Trust Anchors - Compact row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#10B981" />
                <span>Transparent Delivery Roadmap</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#10B981" />
                <span>Custom Architecture (No Templates)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={14} color="#10B981" />
                <span>Responsive Post-Launch Support</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Solutions Hub (Matching Reference Screenshot) */}
          <div style={{ position: 'relative', minWidth: 0 }}>
            <div
              style={{
                borderRadius: '16px',
                background: 'var(--bg-surface-card)',
                border: '1px solid var(--border-medium)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden',
                transition: 'all var(--transition-normal)'
              }}
            >
              {/* Terminal Title Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '12px 18px',
                  borderBottom: '1px solid var(--border-subtle)',
                  background: 'rgba(255, 255, 255, 0.02)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444', flexShrink: 0 }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B', flexShrink: 0 }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
                  <span
                    className="hero-terminal-title"
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      marginLeft: '6px',
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    aasha-sm-technologies // solutions-hub
                  </span>
                </div>

                {/* Live Indicator */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#10B981',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.05em',
                    flexShrink: 0
                  }}
                >
                  <Activity size={13} style={{ animation: 'pulse 1.8s infinite' }} />
                  <span>LIVE</span>
                </div>
              </div>

              {/* Navigation Tabs Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border-subtle)',
                  background: 'rgba(255, 255, 255, 0.01)',
                  overflowX: 'auto',
                  scrollbarWidth: 'none'
                }}
              >
                {SOLUTIONS_TABS.map((tab) => {
                  const isActive = activeTab.id === tab.id;
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 14px',
                        fontSize: '12.5px',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--brand-primary)' : 'var(--text-secondary)',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: isActive ? '2px solid var(--brand-primary)' : '2px solid transparent',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'all var(--transition-fast)'
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
                      }}
                    >
                      <TabIcon size={14} color={isActive ? 'var(--brand-primary)' : 'currentColor'} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Inner Active Solution Card */}
              <div style={{ padding: '18px' }}>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: 'var(--bg-surface-elevated)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  {/* Card Header: Icon + Title/Subtitle + Metric Pill */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 210px', minWidth: 0 }}>
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          background: 'rgba(242, 90, 25, 0.12)',
                          border: '1px solid rgba(242, 90, 25, 0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--brand-primary)',
                          flexShrink: 0
                        }}
                      >
                        <activeTab.icon size={19} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <h4
                          style={{
                            fontSize: '14.5px',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            margin: 0,
                            lineHeight: 1.3
                          }}
                        >
                          {activeTab.title}
                        </h4>
                        <div
                          style={{
                            fontSize: '11.5px',
                            color: 'var(--text-muted)',
                            marginTop: '2px',
                            letterSpacing: '0.01em'
                          }}
                        >
                          {activeTab.subtitle}
                        </div>
                      </div>
                    </div>

                    {/* Green Metric Badge */}
                    <div
                      style={{
                        padding: '3px 9px',
                        borderRadius: '6px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                        color: '#10B981',
                        fontSize: '11px',
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                        maxWidth: '100%'
                      }}
                    >
                      {activeTab.metric}
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '12.5px',
                      lineHeight: 1.55,
                      color: 'var(--text-secondary)',
                      margin: 0
                    }}
                  >
                    {activeTab.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
                    {activeTab.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '11px',
                          fontWeight: 500,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '16px',
                    paddingTop: '6px'
                  }}
                >
                  <a
                    href="#projects"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      transition: 'color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    <span>View Case Studies</span>
                    <ExternalLink size={13} />
                  </a>

                  <button
                    onClick={() => onOpenContact(activeTab.title)}
                    className="btn btn-sm btn-primary"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      padding: '8px 16px',
                      borderRadius: '8px'
                    }}
                  >
                    <span>Inquire Solution</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </section>
  );
}
