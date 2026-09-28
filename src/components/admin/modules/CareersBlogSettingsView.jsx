import React, { useState } from 'react';
import { 
  Briefcase, 
  BookOpen, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  CheckCircle, 
  RotateCcw,
  Sun,
  Moon
} from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';

export default function CareersBlogSettingsView({ subTab = 'careers', careers, blogs, settings, auditLogs, theme = 'dark', onToggleTheme }) {
  const [activeTab, setActiveTab] = useState(subTab);
  
  // Settings Form State
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // New Career Form State
  const [newCareerTitle, setNewCareerTitle] = useState('');
  const [newCareerDept, setNewCareerDept] = useState('Engineering');
  const [newCareerType, setNewCareerType] = useState('Full-Time');
  const [newCareerExp, setNewCareerExp] = useState('1-3 Years');

  // New Blog Form State
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('Engineering');
  const [newBlogSummary, setNewBlogSummary] = useState('');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    adminStore.saveSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  const handleAddCareer = (e) => {
    e.preventDefault();
    if (!newCareerTitle.trim()) return;
    adminStore.saveCareer({
      title: newCareerTitle,
      department: newCareerDept,
      type: newCareerType,
      experience: newCareerExp,
      location: 'Pune / Remote',
      status: 'Active',
      description: 'Join the engineering team at AASHA-SM TECHNOLOGIES.'
    });
    setNewCareerTitle('');
  };

  const handleAddBlog = (e) => {
    e.preventDefault();
    if (!newBlogTitle.trim()) return;
    adminStore.saveBlog({
      title: newBlogTitle,
      category: newBlogCategory,
      summary: newBlogSummary,
      author: 'Aasha Tech Architecture Team'
    });
    setNewBlogTitle('');
    setNewBlogSummary('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Sub-navigation Tabs */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
        {[
          { id: 'careers', label: 'Careers & Internships', icon: <Briefcase size={15} /> },
          { id: 'blog', label: 'Blog & Insights', icon: <BookOpen size={15} /> },
          { id: 'settings', label: 'Company Settings', icon: <SettingsIcon size={15} /> },
          { id: 'audit', label: 'Audit Trail', icon: <ShieldCheck size={15} /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: 'none',
              padding: '7px 14px',
              borderRadius: '6px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              background: activeTab === tab.id ? 'var(--brand-primary)' : 'var(--bg-surface-elevated)',
              color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.15s ease'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {tab.icon}
              <span>{tab.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* TAB 1: CAREERS & INTERNSHIPS */}
      {activeTab === 'careers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Careers & Internship Funnel Management
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Blueprint Page 7 & 9: Manage active developer openings and student internship batches.
            </p>
          </div>

          {/* Create New Opening */}
          <form onSubmit={handleAddCareer} className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr auto', gap: '10px', alignItems: 'end' }}>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Position Title</label>
              <input
                type="text"
                required
                placeholder="e.g. React Frontend Engineer"
                value={newCareerTitle}
                onChange={(e) => setNewCareerTitle(e.target.value)}
                style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Department</label>
              <select
                value={newCareerDept}
                onChange={(e) => setNewCareerDept(e.target.value)}
                style={{ width: '100%', padding: '7px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
              >
                <option value="Engineering">Engineering</option>
                <option value="Quality Assurance">Quality Assurance</option>
                <option value="Design (UI/UX)">Design (UI/UX)</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Contract Type</label>
              <select
                value={newCareerType}
                onChange={(e) => setNewCareerType(e.target.value)}
                style={{ width: '100%', padding: '7px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Internship (6 Months)">Internship (6 Mo)</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Experience</label>
              <input
                type="text"
                value={newCareerExp}
                onChange={(e) => setNewCareerExp(e.target.value)}
                placeholder="e.g. 1-3 Years"
                style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
              />
            </div>
            <button type="submit" className="btn btn-sm btn-primary" style={{ height: '34px', fontSize: '0.8rem', padding: '0 14px' }}>
              <Plus size={14} /> Add Opening
            </button>
          </form>

          {/* List Openings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {careers.map((job) => (
              <div key={job.id} className="card" style={{ padding: '14px 18px', background: 'var(--bg-surface-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{job.title}</span>
                    <span className="badge badge-brand" style={{ fontSize: '10px' }}>{job.type}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {job.department} • {job.experience} • {job.location}
                  </div>
                </div>
                <button
                  onClick={() => adminStore.deleteCareer(job.id)}
                  style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '6px' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: BLOG & INSIGHTS */}
      {activeTab === 'blog' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Blog & Industry Insights
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Blueprint Page 7: Publish thought-leadership articles and case study summaries.
            </p>
          </div>

          {/* Create Blog Form */}
          <form onSubmit={handleAddBlog} className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Architecting Scalable Multi-Tenant Software"
                  value={newBlogTitle}
                  onChange={(e) => setNewBlogTitle(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Category</label>
                <input
                  type="text"
                  placeholder="e.g. Enterprise Software"
                  value={newBlogCategory}
                  onChange={(e) => setNewBlogCategory(e.target.value)}
                  style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Article Summary *</label>
              <textarea
                rows={2}
                required
                placeholder="Brief summary of the article..."
                value={newBlogSummary}
                onChange={(e) => setNewBlogSummary(e.target.value)}
                style={{ width: '100%', padding: '7px 10px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.82rem' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-sm btn-primary" style={{ fontSize: '0.8rem', padding: '6px 16px' }}>
                <Plus size={14} /> Publish Article
              </button>
            </div>
          </form>

          {/* Blog List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {blogs.map((b) => (
              <div key={b.id} className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                    <span className="badge badge-brand" style={{ fontSize: '10px' }}>{b.category}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>{b.date} • By {b.author}</span>
                  </div>
                  <h4 style={{ fontSize: '0.98rem', color: 'var(--text-primary)', margin: '4px 0' }}>{b.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>{b.summary}</p>
                </div>
                <button
                  onClick={() => adminStore.deleteBlog(b.id)}
                  style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '6px' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: COMPANY SETTINGS */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Company Profile & Global Settings
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Blueprint Page 7: Official business coordinates, WhatsApp links, and SEO defaults.
            </p>
          </div>

          <div className="card" style={{ padding: '20px', background: 'var(--bg-surface-elevated)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* System Theme & Mode Switcher */}
            <div style={{ padding: '14px 16px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h4 style={{ fontSize: '0.88rem', margin: '0 0 3px 0', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {theme === 'dark' ? <Moon size={15} color="#38BDF8" /> : <Sun size={15} color="#F59E0B" />}
                  System Theme Mode (Current: {theme === 'dark' ? 'Dark Void' : 'Clean Light'})
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                  Switch the color theme for the entire website and admin console.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (theme !== 'dark' && onToggleTheme) onToggleTheme();
                  }}
                  className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', padding: '6px 14px' }}
                >
                  <Moon size={14} /> Dark Theme {theme === 'dark' && '✓'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (theme !== 'light' && onToggleTheme) onToggleTheme();
                  }}
                  className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', padding: '6px 14px' }}
                >
                  <Sun size={14} /> Light Theme {theme === 'light' && '✓'}
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Legal Entity Name</label>
                <input
                  type="text"
                  value={settingsForm.companyName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Phone / Direct Line</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Official WhatsApp Number</label>
                <input
                  type="text"
                  value={settingsForm.whatsapp}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Engineering Email</label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Office Address</label>
              <input
                type="text"
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Global SEO Meta Title</label>
              <input
                type="text"
                value={settingsForm.seoTitle}
                onChange={(e) => setSettingsForm({ ...settingsForm, seoTitle: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', marginTop: '6px' }}>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset all website data and admin changes to factory defaults?')) {
                    adminStore.resetToDefaults();
                    alert('Store data reset to defaults. The page will reload.');
                    window.location.reload();
                  }
                }}
                className="btn btn-sm"
                style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.25)', fontSize: '0.78rem' }}
              >
                <RotateCcw size={13} /> Reset Factory Defaults
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {settingsSaved && (
                  <span style={{ fontSize: '0.8rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Settings Saved!
                  </span>
                )}
                <button type="submit" className="btn btn-sm btn-primary" style={{ padding: '8px 22px' }}>
                  Save Global Settings
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px 0', color: 'var(--text-primary)' }}>
              Security & Operations Audit Trail
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              Blueprint Page 7: Real-time record of all administrative actions, updates and lead modifications.
            </p>
          </div>

          <div className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', maxHeight: '420px', overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '8px 10px' }}>Timestamp</th>
                  <th style={{ padding: '8px 10px' }}>Action</th>
                  <th style={{ padding: '8px 10px' }}>Module</th>
                  <th style={{ padding: '8px 10px' }}>Details</th>
                  <th style={{ padding: '8px 10px' }}>Admin</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '8px 10px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td style={{ padding: '8px 10px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {log.action}
                    </td>
                    <td style={{ padding: '8px 10px' }}>
                      <span className="badge badge-brand" style={{ fontSize: '10px' }}>
                        {log.module}
                      </span>
                    </td>
                    <td style={{ padding: '8px 10px', color: 'var(--text-secondary)' }}>
                      {log.details}
                    </td>
                    <td style={{ padding: '8px 10px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      {log.user}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
