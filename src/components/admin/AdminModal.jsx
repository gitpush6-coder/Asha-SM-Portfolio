import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  ShieldAlert,
  CheckSquare,
  LogOut,
  ArrowLeft,
  Home,
  Loader,
  X
} from 'lucide-react';
import AashaLogo from '../AashaLogo';
import {
  loginAdmin,
  logoutAdmin,
  clearAuthSession,
  subscribeToAuthState,
  verifyAdminAuthorization,
  subscribeToUserProfile,
  subscribeToLeads,
  subscribeToProjects,
  subscribeToServices,
  subscribeToFaqs,
  subscribeToReviews,
  subscribeToCareers,
  subscribeToBlogPosts,
  subscribeToSettings,
  subscribeToAuditLogs
} from '../../firebaseStore';

import DashboardView from './modules/DashboardView';
import LeadsView from './modules/LeadsView';
import ProjectsView from './modules/ProjectsView';
import ServicesView from './modules/ServicesView';
import FaqsView from './modules/FaqsView';
import TestimonialsView from './modules/TestimonialsView';
import CareersBlogSettingsView from './modules/CareersBlogSettingsView';
import ChecklistView from './modules/ChecklistView';

/**
 * Authenticated Admin Workspace.
 * Mounted ONLY when AdminModal is open AND Firebase Auth + Firestore users/{uid}
 * verification have succeeded (role === 'admin' && status === 'Active').
 */
function AdminWorkspace({ adminUser, theme, onToggleTheme, onClose, onLogout, onRevoked, cleanupRef }) {
  const [firestoreLeads, setFirestoreLeads] = useState([]);
  const [firestoreProjects, setFirestoreProjects] = useState([]);
  const [firestoreServices, setFirestoreServices] = useState([]);
  const [firestoreFaqs, setFirestoreFaqs] = useState([]);
  const [firestoreTestimonials, setFirestoreTestimonials] = useState([]);
  const [firestoreCareers, setFirestoreCareers] = useState([]);
  const [firestoreBlogs, setFirestoreBlogs] = useState([]);
  const [firestoreSettings, setFirestoreSettings] = useState(null);
  const [firestoreAuditLogs, setFirestoreAuditLogs] = useState([]);
  const [collectionErrors, setCollectionErrors] = useState({});
  const [loadedCollections, setLoadedCollections] = useState({});

  const [currentTab, setCurrentTab] = useState('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Subscribe to admin Firestore collections ONLY while verified workspace is mounted
  useEffect(() => {
    let disposed = false;

    const markLoaded = (collectionName) => {
      if (disposed) return;
      setLoadedCollections((prev) => ({ ...prev, [collectionName]: true }));
      setCollectionErrors((prev) => {
        if (!prev[collectionName]) return prev;
        const next = { ...prev };
        delete next[collectionName];
        return next;
      });
    };

    const handleListenerError = (collectionName) => (err) => {
      if (disposed) return;
      const msg =
        err?.code === 'permission-denied'
          ? `Read permission denied on "${collectionName}". Verify deployed Firestore Security Rules allow verified administrators.`
          : `Listener error on "${collectionName}": ${err?.message || 'Unknown error'}`;
      setCollectionErrors((prev) => ({ ...prev, [collectionName]: msg }));
    };

    const unsubscribers = [
      subscribeToLeads((d) => { setFirestoreLeads(d); markLoaded('leads'); }, handleListenerError('leads')),
      subscribeToProjects((d) => { setFirestoreProjects(d); markLoaded('projects'); }, handleListenerError('projects')),
      subscribeToServices((d) => { setFirestoreServices(d); markLoaded('services'); }, handleListenerError('services')),
      subscribeToFaqs((d) => { setFirestoreFaqs(d); markLoaded('faqs'); }, handleListenerError('faqs')),
      subscribeToReviews((d) => { setFirestoreTestimonials(d); markLoaded('clientReviews'); }, handleListenerError('clientReviews')),
      subscribeToCareers((d) => { setFirestoreCareers(d); markLoaded('careers'); }, handleListenerError('careers')),
      subscribeToBlogPosts((d) => { setFirestoreBlogs(d); markLoaded('blogPosts'); }, handleListenerError('blogPosts')),
      subscribeToSettings((d) => { setFirestoreSettings(d); markLoaded('companySettings'); }, handleListenerError('companySettings')),
      subscribeToAuditLogs((d) => { setFirestoreAuditLogs(d); markLoaded('auditLogs'); }, handleListenerError('auditLogs')),
      subscribeToUserProfile(
        adminUser.uid,
        (profile) => {
          if (disposed) return;
          if (!profile || profile.role !== 'admin') {
            onRevoked('unauthorized', 'Administrator privileges were revoked for this account.');
          } else if (profile.status !== 'Active') {
            onRevoked('disabled', 'Your administrator account has been disabled.');
          }
        },
        (err) => {
          if (disposed) return;
          if (err?.code === 'permission-denied') {
            onRevoked('unauthorized', 'Administrator profile access denied.');
          }
        }
      )
    ];

    const teardown = () => {
      disposed = true;
      unsubscribers.forEach((u) => {
        try {
          u();
        } catch (_) {
          // Ignore already-closed listener cleanup
        }
      });
    };

    if (cleanupRef) {
      cleanupRef.current = teardown;
    }

    return () => {
      if (cleanupRef && cleanupRef.current === teardown) {
        cleanupRef.current = null;
      }
      teardown();
    };
  }, [adminUser.uid, cleanupRef, onRevoked]);

  // All AdminWorkspace data comes strictly from Firestore — never mask empty/failed reads with localStorage seeds
  const leads = firestoreLeads;
  const auditLogs = firestoreAuditLogs;
  const projects = firestoreProjects;
  const services = firestoreServices;
  const faqs = firestoreFaqs;
  const testimonials = firestoreTestimonials;
  const careers = firestoreCareers;
  const blogs = firestoreBlogs;
  const settings = firestoreSettings || {};

  const activeErrorMessages = Object.values(collectionErrors);
  const hasAnyLoaded = Object.keys(loadedCollections).length > 0;

  const newLeadsCount = leads.filter((l) => l.status === 'New').length;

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
    <>
      {/* Top Full-Width Header Bar */}
      <header
        className="admin-header"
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
        {/* Left: Mobile Nav Toggle + Brand + Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <button
            type="button"
            className="btn btn-sm btn-secondary admin-mobile-nav-btn"
            aria-label="Toggle admin navigation"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((prev) => !prev)}
            style={{
              padding: 0,
              width: '40px',
              height: '40px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 0,
              flexShrink: 0
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                lineHeight: 0
              }}
            >
              {mobileNavOpen ? (
                <X size={18} strokeWidth={2} style={{ display: 'block' }} />
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  style={{ display: 'block' }}
                >
                  <line x1="3" y1="5" x2="17" y2="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="15" x2="17" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </span>
          </button>

          <div className="admin-header-logo" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <AashaLogo height={28} theme={theme} />
          </div>
          <div className="admin-header-divider" style={{ height: '20px', width: '1px', background: 'var(--border-subtle)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="admin-header-title" style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              Enterprise Admin Console
            </span>
            <span className="badge badge-brand admin-header-badge" style={{ fontSize: '9.5px', padding: '2px 8px' }}>
              Blueprint v1.0
            </span>
          </div>
        </div>

        {/* Right: Verified Admin Email + Logout + View Live Site */}
        <div className="admin-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div
            className="admin-header-email"
            title={`Verified Admin UID: ${adminUser.uid}`}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: '20px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.8rem', color: '#10B981', fontWeight: 600 }}
          >
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
            <span>{adminUser.email}</span>
          </div>

          <button
            onClick={onLogout}
            title="Logout"
            aria-label="Logout"
            className="btn btn-sm btn-secondary admin-logout-btn"
            style={{ padding: '6px 12px', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <LogOut size={14} /> <span className="admin-btn-label">Logout</span>
          </button>

          <button
            onClick={onClose}
            title="View Live Website"
            aria-label="View Live Website"
            className="btn btn-sm btn-primary admin-live-btn"
            style={{ padding: '7px 14px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '7px', fontWeight: 600 }}
          >
            <Home size={14} />
            <span className="admin-btn-label-full">View Live Website</span>
            <span className="admin-btn-label-short">Website</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Workspace Body (Fixed Sidebar + Smooth Scroll Canvas) */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }} className="admin-workspace-container">
        {/* Mobile Sidebar Backdrop */}
        <div
          className={`admin-sidebar-backdrop ${mobileNavOpen ? 'is-open' : ''}`}
          onClick={() => setMobileNavOpen(false)}
        />

        {/* Sidebar Navigation */}
        <aside
          className={`admin-sidebar ${mobileNavOpen ? 'is-open' : ''}`}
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
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileNavOpen(false);
                    }}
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

        {/* Main Content Area */}
        <main
          className="admin-main"
          style={{
            flex: 1,
            padding: '28px 36px',
            overflowY: 'auto',
            background: 'var(--bg-canvas)'
          }}
        >
          <div style={{ maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
            {activeErrorMessages.length > 0 && (
              <div
                style={{
                  marginBottom: '18px',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  color: '#F59E0B',
                  fontSize: '0.84rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px'
                }}
              >
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div>{activeErrorMessages[0]}</div>
                  {activeErrorMessages.length > 1 && (
                    <div style={{ fontSize: '0.78rem', opacity: 0.9, marginTop: '4px' }}>
                      +{activeErrorMessages.length - 1} additional collection(s) failed to sync from Firestore.
                    </div>
                  )}
                </div>
              </div>
            )}

            {!hasAnyLoaded && activeErrorMessages.length === 0 && (
              <div style={{ marginBottom: '16px', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Loader size={14} style={{ animation: 'spin 1s linear infinite' }} /> Syncing live Firestore data...
              </div>
            )}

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
  );
}

export default function AdminModal({ isOpen, onClose, theme = 'dark', onToggleTheme }) {
  const [authStatus, setAuthStatus] = useState('loading'); // loading | unauthenticated | checking | authorized | unauthorized | disabled
  const [adminUser, setAdminUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const authRequestIdRef = useRef(0);
  const manualLoginActiveRef = useRef(false);
  const rejectionRef = useRef(null);
  const workspaceCleanupRef = useRef(null);

  // Firebase Auth state restoration & authorization check (no localStorage fallback)
  useEffect(() => {
    let cancelled = false;

    const unsub = subscribeToAuthState(async (firebaseUser) => {
      if (cancelled || manualLoginActiveRef.current) {
        return;
      }

      if (!firebaseUser) {
        authRequestIdRef.current += 1;
        setAdminUser(null);
        if (rejectionRef.current) {
          setAuthStatus(rejectionRef.current.status);
          setLoginError(rejectionRef.current.message);
        } else {
          setAuthStatus('unauthenticated');
        }
        return;
      }

      const reqId = ++authRequestIdRef.current;
      rejectionRef.current = null;
      setAuthStatus('checking');

      const authCheck = await verifyAdminAuthorization(firebaseUser.uid);
      if (cancelled || reqId !== authRequestIdRef.current) {
        return;
      }

      if (authCheck.status === 'authorized') {
        setAdminUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          ...authCheck.profile
        });
        setAuthStatus('authorized');
        setLoginError('');
      } else {
        const targetStatus =
          authCheck.status === 'disabled'
            ? 'disabled'
            : authCheck.status === 'unauthorized'
              ? 'unauthorized'
              : 'unauthenticated';

        if (targetStatus === 'unauthorized' || targetStatus === 'disabled') {
          rejectionRef.current = { status: targetStatus, message: authCheck.message };
        }
        setAdminUser(null);
        setAuthStatus(targetStatus);
        setLoginError(authCheck.message);
        await clearAuthSession().catch(() => {});
      }
    });

    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  const handleSessionRevoked = useCallback(async (reasonStatus, reasonMessage) => {
    authRequestIdRef.current += 1;
    if (workspaceCleanupRef.current) {
      workspaceCleanupRef.current();
    }
    rejectionRef.current = { status: reasonStatus, message: reasonMessage };
    setAdminUser(null);
    setAuthStatus(reasonStatus);
    setLoginError(reasonMessage);
    await clearAuthSession().catch(() => {});
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    manualLoginActiveRef.current = true;
    rejectionRef.current = null;
    setLoginLoading(true);
    setLoginError('');
    authRequestIdRef.current += 1;

    try {
      const result = await loginAdmin(email, password);
      authRequestIdRef.current += 1;

      if (result.success) {
        rejectionRef.current = null;
        manualLoginActiveRef.current = false;
        setAdminUser({
          uid: result.user.uid,
          email: result.user.email,
          ...result.profile
        });
        setAuthStatus('authorized');
        setLoginError('');
        setPassword('');
      } else {
        const nextStatus =
          result.status === 'disabled' || result.status === 'unauthorized'
            ? result.status
            : 'unauthenticated';
        if (nextStatus === 'disabled' || nextStatus === 'unauthorized') {
          rejectionRef.current = { status: nextStatus, message: result.message };
        }
        manualLoginActiveRef.current = false;
        setAdminUser(null);
        setAuthStatus(nextStatus);
        setLoginError(result.message);
      }
    } catch (err) {
      manualLoginActiveRef.current = false;
      setAdminUser(null);
      setAuthStatus('unauthenticated');
      setLoginError(err?.message || 'Unexpected error during sign-in.');
    } finally {
      manualLoginActiveRef.current = false;
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    const uid = adminUser?.uid || '';
    const userEmail = adminUser?.email || '';

    authRequestIdRef.current += 1;
    rejectionRef.current = null;

    // Tear down all admin Firestore listeners before signing out
    if (workspaceCleanupRef.current) {
      workspaceCleanupRef.current();
    }

    setAdminUser(null);
    setAuthStatus('unauthenticated');
    setLoginError('');
    setEmail('');
    setPassword('');

    try {
      await logoutAdmin(uid, userEmail);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Do not mount AdminWorkspace or render UI when closed
  if (!isOpen) return null;

  const isCheckingSession = authStatus === 'loading' || authStatus === 'checking';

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
      {/* 1. VERIFYING SESSION GATE */}
      {isCheckingSession && (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'radial-gradient(circle at 50% 30%, rgba(242, 90, 25, 0.08) 0%, var(--bg-canvas) 70%)' }}>
          <button
            onClick={onClose}
            className="btn btn-sm btn-secondary admin-gate-back-btn"
            style={{ position: 'absolute', top: '24px', left: '24px', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Return to Public Website
          </button>

          <div
            className="card"
            style={{
              maxWidth: '400px',
              width: '100%',
              textAlign: 'center',
              padding: '36px 32px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <Loader size={28} color="var(--brand-primary)" style={{ animation: 'spin 1s linear infinite', margin: '0 auto 14px auto' }} />
            <h3 style={{ fontSize: '1.1rem', margin: '0 0 6px 0', color: 'var(--text-primary)' }}>
              Verifying Administrator Access
            </h3>
            <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
              Checking Firebase Authentication and administrator permissions...
            </p>
          </div>
        </div>
      )}

      {/* 2. LOGIN / UNAUTHORIZED / DISABLED GATE */}
      {!isCheckingSession && authStatus !== 'authorized' && (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'radial-gradient(circle at 50% 30%, rgba(242, 90, 25, 0.08) 0%, var(--bg-canvas) 70%)' }}>
          <button
            onClick={onClose}
            className="btn btn-sm btn-secondary admin-gate-back-btn"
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
              Secured by Firebase Authentication & Firestore Role Verification
            </div>
          </div>
        </div>
      )}

      {/* 3. AUTHENTICATED & AUTHORIZED WORKSPACE */}
      {!isCheckingSession && authStatus === 'authorized' && adminUser && (
        <AdminWorkspace
          adminUser={adminUser}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onClose={onClose}
          onLogout={handleLogout}
          onRevoked={handleSessionRevoked}
          cleanupRef={workspaceCleanupRef}
        />
      )}
    </div>
  );
}
