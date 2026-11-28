import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, CheckCircle2, RefreshCw } from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';

const DEFAULT_CHECKLIST_ITEMS = [
  {
    id: 'chk-1',
    page: 'Executive Overview / Dashboard',
    category: 'Analytics & Overview',
    description: 'Track key platform statistics, conversion funnel metrics, recent lead inquiries, and audit log activities.',
    completed: true,
    features: ['Real-time pipeline metrics', 'Quick nav links', 'Audit trail feed', 'Lead breakdown']
  },
  {
    id: 'chk-2',
    page: 'Leads CRM',
    category: 'CRM & Pipeline',
    description: 'Manage incoming client inquiries, filter by status, add follow-up notes, update priority, and delete leads.',
    completed: true,
    features: ['Status filters', 'Lead notes & assignments', 'Priority badges', 'Delete lead entries']
  },
  {
    id: 'chk-3',
    page: 'Projects & Case Studies',
    category: 'Portfolio Management',
    description: 'Manage featured client projects, edit tech stack blueprints, toggle case study modals, and remove legacy projects.',
    completed: true,
    features: ['Add/Edit projects', 'Case study modal preview', 'Tech stack tags', 'Delete project option']
  },
  {
    id: 'chk-4',
    page: 'Services Manager',
    category: 'Service Offerings',
    description: 'Configure enterprise services, edit titles, summary propositions, granular capabilities, and delete services.',
    completed: true,
    features: ['Edit service specs', 'Capabilities list manager', 'CTA text editor', 'Delete service option']
  },
  {
    id: 'chk-5',
    page: 'Client Reviews & Testimonials',
    category: 'Trust & Social Proof',
    description: 'Manage client reviews, set star ratings, toggle featured visibility, and delete outdated reviews.',
    completed: true,
    features: ['Add client testimonials', 'Star rating selector', 'Featured status toggle', 'Delete review option']
  },
  {
    id: 'chk-6',
    page: 'FAQs Manager',
    category: 'Knowledge Base',
    description: 'Create pre-sale & technical FAQs, edit category groupings, adjust publication status, and delete questions.',
    completed: true,
    features: ['Add FAQ entries', 'Category tags', 'Active/Draft toggle', 'Delete FAQ option']
  },
  {
    id: 'chk-7',
    page: 'Careers & Internships',
    category: 'Talent Acquisition',
    description: 'Manage developer job openings and internship batch postings, edit contract details, and delete filled roles.',
    completed: true,
    features: ['Post job openings', 'Department selection', 'Experience level editor', 'Delete career role']
  },
  {
    id: 'chk-8',
    page: 'Blog / Industry Insights',
    category: 'Content Marketing',
    description: 'Publish technical articles and architectural thought leadership, edit summaries, and remove archived posts.',
    completed: true,
    features: ['Publish new articles', 'Category tags', 'Summary text editor', 'Delete blog post']
  },
  {
    id: 'chk-9',
    page: 'Company Settings',
    category: 'Global Configuration',
    description: 'Update official Company Contact Number, Email Address, Office Address, theme preferences, and factory reset.',
    completed: true,
    features: ['Contact Number input', 'Email Address input', 'Office Address input', 'Theme switcher & reset']
  },
  {
    id: 'chk-10',
    page: 'Security & Audit Trail',
    category: 'System Compliance',
    description: 'Review admin login sessions, module changes, timestamp logs, and administrative access records.',
    completed: true,
    features: ['Real-time audit log list', 'Action timestamps', 'Module filters', 'User activity tracking']
  }
];

export default function ChecklistView() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('aasha_admin_checklist');
      return saved ? JSON.parse(saved) : DEFAULT_CHECKLIST_ITEMS;
    } catch {
      return DEFAULT_CHECKLIST_ITEMS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('aasha_admin_checklist', JSON.stringify(items));
    } catch {
      // Ignored
    }
  }, [items]);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedCount = items.filter((i) => i.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  const resetChecklist = () => {
    if (window.confirm('Reset checklist status to default verified state?')) {
      setItems(DEFAULT_CHECKLIST_ITEMS);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Admin Panel Verification & Completion Checklist
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Track and verify all completed admin pages, features, and operational workflows.
          </p>
        </div>

        <button
          onClick={resetChecklist}
          className="btn btn-sm btn-secondary"
          style={{ fontSize: '0.78rem', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <RefreshCw size={13} /> Reset Checklist
        </button>
      </div>

      {/* Progress Metric Card */}
      <div 
        className="card" 
        style={{ 
          padding: '20px 24px', 
          background: 'var(--bg-surface-elevated)', 
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              System Completion Status
            </span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
              {completedCount} of {items.length} Admin Modules Verified ({progressPercent}%)
            </div>
          </div>

          <div 
            style={{ 
              width: '52px', 
              height: '52px', 
              borderRadius: '50%', 
              background: progressPercent === 100 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(242, 90, 25, 0.15)',
              border: progressPercent === 100 ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(242, 90, 25, 0.4)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: progressPercent === 100 ? '#10B981' : 'var(--brand-primary)',
              fontWeight: 800,
              fontSize: '0.9rem'
            }}
          >
            {progressPercent}%
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ height: '8px', borderRadius: '4px', background: 'var(--bg-surface)', overflow: 'hidden' }}>
          <div 
            style={{ 
              height: '100%', 
              width: `${progressPercent}%`, 
              background: progressPercent === 100 ? 'linear-gradient(90deg, #10B981, #059669)' : 'linear-gradient(90deg, #F25A19, #FF7A00)',
              borderRadius: '4px',
              transition: 'width 0.3s ease'
            }} 
          />
        </div>
      </div>

      {/* Checklist Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="card"
            style={{
              padding: '16px 20px',
              background: item.completed ? 'var(--bg-surface-elevated)' : 'var(--bg-surface)',
              border: item.completed ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '16px',
              transition: 'all 0.15s ease'
            }}
          >
            <div style={{ paddingTop: '2px', color: item.completed ? '#10B981' : 'var(--text-muted)' }}>
              {item.completed ? <CheckSquare size={22} /> : <Square size={22} />}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <h3 
                  style={{ 
                    fontSize: '1.05rem', 
                    fontWeight: 700, 
                    margin: 0, 
                    color: item.completed ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textDecoration: item.completed ? 'none' : 'none'
                  }}
                >
                  {item.page}
                </h3>
                <span className="badge badge-brand" style={{ fontSize: '10px', background: item.completed ? 'rgba(16, 185, 129, 0.15)' : undefined, color: item.completed ? '#10B981' : undefined }}>
                  {item.category}
                </span>
                {item.completed && (
                  <span style={{ fontSize: '0.74rem', color: '#10B981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={13} /> Verified & Operational
                  </span>
                )}
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 10px 0', lineHeight: 1.5 }}>
                {item.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {item.features.map((feat, fIdx) => (
                  <span
                    key={fIdx}
                    style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-muted)'
                    }}
                  >
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
