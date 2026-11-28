import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  KeyRound, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Layers, 
  Star, 
  HelpCircle, 
  BookOpen, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  CheckSquare,
  LogOut, 
  ArrowLeft,
  Home,
  Loader
} from 'lucide-react';
import AashaLogo from '../AashaLogo';
import { adminStore } from '../../utils/adminStore';
import { 
  loginAdmin, logoutAdmin, subscribeToAuthState,
  subscribeToLeads, subscribeToProjects, subscribeToServices,
  subscribeToFaqs, subscribeToReviews, subscribeToCareers,
  subscribeToBlogPosts, subscribeToSettings, subscribeToAuditLogs
} from '../../firebaseStore';

import DashboardView from './modules/DashboardView';
import LeadsView from './modules/LeadsView';
import ProjectsView from './modules/ProjectsView';
import ServicesView from './modules/ServicesView';
import FaqsView from './modules/FaqsView';
import TestimonialsView from './modules/TestimonialsView';
import CareersBlogSettingsView from './modules/CareersBlogSettingsView';
import ChecklistView from './modules/ChecklistView';

export default function AdminModal({ isOpen, onClose, theme = 'dark', onToggleTheme }) {
  const [auth, setAuth] = useState(() => adminStore.getAuth());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // ── Firestore real-time state for ALL collections ─────────────────────
  const [firestoreLeads, setFirestoreLeads]             = useState([]);
  const [firestoreProjects, setFirestoreProjects]       = useState([]);
  const [firestoreServices, setFirestoreServices]       = useState([]);
  const [firestoreFaqs, setFirestoreFaqs]               = useState([]);
  const [firestoreTestimonials, setFirestoreTestimonials] = useState([]);
  const [firestoreCareers, setFirestoreCareers]         = useState([]);
  const [firestoreBlogs, setFirestoreBlogs]             = useState([]);
  const [firestoreSettings, setFirestoreSettings]       = useState(null);
  const [firestoreAuditLogs, setFirestoreAuditLogs]     = useState([]);

  // Navigation tabs
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [, setStoreVersion] = useState(0);

  // ── Firebase Auth subscription ────────────────────────────────────────
  useEffect(() => {
    const unsub = subscribeToAuthState((firebaseUser) => {
      if (firebaseUser) {
        const authData = { isAuthenticated: true, user: firebaseUser.email, uid: firebaseUser.uid, loggedInAt: new Date().toISOString() };
        adminStore.setAuth(authData);
        setAuth(authData);
      } else {
        const localAuth = adminStore.getAuth();
        setAuth(localAuth || { isAuthenticated: false, user: null });
      }
    });
    return () => unsub();
  }, []);

  // ── Subscribe to ALL Firestore collections (real-time) ────────────────
  useEffect(() => {
    const unsubscribers = [
      subscribeToLeads     ((d) => setFirestoreLeads(d)),
      subscribeToProjects  ((d) => setFirestoreProjects(d)),
      subscribeToServices  ((d) => setFirestoreServices(d)),
      subscribeToFaqs      ((d) => setFirestoreFaqs(d)),
      subscribeToReviews   ((d) => setFirestoreTestimonials(d)),
      subscribeToCareers   ((d) => setFirestoreCareers(d)),
      subscribeToBlogPosts ((d) => setFirestoreBlogs(d)),
      subscribeToSettings  ((d) => setFirestoreSettings(d)),
      subscribeToAuditLogs ((d) => setFirestoreAuditLogs(d))
    ];
    return () => unsubscribers.forEach(u => { try { u(); } catch(_) {} });
  }, []);

  // ── Listen for localStorage store updates (fallback sync) ─────────────
  useEffect(() => {
    const handleUpdate = () => {
      setStoreVersion((v) => v + 1);
      setAuth(adminStore.getAuth());
    };
    window.addEventListener('aasha_store_update', handleUpdate);
    return () => window.removeEventListener('aasha_store_update', handleUpdate);
  }, []);

  if (!isOpen) return null;

  // ── Resolve data: Firestore first, localStorage seed as fallback ───────
  const leads        = firestoreLeads.length        > 0 ? firestoreLeads        : adminStore.getLeads();
  const projects     = firestoreProjects.length     > 0 ? firestoreProjects     : adminStore.getProjects();
  const services     = firestoreServices.length     > 0 ? firestoreServices     : adminStore.getServices();
  const faqs         = firestoreFaqs.length         > 0 ? firestoreFaqs         : adminStore.getFaqs();
  const testimonials = firestoreTestimonials.length > 0 ? firestoreTestimonials : adminStore.getTestimonials();
  const careers      = firestoreCareers.length      > 0 ? firestoreCareers      : adminStore.getCareers();
  const blogs        = firestoreBlogs.length        > 0 ? firestoreBlogs        : adminStore.getBlogs();
  const settings     = firestoreSettings             ? firestoreSettings         : adminStore.getSettings();
  const auditLogs    = firestoreAuditLogs.length    > 0 ? firestoreAuditLogs    : adminStore.getAuditLogs();

  const newLeadsCount = leads.filter(l => l.status === 'New').length;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    const result = await loginAdmin(email, password);
    setLoginLoading(false);
    if (result.success) {
      const authData = { isAuthenticated: true, user: result.user?.email || email };
      setAuth(authData);
    } else {
      setLoginError(result.message);
    }
  };

  const handleLogout = async () => {
    const currentAuth = adminStore.getAuth();
    await logoutAdmin(currentAuth?.uid || '', currentAuth?.user || '');
    adminStore.logout();
    setAuth({ isAuthenticated: false, user: null });
    setEmail('');
    setPassword('');
  };

  const navGroups = [
    {
      group: 'Analytics & Pipeline',
      items: [
        { id: 'dashboard', label: 'Executive Overview', icon: <LayoutDashboard size={17} /> },
        { id: 'leads', label: 'Leads CRM', icon: <Users size={17} />, badge: newLeadsCount > 0 ? `${newLeadsCount} New` : null, badgeColor: 'var(--brand-primary)' },
        { id: 'checklist', label: 'Admin Checklist', icon: <CheckSquare size={17} />, badge: '10/10' }
      ]
    },
    {
      group: 'Content & Portfolio',
      items: [
        { id: 'projects', label: 'Projects & Case Studies', icon: <Briefcase size={17} />, badge: projects.length },
        { id: 'services', label: 'Services Manager', icon: <Layers size={17} />, badge: services.length },
        { id: 'testimonials', label: 'Client Reviews', icon: <Star size={17} /> },
        { id: 'faqs', label: 'FAQs Manager', icon: <HelpCircle size={17} /> }
      ]
    },
    {
      group: 'Growth & System',
      items: [
        { id: 'careers', label: 'Careers & Internships', icon: <Briefcase size={17} /> },
        { id: 'blog', label: 'Blog / Insights', icon: <BookOpen size={17} /> },
        { id: 'settings', label: 'Company Settings', icon: <SettingsIcon size={17} /> },
        { id: 'audit', label: 'Audit Trail', icon: <ShieldCheck size={17} /> }
      ]
    }
  ];

  return (
    <div 
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        background: 'var(--bg-canvas)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        color: 'var(--text-primary)',
        animation: 'fadeIn 0.2s ease-out'
      }}
    >
      
      {/* ============================================================ */}
      {/* 1. LOGIN GATE (If not authenticated) */}
      {/* ============================================================ */}
      {!auth.isAuthenticated ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'radial-gradient(circle at 50% 30%, rgba(242, 90, 25, 0.08) 0%, var(--bg-canvas) 70%)' }}>
          
          {/* Back to Website Button */}
          <button
            onClick={onClose}
            className="btn btn-sm btn-secondary"
            style={{ position: 'absolute', top: '24px', left: '24px', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Return to Public Website
          </button>

          <div 
            className="card" 
            style={{ 
              maxWidth: '440px', 
              width: '100%', 
              textAlign: 'center',
              padding: '36px 32px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid rgba(242, 90, 25, 0.3)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(242, 90, 25, 0.15)'
            }}
          >
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
              <AashaLogo height={36} theme={theme} />
            </div>

            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(242, 90, 25, 0.12)', border: '1px solid rgba(242, 90, 25, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', color: 'var(--brand-primary)' }}>
              <Lock size={22} />
            </div>

            <span className="badge badge-brand" style={{ marginBottom: '8px' }}>
              Protected Enterprise Management
            </span>

            <h2 style={{ fontSize: '1.45rem', color: 'var(--text-primary)', marginBottom: '6px' }}>
              AASHA-SM Admin Access
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: 1.5 }}>
              Operations & Content Management Console (Blueprint Section 9)
            </p>

            {loginError && (
              <div style={{ padding: '10px 14px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#EF4444', fontSize: '0.82rem', marginBottom: '16px', textAlign: 'left' }}>
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="admin@aashatech.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, display: 'block', marginBottom: '5px' }}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter security passcode..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: '0.9rem' }}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={loginLoading}
                style={{ marginTop: '6px', padding: '12px', fontWeight: 700, fontSize: '0.92rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loginLoading ? 0.7 : 1 }}
              >
                {loginLoading ? (
                  <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Authenticating...</>
                ) : (
                  <>Unlock Admin Console <KeyRound size={16} /></>
                )}
              </button>
            </form>

            <div style={{ marginTop: '22px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Secured by Firebase Authentication
            </div>
          </div>
        </div>
      ) : (
        
        /* ============================================================ */
        /* 2. AUTHENTICATED FULL-SCREEN WORKSPACE */
        /* ============================================================ */
        <>
          {/* Top Full-Width Header Bar */}
          <header 
            style={{ 
              height: '62px', 
              borderBottom: '1px solid var(--border-subtle)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '0 24px',
              background: 'var(--bg-surface-elevated)',
              flexShrink: 0,
              zIndex: 10
            }}
          >
            {/* Left: Brand + Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <AashaLogo height={28} theme={theme} />
              <div style={{ height: '20px', width: '1px', background: 'var(--border-subtle)' }} />
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                  Enterprise Admin Console
                </span>
                <span className="badge badge-brand" style={{ fontSize: '9.5px', padding: '2px 8px' }}>
                  Blueprint v1.0
                </span>
              </div>
            </div>

            {/* Right: User status + View Live Site + Logout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: '20px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.8rem', color: '#10B981', fontWeight: 600 }}>
                <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
                Super Admin Active
              </div>

              <button
                onClick={handleLogout}
                title="Logout"
                className="btn btn-sm btn-secondary"
                style={{ padding: '6px 14px', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <LogOut size={14} /> Logout
              </button>

              <button
                onClick={onClose}
                className="btn btn-sm btn-primary"
                style={{ padding: '7px 16px', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '7px', fontWeight: 600 }}
              >
                <Home size={14} /> View Live Website
              </button>
            </div>
          </header>

          {/* Full-Screen Workspace Body (Fixed Sidebar + Smooth Scroll Canvas) */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }} className="admin-workspace-container">
            
            {/* Sidebar Navigation */}
            <aside 
              className="admin-sidebar"
              style={{ 
                width: '260px', 
                flexShrink: 0, 
                borderRight: '1px solid var(--border-subtle)', 
                background: 'var(--bg-surface)', 
                padding: '16px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                overflowY: 'auto'
              }}
            >
              {navGroups.map((grp, gIdx) => (
                <div key={gIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div style={{ fontSize: '0.70rem', color: theme === 'light' ? '#64748B' : 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '4px 10px' }}>
                    {grp.group}
                  </div>

                  {grp.items.map((item) => {
                    const isActive = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setCurrentTab(item.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: 'none',
                          background: isActive 
                            ? (theme === 'light' ? 'rgba(242, 90, 25, 0.12)' : 'rgba(242, 90, 25, 0.18)')
                            : 'transparent',
                          color: isActive 
                            ? 'var(--brand-primary)' 
                            : (theme === 'light' ? '#334155' : '#94A3B8'),
                          fontWeight: isActive ? 700 : 500,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) e.currentTarget.style.background = theme === 'light' ? '#EDF2F7' : 'var(--bg-surface-elevated)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {item.icon}
                          <span>{item.label}</span>
                        </div>

                        {item.badge && (
                          <span 
                            style={{ 
                              fontSize: '10px', 
                              fontWeight: 700, 
                              padding: '2px 7px', 
                              borderRadius: '10px', 
                              background: item.badgeColor 
                                ? item.badgeColor 
                                : (theme === 'light' ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.1)'),
                              color: item.badgeColor ? '#ffffff' : (theme === 'light' ? '#1E293B' : '#ffffff')
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </aside>

            {/* Main Content Area (Single Smooth Scroll Container) */}
            <main 
              style={{ 
                flex: 1, 
                padding: '28px 36px', 
                overflowY: 'auto', 
                background: 'var(--bg-canvas)' 
              }}
            >
              <div style={{ maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
                {currentTab === 'dashboard' && (
                  <DashboardView
                    leads={leads}
                    projects={projects}
                    services={services}
                    auditLogs={auditLogs}
                    onNavigate={(tab) => setCurrentTab(tab)}
                  />
                )}

                {currentTab === 'leads' && (
                  <LeadsView leads={leads} />
                )}

                {currentTab === 'checklist' && (
                  <ChecklistView />
                )}

                {currentTab === 'projects' && (
                  <ProjectsView projects={projects} />
                )}

                {currentTab === 'services' && (
                  <ServicesView services={services} />
                )}

                {currentTab === 'testimonials' && (
                  <TestimonialsView testimonials={testimonials} />
                )}

                {currentTab === 'faqs' && (
                  <FaqsView faqs={faqs} />
                )}

                {(currentTab === 'careers' || currentTab === 'blog' || currentTab === 'settings' || currentTab === 'audit') && (
                  <CareersBlogSettingsView
                    subTab={currentTab}
                    careers={careers}
                    blogs={blogs}
                    settings={settings}
                    auditLogs={auditLogs}
                    theme={theme}
                    onToggleTheme={onToggleTheme}
                  />
                )}
              </div>
            </main>

          </div>
        </>
      )}

    </div>
  );
}
