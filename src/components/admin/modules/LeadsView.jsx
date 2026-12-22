import React, { useState } from 'react';
import { 
  Search, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  Trash2, 
  X,
  Edit3
} from 'lucide-react';
import { updateLeadInFirestore, deleteLeadFromFirestore, logActionToFirestore } from '../../../firebaseStore';

export default function LeadsView({ leads }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editFollowUp, setEditFollowUp] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editAssignee, setEditAssignee] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showSuccessCard, setShowSuccessCard] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  // Editable core fields
  const [editName, setEditName] = useState('');
  const [editCompany, setEditCompany] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editService, setEditService] = useState('');
  const [editProjectType, setEditProjectType] = useState('');
  const [editBudget, setEditBudget] = useState('');
  const [editMessage, setEditMessage] = useState('');

  // Filter & Search
  const filteredLeads = leads.filter((l) => {
    const matchesFilter = filterStatus === 'All' || l.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      (l.name && l.name.toLowerCase().includes(q)) ||
      (l.company && l.company.toLowerCase().includes(q)) ||
      (l.email && l.email.toLowerCase().includes(q)) ||
      (l.phone && l.phone.toLowerCase().includes(q)) ||
      (l.projectType && l.projectType.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  const openLeadDrawer = (lead) => {
    setSelectedLead(lead);
    setEditNotes(lead.notes || '');
    setEditFollowUp(lead.followUpDate || '');
    setEditStatus(lead.status || 'New');
    setEditAssignee(lead.assignedTo || 'Lead Architect');
    setEditName(lead.name || '');
    setEditCompany(lead.company || '');
    setEditEmail(lead.email || '');
    setEditPhone(lead.phone || '');
    setEditService(lead.service || '');
    setEditProjectType(lead.projectType || '');
    setEditBudget(lead.budget || '');
    setEditMessage(lead.message || '');
    setIsEditMode(false);
    setSaveSuccess(false);
    setActionError('');
  };

  const handleUpdateLead = async () => {
    if (!selectedLead) return;
    const updates = {
      name: editName,
      company: editCompany,
      email: editEmail,
      phone: editPhone,
      service: editService,
      projectType: editProjectType,
      budget: editBudget,
      message: editMessage,
      status: editStatus,
      notes: editNotes,
      followUpDate: editFollowUp,
      assignedTo: editAssignee
    };

    setSaving(true);
    setActionError('');
    try {
      await updateLeadInFirestore(selectedLead.id, updates);
      logActionToFirestore({
        action: 'Lead Updated',
        module: 'Leads CRM',
        recordId: selectedLead.id,
        description: `Lead ${selectedLead.id} status: ${editStatus}`
      }).catch(() => {});

      setIsEditMode(false);
      setShowSuccessCard(true);
      setTimeout(() => {
        setShowSuccessCard(false);
        setSelectedLead(null);
      }, 2500);
    } catch (err) {
      console.error('Failed to update lead in Firestore:', err);
      setActionError(`Failed to save lead changes: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLead = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead record?')) return;

    setSaving(true);
    setActionError('');
    try {
      await deleteLeadFromFirestore(id);
      logActionToFirestore({
        action: 'Lead Deleted',
        module: 'Leads CRM',
        recordId: id,
        description: `Deleted lead record ${id}`
      }).catch(() => {});
      setSelectedLead(null);
    } catch (err) {
      console.error('Failed to delete lead in Firestore:', err);
      setActionError(`Failed to delete lead: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const getCleanPhone = (phone) => {
    if (!phone) return '';
    let digits = phone.replace(/[^0-9]/g, '');
    if (digits.length === 10) {
      digits = '91' + digits;
    }
    return digits;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* 1. Header & Quick Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Leads & Commercial Inquiries CRM
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Direct capture from website contact modal (AASHA-SM Blueprint Section 8).
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '6px', background: 'var(--bg-surface-elevated)', padding: '4px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
          {['All', 'New', 'Contacted', 'In Progress', 'Closed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                border: 'none',
                background: filterStatus === status ? 'var(--brand-primary)' : 'transparent',
                color: filterStatus === status ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '5px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Search & Overview Banner */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search by client name, company, email, phone or project requirement..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: '8px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              fontSize: '0.86rem',
              outline: 'none'
            }}
          />
        </div>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
          Showing {filteredLeads.length} of {leads.length} inquiries
        </span>
      </div>

      {/* 3. Inquiries Table */}
      <div style={{ overflowX: 'auto', background: 'var(--bg-surface-elevated)', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', background: 'var(--bg-surface)' }}>
              <th style={{ padding: '12px 14px' }}>Client / Organization</th>
              <th style={{ padding: '12px 14px' }}>Requirement & Budget</th>
              <th style={{ padding: '12px 14px' }}>Channel</th>
              <th style={{ padding: '12px 14px' }}>Date</th>
              <th style={{ padding: '12px 14px' }}>Status</th>
              <th style={{ padding: '12px 14px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No lead inquiries found matching current filters.
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr 
                  key={lead.id}
                  style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', transition: 'background 0.15s ease' }}
                  onClick={() => openLeadDrawer(lead)}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{lead.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{lead.company || 'Direct Client'}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{lead.email}</div>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{lead.projectType || lead.service}</div>
                    <span className="badge badge-subtle" style={{ fontSize: '10px', marginTop: '4px', textTransform: 'capitalize' }}>
                      Budget: {lead.budget || 'Standard'}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      {lead.contactMethod === 'whatsapp' ? (
                        <span style={{ color: '#25D366', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MessageSquare size={13} /> WhatsApp
                        </span>
                      ) : (
                        <span style={{ color: '#38BDF8', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Phone size={13} /> Call
                        </span>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {new Date(lead.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span 
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: '6px',
                        background: 
                          lead.status === 'New' ? 'rgba(242, 90, 25, 0.15)' :
                          lead.status === 'Contacted' ? 'rgba(56, 189, 248, 0.15)' :
                          lead.status === 'In Progress' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                        color:
                          lead.status === 'New' ? 'var(--brand-primary)' :
                          lead.status === 'Contacted' ? '#38BDF8' :
                          lead.status === 'In Progress' ? '#A855F7' : '#10B981'
                      }}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openLeadDrawer(lead);
                      }}
                      className="btn btn-sm btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <Edit3 size={12} /> Edit & Follow-up
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 4. Lead Detail Modal / Follow-up Workspace */}
      {selectedLead && (
        <div className="modal-backdrop" onClick={() => setSelectedLead(null)} style={{ zIndex: 1100 }}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ maxWidth: '640px', padding: '30px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '14px' }}>
              <div>
                <span className="badge badge-brand" style={{ marginBottom: '6px' }}>Lead Specification #{selectedLead.id}</span>
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', margin: '4px 0 0 0' }}>{isEditMode ? editName : selectedLead.name}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {selectedLead.company ? `${selectedLead.company} • ` : ''}Submitted on {new Date(selectedLead.date).toLocaleString()}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  onClick={() => setIsEditMode(!isEditMode)}
                  className={`btn btn-sm ${isEditMode ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '5px 12px', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                  <Edit3 size={13} /> {isEditMode ? 'Editing...' : 'Edit Lead'}
                </button>
                <button 
                  onClick={() => setSelectedLead(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Editable Client Info (Edit Mode) */}
            {isEditMode && (
              <div style={{ background: 'var(--bg-surface)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(242, 90, 25, 0.3)', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.88rem', color: 'var(--brand-primary)', marginBottom: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Edit3 size={14} /> Edit Client Information
                </h4>
                <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Client Name</label>
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Company / Org</label>
                    <input type="text" value={editCompany} onChange={(e) => setEditCompany(e.target.value)} placeholder="Direct Client"
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Email</label>
                    <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)}
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Phone</label>
                    <input type="text" value={editPhone} onChange={(e) => setEditPhone(e.target.value)}
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Service</label>
                    <input type="text" value={editService} onChange={(e) => setEditService(e.target.value)}
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Project Type</label>
                    <input type="text" value={editProjectType} onChange={(e) => setEditProjectType(e.target.value)}
                      style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Budget</label>
                    <select value={editBudget} onChange={(e) => setEditBudget(e.target.value)}
                      style={{ width: '100%', padding: '7px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem' }}>
                      <option value="Starter">Starter</option>
                      <option value="Growth">Growth</option>
                      <option value="Enterprise">Enterprise</option>
                      <option value="Standard">Standard</option>
                      <option value="Custom">Custom</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '10px' }}>
                  <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Client Message</label>
                  <textarea rows={3} value={editMessage} onChange={(e) => setEditMessage(e.target.value)}
                    style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.84rem', resize: 'vertical' }} />
                </div>
              </div>
            )}

            {/* Quick Action Buttons (Direct WhatsApp / Call / Email) */}
            <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
              <button
                onClick={() => {
                  const num = getCleanPhone(isEditMode ? editPhone : selectedLead.phone);
                  const name = isEditMode ? editName : selectedLead.name;
                  window.open(`https://wa.me/${num}?text=Hello%20${encodeURIComponent(name)},%20thank%20you%20for%20reaching%20out%20to%20AASHA-SM%20TECHNOLOGIES%20regarding%20your%20project.`, '_blank');
                }}
                className="btn btn-sm"
                style={{ background: '#25D366', color: '#ffffff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: 600, whiteSpace: 'normal', wordBreak: 'break-word', textAlign: 'center' }}
              >
                <MessageSquare size={15} style={{ flexShrink: 0 }} /> Message on WhatsApp ({isEditMode ? editPhone : selectedLead.phone})
              </button>

              <button
                onClick={() => window.open(`mailto:${isEditMode ? editEmail : selectedLead.email}?subject=AASHA-SM%20Technologies%20Proposal`)}
                className="btn btn-sm btn-secondary"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', whiteSpace: 'normal', wordBreak: 'break-word', textAlign: 'center' }}
              >
                <Mail size={15} style={{ flexShrink: 0 }} /> Send Email ({isEditMode ? editEmail : selectedLead.email})
              </button>
            </div>

            {/* Client Requirement Card (View Mode) */}
            {!isEditMode && (
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-subtle)', marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '8px', fontWeight: 600 }}>Project Scope & Message</h4>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  "{selectedLead.message}"
                </p>
                <div style={{ display: 'flex', gap: '12px', marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span><strong>Service:</strong> {selectedLead.service}</span>
                  <span><strong>Type:</strong> {selectedLead.projectType}</span>
                  <span><strong>Budget:</strong> {selectedLead.budget}</span>
                </div>
              </div>
            )}

            {/* Follow-up & CRM Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                    Pipeline Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    <option value="New">New (Pending)</option>
                    <option value="Contacted">Contacted</option>
                    <option value="In Progress">In Progress (Sprints)</option>
                    <option value="Closed">Closed / Won</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                    Follow-up Target Date
                  </label>
                  <input
                    type="date"
                    value={editFollowUp}
                    onChange={(e) => setEditFollowUp(e.target.value)}
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Assignee Team Member
                </label>
                <input
                  type="text"
                  value={editAssignee}
                  onChange={(e) => setEditAssignee(e.target.value)}
                  placeholder="e.g. Lead Solutions Architect"
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Internal Engineering Notes & Next Steps
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Add notes about client scope, NDA status, or discussion summary..."
                  style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                />
              </div>
            </div>

            {actionError && (
              <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem', marginBottom: '14px' }}>
                {actionError}
              </div>
            )}

            {/* Actions: Save & Delete */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <button
                onClick={() => handleDeleteLead(selectedLead.id)}
                disabled={saving}
                style={{ background: 'none', border: 'none', color: '#EF4444', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', opacity: saving ? 0.6 : 1 }}
              >
                <Trash2 size={15} /> Delete Inquiry
              </button>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                {saveSuccess && !showSuccessCard && (
                  <span style={{ fontSize: '0.8rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Saved!
                  </span>
                )}
                <button
                  onClick={handleUpdateLead}
                  disabled={saving}
                  className="btn btn-sm btn-primary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem', opacity: saving ? 0.7 : 1 }}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 5. Success Card Modal */}
      {showSuccessCard && (
        <div className="modal-backdrop" style={{ zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div 
            className="modal-content" 
            style={{ 
              background: 'var(--bg-surface-elevated)',
              padding: '40px', 
              borderRadius: '16px', 
              textAlign: 'center',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              maxWidth: '400px',
              width: '90%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              animation: 'fadeIn 0.3s ease-out'
            }}
          >
            <img 
              src="/success-image.png" 
              alt="Success Check" 
              style={{ width: '180px', height: '180px', objectFit: 'contain', marginBottom: '24px' }} 
            />
            <h2 style={{ color: '#10B981', margin: '0 0 8px 0', fontSize: '1.4rem' }}>Saved Successfully!</h2>
            <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>The lead details have been updated.</p>
          </div>
        </div>
      )}

    </div>
  );
}
