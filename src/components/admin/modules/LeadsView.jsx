import React, { useState } from 'react';
import { 
  Search, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  Trash2, 
  X
} from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';

export default function LeadsView({ leads }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editFollowUp, setEditFollowUp] = useState('');
  const [editStatus, setEditStatus] = useState('');
  const [editAssignee, setEditAssignee] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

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
    setSaveSuccess(false);
  };

  const handleUpdateLead = () => {
    if (!selectedLead) return;
    adminStore.updateLead(selectedLead.id, {
      status: editStatus,
      notes: editNotes,
      followUpDate: editFollowUp,
      assignedTo: editAssignee
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleDeleteLead = (id) => {
    if (window.confirm('Are you sure you want to delete this lead record?')) {
      adminStore.deleteLead(id);
      setSelectedLead(null);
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
                      style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                    >
                      View & Follow-up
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
                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)', margin: '4px 0 0 0' }}>{selectedLead.name}</h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {selectedLead.company ? `${selectedLead.company} • ` : ''}Submitted on {new Date(selectedLead.date).toLocaleString()}
                </div>
              </div>
              <button 
                onClick={() => setSelectedLead(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Quick Action Buttons (Direct WhatsApp / Call / Email) */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
              <button
                onClick={() => {
                  const num = getCleanPhone(selectedLead.phone);
                  window.open(`https://wa.me/${num}?text=Hello%20${encodeURIComponent(selectedLead.name)},%20thank%20you%20for%20reaching%20out%20to%20AASHA-SM%20TECHNOLOGIES%20regarding%20your%20project.`, '_blank');
                }}
                className="btn btn-sm"
                style={{ background: '#25D366', color: '#ffffff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontWeight: 600 }}
              >
                <MessageSquare size={15} /> Message on WhatsApp ({selectedLead.phone})
              </button>

              <button
                onClick={() => window.open(`mailto:${selectedLead.email}?subject=AASHA-SM%20Technologies%20Proposal`)}
                className="btn btn-sm btn-secondary"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <Mail size={15} /> Send Email ({selectedLead.email})
              </button>
            </div>

            {/* Client Requirement Card */}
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

            {/* Follow-up & CRM Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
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

            {/* Actions: Save & Delete */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
              <button
                onClick={() => handleDeleteLead(selectedLead.id)}
                style={{ background: 'none', border: 'none', color: '#EF4444', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={15} /> Delete Inquiry
              </button>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                {saveSuccess && (
                  <span style={{ fontSize: '0.8rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Saved!
                  </span>
                )}
                <button
                  onClick={handleUpdateLead}
                  className="btn btn-sm btn-primary"
                  style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                >
                  Save Changes
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
