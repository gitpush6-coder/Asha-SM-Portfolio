import React, { useState } from 'react';
import { HelpCircle, Plus, Edit3, Trash2, CheckCircle2, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { saveFaqToFirestore, deleteFaqFromFirestore, logActionToFirestore } from '../../../firebaseStore';

export default function FaqsView({ faqs }) {
  const [editingFaq, setEditingFaq] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({
    q: '',
    a: '',
    category: 'General',
    published: true
  });

  const handleOpenCreate = () => {
    setFormData({
      q: '',
      a: '',
      category: 'General',
      published: true
    });
    setEditingFaq(null);
    setActionError('');
    setIsCreating(true);
  };

  const handleOpenEdit = (faq) => {
    setEditingFaq(faq);
    setFormData({
      q: faq.q,
      a: faq.a,
      category: faq.category || 'General',
      published: faq.published ?? true
    });
    setActionError('');
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const faqPayload = {
      id: editingFaq ? editingFaq.id : undefined,
      question: formData.q,
      answer: formData.a,
      category: formData.category,
      status: formData.published ? 'Active' : 'Draft',
      ...(editingFaq?.order !== undefined ? { order: editingFaq.order } : {})
    };

    setSaving(true);
    setActionError('');
    try {
      const savedId = await saveFaqToFirestore(faqPayload);
      logActionToFirestore({
        action: editingFaq ? 'FAQ Updated' : 'FAQ Created',
        module: 'FAQs',
        recordId: savedId || faqPayload.id || '',
        description: `${editingFaq ? 'Updated' : 'Created'} FAQ: "${formData.q.slice(0, 40)}..."`
      }).catch(() => {});
      adminStore.saveFaq({ q: formData.q, a: formData.a, category: formData.category, published: formData.published, id: savedId || editingFaq?.id });
      setIsCreating(false);
      setEditingFaq(null);
    } catch (err) {
      console.error('Failed to save FAQ in Firestore:', err);
      setActionError(`Failed to save FAQ: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this FAQ entry?')) return;
    setActionError('');
    try {
      await deleteFaqFromFirestore(id);
      logActionToFirestore({
        action: 'FAQ Deleted',
        module: 'FAQs',
        recordId: id,
        description: `Deleted FAQ ${id}`
      }).catch(() => {});
      adminStore.deleteFaq(id);
    } catch (err) {
      console.error('Failed to delete FAQ in Firestore:', err);
      setActionError(`Failed to delete FAQ: ${err?.message || err}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Frequently Asked Questions Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            High-intent questions published in Section 12 of the public website.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="btn btn-sm btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', padding: '8px 16px' }}
        >
          <Plus size={16} /> Add New FAQ
        </button>
      </div>

      {actionError && !isCreating && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}

      {/* FAQs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {faqs.map((faq, idx) => (
          <div
            key={faq.id || idx}
            className="card"
            style={{
              padding: '16px 20px',
              background: 'var(--bg-surface-elevated)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '16px'
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="badge badge-subtle" style={{ fontSize: '10px' }}>
                  {faq.category || 'General'}
                </span>
                <span style={{ fontSize: '0.74rem', color: faq.published ? '#10B981' : '#EF4444', fontWeight: 600 }}>
                  {faq.published ? '• Published' : '• Hidden'}
                </span>
              </div>

              <h4 style={{ fontSize: '0.98rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
                {faq.q}
              </h4>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                {faq.a}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <button
                onClick={() => handleOpenEdit(faq)}
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.75rem', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Edit3 size={13} /> Edit
              </button>
              <button
                onClick={() => handleDelete(faq.id)}
                className="btn btn-sm"
                style={{ fontSize: '0.75rem', padding: '5px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.25)', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit FAQ Modal */}
      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '580px', padding: '26px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>
                {editingFaq ? 'Edit FAQ Item' : 'Create FAQ Item'}
              </h3>
              <button onClick={() => setIsCreating(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Question *
                </label>
                <input
                  type="text"
                  required
                  value={formData.q}
                  onChange={(e) => setFormData({ ...formData, q: e.target.value })}
                  placeholder="e.g. Can you integrate with legacy ERPs?"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Answer *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.a}
                  onChange={(e) => setFormData({ ...formData, a: e.target.value })}
                  placeholder="Clear and transparent explanation..."
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                />
              </div>

              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Category
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Timelines, Ownership, Quality"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', paddingTop: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    />
                    Published on Website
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
                  {saving ? 'Saving...' : 'Save FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
