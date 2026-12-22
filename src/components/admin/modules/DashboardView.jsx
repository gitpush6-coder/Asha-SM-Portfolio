import React from 'react';
import { 
  Users, 
  Briefcase, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  MessageSquare
} from 'lucide-react';

export default function DashboardView({ leads, projects, services, auditLogs, onNavigate }) {
  const newLeadsCount = leads.filter(l => l.status === 'New').length;
  const inProgressLeadsCount = leads.filter(l => l.status === 'In Progress').length;
  const closedLeadsCount = leads.filter(l => l.status === 'Closed').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* 1. Header & Live Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Executive Operations Overview
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Real-time pipeline metrics aligned with AASHA-SM Blueprint Section 9 (Admin Flow).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => onNavigate('leads')}
            className="btn btn-sm btn-primary"
            style={{ fontSize: '0.82rem', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Users size={15} /> View Enquiries ({newLeadsCount} New)
          </button>
          <button 
            onClick={() => onNavigate('projects')}
            className="btn btn-sm btn-secondary"
            style={{ fontSize: '0.82rem', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Briefcase size={15} /> Manage Projects
          </button>
        </div>
      </div>

      {/* 2. Key Metrics Grid (4 Cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '14px' }}>
        
        {/* Metric 1: Total Leads */}
        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Inquiries</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(242, 90, 25, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)' }}>
              <Users size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {leads.length}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={13} /> {newLeadsCount} Pending Review
          </div>
        </div>

        {/* Metric 2: Featured Case Studies */}
        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Projects</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8' }}>
              <Briefcase size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {projects.length}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Enterprise & SaaS Case Studies
          </div>
        </div>

        {/* Metric 3: Core Engineering Capabilities */}
        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Specialized Services</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(168, 85, 247, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A855F7' }}>
              <Layers size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {services.length}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CheckCircle2 size={13} /> 100% Operational Specs
          </div>
        </div>

        {/* Metric 4: Qualification & Conversion */}
        <div className="card" style={{ padding: '18px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Closed Engagements</span>
            <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {closedLeadsCount}
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            {inProgressLeadsCount} Currently in Sprints
          </div>
        </div>

      </div>

      {/* 3. Two-Column Dashboard Split: Recent Inquiries & Recent System Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.9fr', gap: '18px' }} className="admin-split-grid">
        
        {/* Left: Recent Leads Snapshot */}
        <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={17} color="var(--brand-primary)" />
              Recent Enquiries (Incoming Pipeline)
            </h3>
            <button 
              onClick={() => onNavigate('leads')}
              style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
            >
              All Leads <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {leads.slice(0, 4).map((lead) => (
              <div 
                key={lead.id} 
                onClick={() => onNavigate('leads')}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {lead.name}
                    </span>
                    {lead.company && (
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        • {lead.company}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {lead.projectType || lead.service}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span 
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '3px 8px',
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
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {new Date(lead.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Real-time Audit Activity */}
        <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={17} color="#38BDF8" />
              Audit Trail (Activity Log)
            </h3>
            <span className="badge badge-subtle" style={{ fontSize: '10px' }}>Security Validated</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
            {auditLogs.slice(0, 6).map((log) => (
              <div 
                key={log.id}
                style={{
                  padding: '9px 12px',
                  borderRadius: '8px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.8rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{log.action}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.76rem', lineHeight: 1.4 }}>
                  {log.details}
                </div>
                <div style={{ marginTop: '4px', fontSize: '0.7rem', color: 'var(--brand-primary)' }}>
                  Module: {log.module} • By {log.user}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
