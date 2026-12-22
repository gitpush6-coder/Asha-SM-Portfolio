import React, { useState } from 'react';
import { Edit3, Trash2, X } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { saveServiceToFirestore, deleteServiceFromFirestore, logActionToFirestore } from '../../../firebaseStore';

export default function ServicesView({ services }) {
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    ctaText: '',
    summary: '',
    deliverables: '',
    useCases: '',
    capabilitiesText: ''
  });

  const handleOpenEdit = (svc) => {
    setEditingService(svc);
    setActionError('');
    setFormData({
      title: svc.title,
      ctaText: svc.ctaText || 'Discuss Service',
      summary: svc.summary,
      deliverables: svc.deliverables || '',
      useCases: svc.useCases || '',
      capabilitiesText: Array.isArray(svc.capabilities) ? svc.capabilities.join('\n') : ''
    });
  };

  const handleDeleteService = async (svc) => {
    if (!window.confirm(`Are you sure you want to delete the service "${svc.title}"?`)) return;
    setActionError('');
    try {
      await deleteServiceFromFirestore(svc.id);
      logActionToFirestore({
        action: 'Service Deleted',
        module: 'Services',
        recordId: svc.id,
        description: `Deleted service offering: ${svc.title}`
      }).catch(() => {});
      adminStore.deleteService(svc.id);
    } catch (err) {
      console.error('Failed to delete service in Firestore:', err);
      setActionError(`Failed to delete service: ${err?.message || err}`);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editingService) return;

    const capabilities = formData.capabilitiesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const firestoreServicePayload = {
      ...(editingService.id ? { id: editingService.id } : {}),
      title: formData.title,
      serviceName: formData.title,
      ctaText: formData.ctaText,
      summary: formData.summary,
      deliverables: formData.deliverables,
      useCases: formData.useCases,
      capabilities
    };

    const updatedService = {
      ...editingService,
      ...firestoreServicePayload
    };

    setSaving(true);
    setActionError('');
    try {
      const savedId = await saveServiceToFirestore(firestoreServicePayload);
      logActionToFirestore({
        action: 'Service Updated',
        module: 'Services',
        recordId: savedId || updatedService.id,
        description: `Updated service: ${updatedService.title}`
      }).catch(() => {});
      adminStore.updateService(updatedService);
      setEditingService(null);
    } catch (err) {
      console.error('Failed to save service in Firestore:', err);
      setActionError(`Failed to save service: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
          Enterprise Services & Capabilities Manager
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          Configure, edit, and delete engineering service offerings and detail specifications.
        </p>
      </div>

      {actionError && !editingService && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '16px' }}>
        {services.map((svc) => (
          <div
            key={svc.id}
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span className="badge badge-brand" style={{ fontSize: '10px' }}>
                  Service #{svc.id}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
                  CTA: {svc.ctaText}
                </span>
              </div>

              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '8px' }}>
                {svc.title}
              </h3>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
                {svc.summary}
              </p>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '10px' }}>
                <strong>Capabilities ({svc.capabilities?.length || 0}):</strong>
                <ul style={{ margin: '4px 0 0 16px', padding: 0 }}>
                  {svc.capabilities?.slice(0, 3).map((cap, idx) => (
                    <li key={idx}>{cap}</li>
                  ))}
                  {svc.capabilities?.length > 3 && <li>+ {svc.capabilities.length - 3} more</li>}
                </ul>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => handleDeleteService(svc)}
                style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  color: '#EF4444',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.15s ease'
                }}
                title="Delete Service"
              >
                <Trash2 size={13} /> Delete Service
              </button>

              <button
                onClick={() => handleOpenEdit(svc)}
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.78rem', padding: '4px 12px', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <Edit3 size={13} /> Edit Specification
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Service Modal */}
      {editingService && (
        <div className="modal-backdrop" onClick={() => setEditingService(null)} style={{ zIndex: 1100 }}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '640px', padding: '30px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
                Edit Service: {editingService.title}
              </h3>
              <button onClick={() => setEditingService(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    CTA Button Text *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ctaText}
                    onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Value Proposition / Summary *
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Granular Capabilities (one per line)
                </label>
                <textarea
                  rows={4}
                  value={formData.capabilitiesText}
                  onChange={(e) => setFormData({ ...formData, capabilitiesText: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Expected Deliverables
                </label>
                <input
                  type="text"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              {actionError && (
                <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
                  {actionError}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setEditingService(null)} disabled={saving} className="btn btn-sm btn-secondary">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn btn-sm btn-primary" style={{ padding: '8px 20px', opacity: saving ? 0.7 : 1 }}>
                  {saving ? 'Saving...' : 'Save Specification'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
