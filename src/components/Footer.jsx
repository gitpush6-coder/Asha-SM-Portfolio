import React, { useState, useRef } from 'react';
import AashaLogo from './AashaLogo';
import { Mail, Phone, MapPin, ArrowUp, Lock } from 'lucide-react';

export default function Footer({ onOpenContact, onSelectService, onOpenAdmin, theme = 'dark', settings }) {
  const [clickCount, setClickCount] = useState(0);
  const [showClickBadge, setShowClickBadge] = useState(false);
  const timerRef = useRef(null);

  const displayCompanyName = settings?.companyName || 'AASHA-SM TECHNOLOGIES PRIVATE LIMITED';
  const displayEmail = settings?.email || 'contact@aashatech.com';
  const displayPhone = settings?.phone || '+91 84849 53288';
  const displayAddress =
    settings?.address ||
    'Madhvendu Apartments, 14 Tapobhumi Society, Dattawadi, Pune, Maharashtra 411030';
  const handleLogoClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    setShowClickBadge(true);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (nextCount >= 5) {
      setClickCount(0);
      setShowClickBadge(false);
      if (onOpenAdmin) {
        onOpenAdmin();
      }
    } else {
      timerRef.current = setTimeout(() => {
        setClickCount(0);
        setShowClickBadge(false);
      }, 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const engineeringServices = [
    'Website Development',
    'Custom Software',
    'Mobile Applications',
    'UI / UX Design'
  ];

  const solutionsServices = [
    'AI & Automation',
    'WhatsApp / API Integration',
    'Payment Integration',
    'QA & Testing'
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: '28px',
        paddingBottom: '22px',
        position: 'relative'
      }}
    >
      <div className="container">

        {/* 5-Column Perfectly Aligned Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.3fr 0.9fr 1.05fr 1.15fr 1.2fr',
            gap: '24px',
            marginBottom: '22px',
            alignItems: 'start'
          }}
          className="footer-grid"
        >
          {/* Col 1: Brand & Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              onClick={handleLogoClick}
              title={displayCompanyName}
              style={{
                cursor: 'pointer',
                position: 'relative',
                display: 'inline-block',
                width: 'fit-content',
                userSelect: 'none',
                transition: 'transform 0.15s ease'
              }}
              className="footer-admin-trigger"
            >
              <AashaLogo height={28} theme={theme} />
              {showClickBadge && clickCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  left: 0,
                  fontSize: '9px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: clickCount >= 4 ? '#10B981' : 'var(--brand-primary)',
                  color: '#ffffff',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.4)',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  zIndex: 20
                }}>
                  {clickCount >= 5 ? 'Opening Admin...' : `Admin Gate: ${clickCount}/5 clicks`}
                </div>
              )}
            </div>
            <p style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0, maxWidth: '280px' }}>
              Architecting mission-critical custom software, high-performance web platforms, and enterprise AI automations.
            </p>
            <div style={{ marginTop: '2px' }}>
              <span className="badge badge-brand" style={{ fontSize: '9.5px', padding: '3px 8px' }}>
                Engineering • Delivery • Support
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {['Home', 'Services', 'About Us', 'Projects', 'Process', 'Industries', 'FAQ'].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '').replace('us', '')}`}
                    style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Engineering Services */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Engineering
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {engineeringServices.map((service, idx) => (
                <li key={idx}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Solutions & Automation */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Solutions & QA
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0 }}>
              {solutionsServices.map((service, idx) => (
                <li key={idx}>
                  <a
                    href="#services"
                    style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact & Action */}
          <div>
            <h4 style={{ fontSize: '0.76rem', color: 'var(--text-primary)', marginBottom: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Direct Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={13} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
                <a href={`mailto:${displayEmail}`} style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
                  {displayEmail}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={13} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
                <a href={`tel:${displayPhone.replace(/[^0-9+]/g, '')}`} style={{ fontSize: '0.80rem', color: 'var(--text-secondary)' }}>
                  {displayPhone}
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={13} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.80rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {displayAddress}
                </span>
              </div>
            </div>

            <div style={{ marginTop: '12px' }}>
              <button
                onClick={onOpenContact}
                className="btn btn-sm btn-outline"
                style={{ width: '100%', fontSize: '0.75rem', padding: '6px 12px', borderRadius: '6px' }}
              >
                Schedule Architectural Review
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.74rem',
            color: 'var(--text-muted)'
          }}
        >
          <div>
            © 2026 {displayCompanyName}. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <a
              href="#privacy"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="#terms"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              Terms of Service
            </a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--brand-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                cursor: 'pointer',
                fontSize: '0.74rem',
                fontWeight: 600,
                padding: 0
              }}
            >
              Back to Top <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1040px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 720px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 22px !important;
          }
        }
      `}</style>
    </footer>
  );
}
