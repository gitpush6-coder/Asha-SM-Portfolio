import React, { useState } from 'react';
import { X, CheckCircle2, MessageSquare, Phone, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { addLeadToFirestore } from '../firebaseStore';

export default function ContactModal({ isOpen, onClose, preselectedService = '', settings }) {
  const waNumber = (settings?.whatsapp || settings?.phone || '+91 84849 53288').replace(/[^0-9]/g, '');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    service: preselectedService || 'custom-software',
    projectType: '',
    budget: 'growth',
    contactMethod: 'whatsapp',
    message: '',
    consent: true
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone / WhatsApp number is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.projectType.trim()) newErrors.projectType = 'Please specify your project type / requirement';
    if (!formData.message.trim()) newErrors.message = 'Please provide a brief project description';
    if (!formData.consent) newErrors.consent = 'Please agree to the privacy policy';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError('');
    setSubmitting(true);

    try {
      await addLeadToFirestore({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        projectType: formData.projectType,
        budget: formData.budget,
        contactMethod: formData.contactMethod,
        message: formData.message
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Firestore lead submission failed:', err);
      setSubmitError(
        err?.code === 'permission-denied'
          ? 'Unable to submit inquiry due to database permissions. Please retry later or contact us directly.'
          : `Unable to submit inquiry (${err?.message || 'network error'}). Please try again without losing your details.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '36px' }}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Close contact form"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="section-badge" style={{ marginBottom: '12px' }}>
              <span>Start a Project • Inquiries</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '8px', color: 'var(--text-primary)', paddingRight: '36px' }}>
              Let’s Architect Your Next Solution
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Fill out the qualification details below. Our engineering leads will review your requirements 
              and respond within 24 hours with an architectural roadmap.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              {/* Row 1: Name & Phone */}
              <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.name}</span>}
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  {errors.phone && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.phone}</span>}
                </div>
              </div>

              {/* Row 2: Email & Company */}
              <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Business Email *</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  {errors.email && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.email}</span>}
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">
                    Company Name <span className="optional">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>

              {/* Row 3: Interested Service & Project Type */}
              <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Interested Service *</label>
                  <select
                    className="form-select"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="custom-software">Custom Software (CRM, HRM, ERP)</option>
                    <option value="website-development">Website Development (Responsive, SEO)</option>
                    <option value="mobile-applications">Mobile Applications (Android, iOS)</option>
                    <option value="ai-automation">AI & Automation (Chatbots, Workflows)</option>
                    <option value="whatsapp-api">WhatsApp / API Integration</option>
                    <option value="payment-integration">Payment Gateway Integration</option>
                    <option value="ui-ux-design">UI / UX Design & Prototypes</option>
                    <option value="qa-testing">QA & Validation Testing</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Project Type *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. New Build, Redesign, API"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  />
                  {errors.projectType && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.projectType}</span>}
                </div>
              </div>

              {/* Row 4: Budget Range & Preferred Contact Method */}
              <div className="modal-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Budget Range (Optional)</label>
                  <select
                    className="form-select"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="starter">Starter / MVP Scope</option>
                    <option value="growth">Growth / Dedicated Application</option>
                    <option value="enterprise">Enterprise Custom Ecosystem</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Preferred Contact Method</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="whatsapp"
                        checked={formData.contactMethod === 'whatsapp'}
                        onChange={() => setFormData({ ...formData, contactMethod: 'whatsapp' })}
                      />
                      WhatsApp
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="phone"
                        checked={formData.contactMethod === 'phone'}
                        onChange={() => setFormData({ ...formData, contactMethod: 'phone' })}
                      />
                      Call
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value="email"
                        checked={formData.contactMethod === 'email'}
                        onChange={() => setFormData({ ...formData, contactMethod: 'email' })}
                      />
                      Email
                    </label>
                  </div>
                </div>
              </div>

              {/* Message / Project Description */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Project Description & Objectives *</label>
                <textarea
                  className="form-textarea"
                  placeholder="Share a brief overview of your business bottleneck, key features, and timeline expectations..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.message}</span>}
              </div>

              {/* Consent Checkbox */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  id="consentCheckbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--brand-primary)' }}
                />
                <label htmlFor="consentCheckbox" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  I agree to receive project consultation responses via the selected contact method.
                </label>
              </div>
              {errors.consent && <span style={{ fontSize: '11px', color: '#EF4444' }}>{errors.consent}</span>}

              {submitError && (
                <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.84rem' }}>
                  {submitError}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-lg btn-primary"
                disabled={submitting}
                style={{ width: '100%', marginTop: '8px', opacity: submitting ? 0.7 : 1 }}
              >
                {submitting ? 'Submitting Inquiry...' : <>Submit Project Inquiry <ArrowRight size={18} /></>}
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#64748B' }}>
                Your information is held in strict commercial confidence.
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State as per PDF Section 8 */
          <div style={{ textAlign: 'center', padding: '36px 12px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: '#10B981'
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              Project Inquiry Received!
            </h3>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '460px', margin: '0 auto 28px' }}>
              Thank you, <strong>{formData.name}</strong>. Our engineering leads are analyzing your project scope. 
              We will follow up via <strong>{formData.contactMethod.toUpperCase()}</strong> within 24 hours.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/${waNumber}?text=Hello%20AASHA-SM%20Technologies,%20I%20just%20submitted%20an%20inquiry%20for%20${encodeURIComponent(formData.service)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-md btn-whatsapp"
              >
                <MessageSquare size={16} /> Instant WhatsApp Connect
              </a>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn btn-md btn-secondary"
              >
                Close Window
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
