import React, { useState, useEffect } from 'react';
import AashaLogo from './AashaLogo';
import { MessageSquare, ArrowRight, Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({ onOpenContact, theme = 'dark', onToggleTheme, settings }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waNumber = (settings?.whatsapp || settings?.phone || '+91 84849 53288').replace(/[^0-9]/g, '');

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Industries', href: '#industries', id: 'industries' },
    { label: 'Tech Stack', href: '#tech', id: 'tech' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section on scroll
      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPos) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.94)' : 'rgba(7, 9, 14, 0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: theme === 'light' ? '0 2px 14px rgba(0, 0, 0, 0.05)' : 'none',
          padding: isScrolled ? '10px 0' : '14px 0'
        }}
      >
        {/* Center Bottom Orange Glow Line & Downward Light Beam (Matching Reference Header) */}
        <div
          style={{
            position: 'absolute',
            bottom: '-1px',
            left: '15%',
            right: '15%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent 0%, rgba(242, 90, 25, 0.9) 50%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 1
          }}
        />

        {/* Ambient Downward Light Beam Flare */}
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '460px',
            height: '28px',
            background: 'radial-gradient(ellipse 400px 25px at 50% 0%, rgba(242, 90, 25, 0.38) 0%, rgba(242, 90, 25, 0.12) 45%, transparent 80%)',
            pointerEvents: 'none',
            filter: 'blur(3px)',
            zIndex: 0
          }}
        />

        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 2
          }}
        >
          {/* Official Company Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            style={{
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0
            }}
          >
            <AashaLogo height={34} theme={theme} />
          </a>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px'
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const defaultColor = theme === 'light' ? '#334155' : '#CBD5E1';
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    position: 'relative',
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? '#F25A19' : defaultColor,
                    transition: 'color 0.2s ease',
                    padding: '6px 2px',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.color = '#F25A19';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = defaultColor;
                  }}
                >
                  {link.label}

                  {/* Active Link Underline Indicator matching reference */}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: 0,
                        right: 0,
                        height: '2px',
                        backgroundColor: '#F25A19',
                        borderRadius: '2px',
                        boxShadow: '0 0 8px rgba(242, 90, 25, 0.8)'
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Pathways */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0
            }}
            className="desktop-actions"
          >
            {/* Button 1: WhatsApp (Solid Vibrant Green with soft glow) */}
            <a
              href={`https://wa.me/${waNumber}?text=Hello%20AASHA-SM%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#00B66E',
                color: '#FFFFFF',
                fontSize: '0.80rem',
                fontWeight: 600,
                padding: '6px 14px',
                borderRadius: '8px',
                boxShadow: '0 0 14px rgba(0, 182, 110, 0.35)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#00C853';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 0 18px rgba(0, 182, 110, 0.55)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#00B66E';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 0 14px rgba(0, 182, 110, 0.35)';
              }}
              title="Instant WhatsApp Consultation"
            >
              <MessageSquare size={14} color="#FFFFFF" />
              <span>WhatsApp</span>
            </a>

            {/* Button 2: Theme Toggle Button (Light ☀️ / Dark 🌙 Mode) */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Dark/Light Mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: theme === 'light' ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)',
                color: theme === 'light' ? '#0F172A' : '#F8FAFC',
                border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.14)' : '1px solid rgba(255, 255, 255, 0.18)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--brand-primary)';
                e.currentTarget.style.color = 'var(--brand-primary)';
                e.currentTarget.style.transform = 'scale(1.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = theme === 'light' ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.18)';
                e.currentTarget.style.color = theme === 'light' ? '#0F172A' : '#F8FAFC';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Button 3: Start a Project (Brand Orange Gradient + Arrow) */}
            <button
              onClick={onOpenContact}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg, #FF6619 0%, #F25A19 100%)',
                color: '#FFFFFF',
                border: 'none',
                fontSize: '0.80rem',
                fontWeight: 700,
                padding: '7px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                boxShadow: '0 0 16px rgba(242, 90, 25, 0.4)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 0 22px rgba(242, 90, 25, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 0 16px rgba(242, 90, 25, 0.4)';
              }}
            >
              <span>Start a Project</span>
              <ArrowRight size={14} color="#FFFFFF" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle navigation"
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              color: theme === 'light' ? '#0F172A' : '#F8FAFC',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '58px',
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: theme === 'light' ? '#FFFFFF' : '#07090E',
            borderTop: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)',
            zIndex: 999,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const linkColor = isActive ? '#F25A19' : (theme === 'light' ? '#0F172A' : '#CBD5E1');
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: isActive ? 700 : 500,
                    color: linkColor,
                    padding: '8px 0',
                    borderBottom: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.06)' : '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#F25A19' }} />}
                </a>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px', paddingTop: '16px', borderTop: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)' }}>
            <a
              href={`https://wa.me/${waNumber}?text=Hello%20AASHA-SM%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                backgroundColor: '#00B66E',
                color: '#FFFFFF',
                padding: '10px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              <MessageSquare size={16} />
              <span>WhatsApp Consultation</span>
            </a>

            {/* Mobile Theme Toggle */}
            <button
              onClick={() => {
                onToggleTheme();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                backgroundColor: theme === 'light' ? '#F1F5F9' : 'rgba(255, 255, 255, 0.05)',
                color: theme === 'light' ? '#0F172A' : '#FFFFFF',
                border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255, 255, 255, 0.15)',
                padding: '10px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'linear-gradient(135deg, #FF6619 0%, #F25A19 100%)',
                color: '#FFFFFF',
                border: 'none',
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer'
              }}
            >
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1180px) {
          .desktop-nav {
            gap: 14px !important;
          }
          .desktop-nav a {
            font-size: 0.80rem !important;
          }
        }
        @media (max-width: 1024px) {
          .desktop-nav,
          .desktop-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
