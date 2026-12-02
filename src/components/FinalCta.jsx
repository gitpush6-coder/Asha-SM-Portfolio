import React from 'react';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';

export default function FinalCta({ onOpenContact, settings }) {
  const waNumber = (settings?.whatsapp || settings?.phone || '+91 84849 53288').replace(/[^0-9]/g, '');
  return (
    <section id="contact" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        
        <div
          className="card"
          style={{
            padding: '36px 24px',
            textAlign: 'center',
            background: 'radial-gradient(ellipse at 50% 0%, rgba(242, 90, 25, 0.18) 0%, var(--bg-surface-elevated) 75%)',
            border: '1px solid rgba(242, 90, 25, 0.25)',
            borderRadius: '16px',
            boxShadow: 'var(--shadow-card)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Subtle Ambient Glow */}
          <div
            style={{
              position: 'absolute',
              top: '-80px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '400px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(242, 90, 25, 0.2) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none'
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
            <div className="section-badge" style={{ marginBottom: '12px' }}>
              <Sparkles size={13} />
              <span>Let's Build Something Exceptional</span>
            </div>

            <h2 style={{ fontSize: 'clamp(1.8rem, 2.8vw + 0.8rem, 2.5rem)', marginBottom: '10px', color: 'var(--text-primary)', lineHeight: 1.18 }}>
              Have an idea? <span className="text-gradient-orange">Let's build it.</span>
            </h2>

            <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '22px' }}>
              Partner with AASHA-SM TECHNOLOGIES to architect robust software, high-converting websites, 
              and automated workflows engineered for measurable business growth.
            </p>

            {/* 3 Conversion Buttons as per PDF Section 13 */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              {/* Button 1: Start a Project */}
              <button
                onClick={onOpenContact}
                className="btn btn-md btn-primary"
                style={{ padding: '11px 24px', fontSize: '0.92rem' }}
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </button>

              {/* Button 2: WhatsApp */}
              <a
                href={`https://wa.me/${waNumber}?text=Hello%20AASHA-SM%20Technologies,%20I%20have%20an%20idea%20and%20would%20like%20to%20discuss%20a%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md btn-whatsapp"
                style={{ padding: '11px 20px', fontSize: '0.92rem' }}
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            <div style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Direct engineering consultation • Detailed proposal within 24 hours • NDA available
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
