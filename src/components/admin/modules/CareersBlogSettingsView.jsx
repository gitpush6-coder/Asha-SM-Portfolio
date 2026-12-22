import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  BookOpen,
  Settings as SettingsIcon,
  ShieldCheck,
  Plus,
  Trash2,
  CheckCircle,
  Sun,
  Moon,
  Edit3,
  X
} from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import {
  saveCareerToFirestore, deleteCareerFromFirestore,
  saveBlogPostToFirestore, deleteBlogPostFromFirestore,
  saveCompanySettingsToFirestore,
  logActionToFirestore
} from '../../../firebaseStore';

export default function CareersBlogSettingsView({ subTab = 'careers', careers, blogs, settings, auditLogs, theme = 'dark', onToggleTheme }) {
  const [activeTab, setActiveTab] = useState(subTab);

  // Sync activeTab when subTab prop changes (e.g. from sidebar click)
  useEffect(() => {
    setActiveTab(subTab);
  }, [subTab]);

  // Settings Form State
  const [settingsForm, setSettingsForm] = useState(settings || {});
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (settings) {
      setSettingsForm(settings);
    }
  }, [settings]);

  // New Career Form State
  const [newCareerTitle, setNewCareerTitle] = useState('');
  const [newCareerDept, setNewCareerDept] = useState('Engineering');
  const [newCareerType, setNewCareerType] = useState('Full-Time');
  const [newCareerExp, setNewCareerExp] = useState('1-3 Years');
  const [editingCareerId, setEditingCareerId] = useState(null);

  // New Blog Form State
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('Engineering');
  const [newBlogSummary, setNewBlogSummary] = useState('');

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setActionError('');
    setSettingsSaved(false);
    try {
      await saveCompanySettingsToFirestore(settingsForm);
      logActionToFirestore({
        action: 'Settings Updated',
        module: 'Company Settings',
        description: 'Updated company profile and configuration.'
      }).catch(() => {});
      adminStore.saveSettings(settingsForm);
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 2000);
    } catch (err) {
      console.error('Failed to save settings in Firestore:', err);
      setActionError(`Failed to save company settings: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAddCareer = async (e) => {
    e.preventDefault();
    if (!newCareerTitle.trim()) return;
    const existingJob = editingCareerId ? careers.find((j) => j.id === editingCareerId) : null;
    const careerPayload = {
      ...(editingCareerId ? { id: editingCareerId } : {}),
      jobTitle: newCareerTitle,
      department: newCareerDept,
      employmentType: newCareerType,
      experience: newCareerExp,
      location: existingJob?.location || 'Pune / Remote',
      description: existingJob?.description || 'Join the engineering team at AASHA-SM TECHNOLOGIES.',
      requirements: existingJob?.requirements || [],
      salaryRange: existingJob?.salaryRange || '',
      status: existingJob?.status || 'Active',
      deadline: existingJob?.deadline || ''
    };

    setSaving(true);
    setActionError('');
    try {
      const savedId = await saveCareerToFirestore(careerPayload);
      logActionToFirestore({
        action: editingCareerId ? 'Career Updated' : 'Career Created',
        module: 'Careers',
        recordId: savedId || editingCareerId || '',
        description: `${editingCareerId ? 'Updated' : 'Posted'} position: ${newCareerTitle}`
      }).catch(() => {});
      adminStore.saveCareer({ ...careerPayload, id: savedId || editingCareerId });
      setNewCareerTitle('');
      setNewCareerDept('Engineering');
      setNewCareerType('Full-Time');
      setNewCareerExp('1-3 Years');
      setEditingCareerId(null);
    } catch (err) {
      console.error('Failed to save career in Firestore:', err);
      setActionError(`Failed to save career opening: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCareer = async (job) => {
    setActionError('');
    try {
      await deleteCareerFromFirestore(job.id);
      logActionToFirestore({
        action: 'Career Deleted',
        module: 'Careers',
        recordId: job.id,
        description: `Deleted position: ${job.title || job.jobTitle}`
      }).catch(() => {});
      adminStore.deleteCareer(job.id);
    } catch (err) {
      console.error('Failed to delete career in Firestore:', err);
      setActionError(`Failed to delete career opening: ${err?.message || err}`);
    }
  };

  const handleEditCareer = (job) => {
    setEditingCareerId(job.id);
    setActionError('');
    setNewCareerTitle(job.title || job.jobTitle || '');
    setNewCareerDept(job.department || 'Engineering');
    setNewCareerType(job.type || job.employmentType || 'Full-Time');
    setNewCareerExp(job.experience || '1-3 Years');
    // scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEditCareer = () => {
    setNewCareerTitle('');
    setNewCareerDept('Engineering');
    setNewCareerType('Full-Time');
    setNewCareerExp('1-3 Years');
    setEditingCareerId(null);
    setActionError('');
  };

  const handleAddBlog = async (e) => {
    e.preventDefault();
    if (!newBlogTitle.trim()) return;
    const blogPayload = {
      title: newBlogTitle,
      category: newBlogCategory,
      excerpt: newBlogSummary,
      author: 'Aasha Tech Architecture Team',
      status: 'Published'
    };

    setSaving(true);
    setActionError('');
    try {
      const savedId = await saveBlogPostToFirestore(blogPayload);
      logActionToFirestore({
        action: 'Blog Published',
        module: 'Blog',
        recordId: savedId || '',
        description: `Published article: ${newBlogTitle}`
      }).catch(() => {});
      adminStore.saveBlog({ id: savedId, title: newBlogTitle, category: newBlogCategory, summary: newBlogSummary, author: 'Aasha Tech Architecture Team' });
      setNewBlogTitle('');
      setNewBlogSummary('');
    } catch (err) {
      console.error('Failed to publish blog in Firestore:', err);
      setActionError(`Failed to publish article: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (b) => {
    setActionError('');
    try {
      await deleteBlogPostFromFirestore(b.id);
      logActionToFirestore({
        action: 'Blog Deleted',
        module: 'Blog',
        recordId: b.id,
        description: `Deleted article: ${b.title}`
      }).catch(() => {});
      adminStore.deleteBlog(b.id);
    } catch (err) {
      console.error('Failed to delete blog in Firestore:', err);
      setActionError(`Failed to delete article: ${err?.message || err}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {actionError && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}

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

          {/* Create/Edit Opening */}
          <form onSubmit={handleAddCareer} className="card admin-career-form" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', border: editingCareerId ? '1px solid var(--brand-primary)' : '1px solid var(--border-subtle)', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr auto', gap: '10px', alignItems: 'end' }}>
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
            <div style={{ display: 'flex', gap: '6px' }}>
              {editingCareerId && (
                <button type="button" onClick={handleCancelEditCareer} className="btn btn-sm btn-secondary" style={{ height: '34px', fontSize: '0.8rem', padding: '0 10px' }} title="Cancel">
                  <X size={14} />
                </button>
              )}
              <button type="submit" disabled={saving} className="btn btn-sm btn-primary" style={{ height: '34px', fontSize: '0.8rem', padding: '0 14px', opacity: saving ? 0.7 : 1 }}>
                {saving ? 'Saving...' : (editingCareerId ? <><Edit3 size={14} /> Update</> : <><Plus size={14} /> Add Opening</>)}
              </button>
            </div>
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
                    {[job.department, job.experience, job.location].filter(Boolean).join(' • ')}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleEditCareer(job)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '6px' }}
                    title="Edit Opening"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteCareer(job)}
                    style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '6px' }}
                    title="Delete Opening"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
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
            <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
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
              <button type="submit" disabled={saving} className="btn btn-sm btn-primary" style={{ fontSize: '0.8rem', padding: '6px 16px', opacity: saving ? 0.7 : 1 }}>
                {saving ? 'Publishing...' : <><Plus size={14} /> Publish Article</>}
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
                  onClick={() => handleDeleteBlog(b)}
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

            <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Legal Entity Name</label>
                <input
                  type="text"
                  value={settingsForm.companyName || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Company Contact Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+91 84849 53288"
                  value={settingsForm.phone || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Official WhatsApp Number</label>
                <input
                  type="text"
                  value={settingsForm.whatsapp || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Company Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="contact@aashatech.com"
                  value={settingsForm.email || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Company Office Address *</label>
              <input
                type="text"
                required
                placeholder="Madhvendu Apartments, 14 Tapobhumi Society, Dattawadi, Pune, Maharashtra 411030"
                value={settingsForm.address || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Working Hours</label>
              <input
                type="text"
                placeholder="Mon – Sat: 10:00 AM – 06:30 PM IST"
                value={settingsForm.workingHours ?? 'Mon – Sat: 10:00 AM – 06:30 PM IST'}
                onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>Global SEO Meta Title</label>
              <input
                type="text"
                value={settingsForm.seoTitle || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, seoTitle: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', marginTop: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {settingsSaved && (
                  <span style={{ fontSize: '0.8rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={14} /> Settings Saved!
                  </span>
                )}
                <button type="submit" disabled={saving} className="btn btn-sm btn-primary" style={{ padding: '8px 22px', opacity: saving ? 0.7 : 1 }}>
                  {saving ? 'Saving...' : 'Save Global Settings'}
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

          <div className="card" style={{ padding: '16px', background: 'var(--bg-surface-elevated)', maxHeight: '420px', overflowY: 'auto', overflowX: 'auto' }}>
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
