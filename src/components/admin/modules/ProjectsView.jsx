import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  X
} from 'lucide-react';
import { adminStore } from '../../../utils/adminStore';
import { saveProjectToFirestore, deleteProjectFromFirestore, logActionToFirestore } from '../../../firebaseStore';

export default function ProjectsView({ projects }) {
  const [editingProject, setEditingProject] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const ADMIN_CATEGORIES = ['All', 'Websites', 'Software', 'GMB', 'AI / Automation', 'Mobile Apps'];

  const [formData, setFormData] = useState({
    title: '',
    category: 'GMB',
    industry: '',
    liveUrl: '',
    summary: '',
    problem: '',
    solution: '',
    featuresText: '',
    techStackText: '',
    outcome: '',
    accentColor: '#10B981',
    badge: 'GMB'
  });

  const handleOpenCreate = () => {
    const isGmb = activeCategory === 'GMB';
    setFormData({
      title: '',
      category: activeCategory !== 'All' ? activeCategory : 'GMB',
      industry: isGmb ? 'Healthcare / Retail / Local Services' : '',
      liveUrl: '',
      summary: isGmb ? 'Google Business Profile optimization and local Google Maps ranking campaign.' : '',
      problem: isGmb ? 'Business was invisible on Google Maps for local high-intent search queries.' : '',
      solution: isGmb ? 'Claimed and optimized GMB listing, added geotagged photos, and setup automated 5-star review collection.' : '',
      featuresText: isGmb 
        ? 'Ranked #1 on Google Maps 3-Pack\nAutomated 5-Star Review Generation Flow\nDirect Google Maps Call & Route Tracking\nLocal Citation Consistency across 30+ directories'
        : 'High-availability architecture\nReal-time analytics dashboard\nAutomated reporting pipeline',
      techStackText: isGmb 
        ? 'Google Business Profile, Local SEO, Google Maps API, WhatsApp API'
        : 'React, Node.js, PostgreSQL, Docker',
      outcome: isGmb ? 'Surged local customer walk-ins and phone calls by 200%+.' : 'Improved workflow efficiency and transparency.',
      accentColor: isGmb ? '#10B981' : '#F25A19',
      badge: isGmb ? 'GMB' : (activeCategory !== 'All' ? activeCategory : 'Featured Case Study')
    });
    setEditingProject(null);
    setActionError('');
    setIsCreating(true);
  };

  const handleOpenEdit = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title || '',
      category: project.category || 'GMB',
      industry: project.industry || '',
      liveUrl: project.liveUrl || '',
      summary: project.summary || '',
      problem: project.problem || '',
      solution: project.solution || '',
      featuresText: Array.isArray(project.features) ? project.features.join('\n') : (typeof project.features === 'string' ? project.features : ''),
      techStackText: Array.isArray(project.techStack) ? project.techStack.join(', ') : (typeof project.techStack === 'string' ? project.techStack : ''),
      outcome: project.outcome || '',
      accentColor: project.accentColor || '#10B981',
      badge: project.badge || 'GMB'
    });
    setActionError('');
    setIsCreating(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setActionError('');
    try {
      const features = formData.featuresText
        ? formData.featuresText.split('\n').map((s) => s.trim()).filter(Boolean)
        : [];
      const techStack = formData.techStackText
        ? formData.techStackText.split(',').map((s) => s.trim()).filter(Boolean)
        : [];

      const projectPayload = {
        ...(editingProject?.id ? { id: editingProject.id } : {}),
        title: formData.title || 'Untitled Case Study',
        category: formData.category || 'GMB',
        industry: formData.industry || 'General Industry',
        liveUrl: formData.liveUrl || '',
        summary: formData.summary || '',
        problem: formData.problem || '',
        solution: formData.solution || '',
        features: features.length > 0 ? features : ['Enterprise Architecture Solution'],
        techStack: techStack.length > 0 ? techStack : ['React', 'Node.js'],
        outcome: formData.outcome || '',
        accentColor: formData.accentColor || '#10B981',
        badge: formData.badge || formData.category || 'Case Study'
      };

      // Write to Firestore (addDoc on create, updateDoc on edit)
      const savedId = await saveProjectToFirestore(projectPayload);
      logActionToFirestore({
        action: editingProject ? 'Project Updated' : 'Project Created',
        module: 'Projects',
        recordId: savedId || editingProject?.id || '',
        description: `${editingProject ? 'Updated' : 'Created'} project: ${projectPayload.title}`
      }).catch(() => {});
      adminStore.saveProject({
        ...(editingProject || {}),
        ...projectPayload,
        id: savedId || editingProject?.id
      });
      setIsCreating(false);
      setEditingProject(null);
    } catch (err) {
      console.error('Error saving project:', err);
      setActionError(`Failed to save project to Firestore: ${err?.message || err}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this case study? It will be removed from the public website immediately.')) return;
    setActionError('');
    try {
      await deleteProjectFromFirestore(id);
      logActionToFirestore({
        action: 'Project Deleted',
        module: 'Projects',
        recordId: id,
        description: `Deleted project ${id}`
      }).catch(() => {});
      adminStore.deleteProject(id);
    } catch (err) {
      console.error('Error deleting project:', err);
      setActionError(`Failed to delete project from Firestore: ${err?.message || err}`);
    }
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Top Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
            Portfolio & Case Studies Manager
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Manage client success blueprints displayed in Section 07 of the public site.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="btn btn-sm btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', padding: '8px 16px' }}
        >
          <Plus size={16} /> Add New {activeCategory !== 'All' ? activeCategory : 'Case Study'}
        </button>
      </div>

      {/* Category Filter Tabs for Admin */}
      {actionError && !isCreating && (
        <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.35)', color: '#EF4444', fontSize: '0.82rem' }}>
          {actionError}
        </div>
      )}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
        {ADMIN_CATEGORIES.map((cat) => {
          const count = cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="btn btn-sm"
              style={{
                fontSize: '0.78rem',
                padding: '5px 14px',
                borderRadius: '6px',
                background: isActive ? 'var(--brand-primary)' : 'var(--bg-surface-elevated)',
                color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                border: `1px solid ${isActive ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer'
              }}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '16px' }}>
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="card"
            style={{
              padding: '18px',
              background: 'var(--bg-surface-elevated)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className="badge badge-brand" style={{ fontSize: '10px' }}>
                  {project.category}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {project.industry}
                </span>
              </div>

              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.3 }}>
                {project.title}
              </h3>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                {project.summary}
              </p>

              {/* Tech Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                {(project.techStack || []).map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '0.72rem',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions Bar */}
            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button
                onClick={() => handleOpenEdit(project)}
                className="btn btn-sm btn-secondary"
                style={{ fontSize: '0.76rem', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Edit3 size={13} /> Edit
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="btn btn-sm"
                style={{ fontSize: '0.76rem', padding: '4px 10px', background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.25)', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Project Modal */}
      {isCreating && (
        <div className="modal-backdrop" onClick={() => setIsCreating(false)} style={{ zIndex: 1100 }}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '680px', padding: '30px', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
                {editingProject ? 'Edit Case Study Blueprint' : 'Create New Project Case Study'}
              </h3>
              <button onClick={() => setIsCreating(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Enterprise Multi-Warehouse ERP Platform"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => {
                      const cat = e.target.value;
                      setFormData({ 
                        ...formData, 
                        category: cat,
                        badge: cat === 'GMB' ? 'GMB' : cat === 'Websites' ? 'WEBSITES' : cat === 'Software' ? 'SOFTWARE' : formData.badge,
                        accentColor: cat === 'GMB' ? '#10B981' : cat === 'Websites' ? '#0EA5E9' : cat === 'Software' ? '#F25A19' : formData.accentColor
                      });
                    }}
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    <option value="GMB">GMB (Google My Business)</option>
                    <option value="Websites">Websites</option>
                    <option value="Software">Software</option>
                    <option value="Mobile Apps">Mobile Apps</option>
                    <option value="AI / Automation">AI / Automation</option>
                    <option value="Web Apps">Web Apps</option>
                    <option value="UI/UX">UI/UX</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Target Industry *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="e.g. Healthcare, Retail, Logistics"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  {formData.category === 'GMB' ? 'Google Maps Link / Live Profile URL (Optional)' : 'Live Demo / Website URL (Optional)'}
                </label>
                <input
                  type="url"
                  value={formData.liveUrl}
                  onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                  placeholder={formData.category === 'GMB' ? 'https://maps.google.com/?q=Business+Name' : 'https://client-website.com'}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Executive Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="One or two line summary of the platform delivered..."
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', resize: 'vertical' }}
                />
              </div>

              <div className="admin-2col-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Client Problem Solved *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.problem}
                    onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                    placeholder="Describe what pain point the client faced..."
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Architectural Solution *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.solution}
                    onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                    placeholder="How AASHA-SM engineered the solution..."
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Technologies Used (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.techStackText}
                  onChange={(e) => setFormData({ ...formData, techStackText: e.target.value })}
                  placeholder="e.g. React, Node.js, PostgreSQL, Docker"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Key Capabilities / Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formData.featuresText}
                  onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
                  placeholder="Feature item 1&#10;Feature item 2&#10;Feature item 3"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  Measured Business Outcome
                </label>
                <input
                  type="text"
                  value={formData.outcome}
                  onChange={(e) => setFormData({ ...formData, outcome: e.target.value })}
                  placeholder="e.g. Reduced processing delays by 60% and achieved 100% inventory accuracy."
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                />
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
                  {saving ? 'Saving...' : (editingProject ? 'Save Changes' : 'Publish Project')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
