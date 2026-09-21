import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection({ onOpenContact, faqs = null }) {
  const [openIndex, setOpenIndex] = useState(0);

  const initialFaqs = [
    {
      q: 'What typical project timelines do you work with?',
      a: 'Project timelines depend on the scope and complexity of your requirements. A custom responsive website or landing page typically takes 2 to 4 weeks, while comprehensive custom software (CRM/ERP), cross-platform mobile apps, or multi-step AI automations range from 6 to 12 weeks. During Step 02 (Strategy), we provide a detailed sprint roadmap with clear milestone delivery dates.'
    },
    {
      q: 'Can you integrate with our existing ERP, CRM, or third-party APIs?',
      a: 'Yes. Seamless integration is a core strength. We build custom API connectors, webhooks, and middleware to synchronize data across existing legacy databases, third-party CRMs, payment gateways, and WhatsApp Business API without interrupting your day-to-day operations.'
    },
    {
      q: 'Who owns the source code and intellectual property (IP)?',
      a: 'You own 100% of the source code, digital assets, and intellectual property. Upon project completion and final milestone sign-off, we transfer full repository ownership, environment configurations, and technical documentation directly to your organization.'
    },
    {
      q: 'Do you provide ongoing maintenance and technical support after launch?',
      a: 'Yes. As detailed in Step 07 of our Delivery Flow, we offer proactive post-launch maintenance, 24/7 uptime monitoring, security patches, regular database backups, and feature enhancements governed by dedicated Service Level Agreements (SLAs).'
    },
    {
      q: 'How does AASHA-SM TECHNOLOGIES ensure software quality and security?',
      a: 'We conduct comprehensive multi-stage Quality Assurance (QA) before any code reaches production. This includes functional testing, regression suites, cross-browser and mobile device validation, API payload stress testing, and security checks to eliminate vulnerabilities.'
    },
    {
      q: 'How do we begin a project with AASHA-SM TECHNOLOGIES?',
      a: 'You can start immediately by clicking the "Start a Project" button, contacting us directly via WhatsApp, or giving our engineering office a phone call. We will schedule an initial requirements discovery session within 24 hours to analyze your scope and present an architectural plan.'
    }
  ];

  const faqList = (faqs && faqs.length > 0 ? faqs : initialFaqs).filter(f => f.published !== false);

  return (
    <section id="faq" className="section" style={{ backgroundColor: 'transparent' }}>
      <div className="container" style={{ maxWidth: '1180px' }}>
        
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '32px' }}>
          <div className="section-badge">
            <span>12 • Frequently Asked Questions</span>
          </div>
          <h2 className="section-title">
            Answers to Common <span className="text-gradient-orange">Pre-Sale & Technical Queries</span>
          </h2>
          <p className="section-subtitle">
            Clear, transparent answers about how we collaborate, deliver, and support your software solutions.
          </p>
        </div>

        {/* FAQ Accordion List - Crisp Elevated Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="faq-card"
                style={{
                  borderRadius: '12px',
                  background: isOpen ? 'var(--bg-surface-elevated)' : 'var(--bg-surface-card)',
                  border: isOpen ? '1px solid rgba(242, 90, 25, 0.5)' : '1px solid var(--border-medium)',
                  boxShadow: isOpen ? '0 8px 24px -6px rgba(242, 90, 25, 0.18)' : '0 2px 8px rgba(0, 0, 0, 0.2)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    padding: '18px 22px',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '7px',
                        background: isOpen ? 'var(--brand-primary)' : 'rgba(242, 90, 25, 0.12)',
                        color: isOpen ? '#FFFFFF' : 'var(--brand-primary)',
                        fontSize: '12px',
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3
                      style={{
                        fontSize: '1.02rem',
                        color: isOpen ? 'var(--brand-primary)' : 'var(--text-primary)',
                        fontWeight: 600,
                        lineHeight: 1.4,
                        margin: 0,
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {faq.q}
                    </h3>
                  </div>

                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: isOpen ? 'rgba(242, 90, 25, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                      border: isOpen ? '1px solid rgba(242, 90, 25, 0.3)' : '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? 'var(--brand-primary)' : 'var(--text-muted)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'all 0.25s ease',
                      flexShrink: 0
                    }}
                  >
                    <ChevronDown size={17} />
                  </div>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 24px 20px 64px',
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '14px'
                    }}
                  >
                    <p
                      style={{
                        fontSize: '0.94rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.65,
                        margin: 0
                      }}
                    >
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner - Clean & Styled */}
        <div
          style={{
            marginTop: '28px',
            textAlign: 'center',
            padding: '16px 24px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface-card)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px'
          }}
        >
          <HelpCircle size={18} color="var(--brand-primary)" />
          <span style={{ fontSize: '0.90rem', color: 'var(--text-secondary)' }}>
            Have a specific technical or custom architecture requirement?
          </span>
          <button
            onClick={onOpenContact}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--brand-primary)',
              fontWeight: 700,
              fontSize: '0.90rem',
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: 0,
              marginLeft: '4px'
            }}
          >
            Ask Our Engineering Team Directly →
          </button>
        </div>

      </div>

      <style>{`
        .faq-card:hover {
          border-color: rgba(242, 90, 25, 0.4) !important;
        }
        @media (max-width: 640px) {
          .faq-card button {
            padding: 14px 16px !important;
          }
          .faq-card div[style*="padding: 0 24px 20px 64px"] {
            padding-left: 18px !important;
            padding-right: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
