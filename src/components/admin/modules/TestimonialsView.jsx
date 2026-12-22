import React, { useState } from 'react';
import { Quote, Plus, Edit3, Trash2, Star, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { saveReviewToFirestore, deleteReviewFromFirestore, logActionToFirestore } from '../../../firebaseStore';

export default function TestimonialsView({ testimonials }) {
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({
    quote: '',
    author: '',
    company: '',
    service: '',
    rating: 5,
    visible: true
  });

  const handleOpenCreate = () => {
    setFormData({
      quote: '',
      author: '',
      company: '',
      service: 'Custom Software & Engineering',
      rating: 5,
      visible: true
    });
    setEditingTestimonial(null);
    setActionError('');
    setIsCreating(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTestimonial(t);
    setFormData({
      quote: t.quote,
      author: t.author,
      company: t.company,
      service: t.service || '',
      rating: t.rating || 5,
      visible: t.visible ?? true
    });
    setActionError('');
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const reviewPayload = {
      id: editingTestimonial ? editingTestimonial.id : undefined,
      clientName: formData.author,
      company: formData.company,
      rating: Number(formData.rating),
      review: formData.quote,
      service: formData.service,
      projectId: editingTestimonial?.projectId,
      status: editingTestimonial?.status,
      featured: formData.visible
    };

    setSaving(true);
    setActionError('');
    try {
      const savedId = await saveReviewToFirestore(reviewPayload);
      logActionToFirestore({
        action: editingTestimonial ? 'Review Updated' : 'Review Added',
        module: 'Client Reviews',
        recordId: savedId || reviewPayload.id || '',
        description: `${editingTestimonial ? 'Updated' : 'Added'} review by ${reviewPayload.clientName}`
      }).catch(() => {});
      adminStore.saveTestimonial({
        id: savedId || editingTestimonial?.id,
        quote: formData.quote,
        author: formData.author,
        company: formData.company,
        service: formData.service,
        rating: Number(formData.rating),
        visible: formData.visible
      });
      setIsCreating(false);
      setEditingTestimonial(null);
    } catch (err) {
      console.error('Failed to save review in Firestore:', err);
      setActionError(`Failed to save testimonial: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this client testimonial?')) return;
    setActionError('');
    try {
      await deleteReviewFromFirestore(id);
      logActionToFirestore({
        action: 'Review Deleted',
        module: 'Client Reviews',
        recordId: id,
        description: `Deleted review ${id}`
      }).catch(() => {});
      adminStore.deleteTestimonial(id);
    } catch (err) {
      console.error('Failed to delete review in Firestore:', err);
      setActionError(`Failed to delete testimonial: ${err?.message || err}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Client Reviews & Testimonials Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Verified customer endorsements displayed in Section 11 of the public site.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="btn btn-sm btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', padding: '8px 16px' }}
        >
          <Plus size={16} /> Add Testimonial
        </button>
      </div>

      {actionError && !isCreating && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '16px' }}>
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="card"
            style={{
              padding: '18px',
              background: 'var(--bg-surface-elevated)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '3px', color: '#F59E0B' }}>
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} size={14} fill="#F59E0B" />
                  ))}
                </div>
                <span style={{ fontSize: '0.74rem', color: t.visible ? '#10B981' : '#EF4444', fontWeight: 600 }}>
                  {t.visible ? '• Displayed' : '• Hidden'}
                </span>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.5, marginBottom: '14px' }}>
                "{t.quote}"
              </p>

              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {t.author}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                {t.company}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--brand-primary)', marginTop: '4px' }}>
                {t.service}
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button
                onClick={() => handleOpenEdit(t)}
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.75rem', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Edit3 size={13} /> Edit
              </button>
              <button
                onClick={() => handleDelete(t.id)}
                className="btn btn-sm"
                style={{ fontSize: '0.75rem', padding: '4px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.25)', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Testimonial Modal */}
      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '560px', padding: '26px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>
                {editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
              </h3>
              <button onClick={() => setIsCreating(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Client Quote / Review *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  placeholder="Feedback from the client..."
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                />
              </div>

              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Author Name / Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Senior Director of Operations"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apex Logistics Ltd"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Service Delivered
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    placeholder="e.g. Custom ERP & Workflow Suite"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', paddingTop: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    <input
                      type="checkbox"
                      checked={formData.visible}
                      onChange={(e) => setFormData({ ...formData, visible: e.target.checked })}
                    />
                    Display on Website
                  </label>
                </div>
              </div>

              {actionError && (
                <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
                  {actionError}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setIsCreating(false)} disabled={saving} className="btn btn-sm btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn btn-sm btn-primary" style={{ padding: '8px 20px', opacity: saving ? 0.7 : 1 }}>
                  {saving ? 'Saving...' : 'Save Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
