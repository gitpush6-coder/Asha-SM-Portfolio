// ==========================================================================
// AASHA-SM TECHNOLOGIES — ADMIN / CMS CENTRAL DATA STORE
// Supports full CRUD, LocalStorage persistence & real-time update events
// Aligned with Blueprint Document Section 9 (Admin/CMS Flow & Module Matrix)
// ==========================================================================

import { PROJECTS_DATA } from '../components/FeaturedProjects';
import { SERVICES_DATA } from '../components/ServicesSection';

const STORAGE_KEYS = {
  LEADS: 'aasha_admin_leads',
  PROJECTS: 'aasha_admin_projects',
  SERVICES: 'aasha_admin_services',
  FAQS: 'aasha_admin_faqs',
  TESTIMONIALS: 'aasha_admin_testimonials',
  CAREERS: 'aasha_admin_careers',
  BLOG: 'aasha_admin_blogs',
  SETTINGS: 'aasha_admin_settings',
  AUDIT: 'aasha_admin_audit_logs',
  AUTH: 'aasha_admin_auth'
};

// Initial Seed Leads
const INITIAL_LEADS = [
  {
    id: 'lead-101',
    name: 'Rajesh Sharma',
    company: 'Apex Logistics Ltd',
    email: 'rajesh.sharma@apexlogistics.in',
    phone: '+91 98230 45612',
    service: 'custom-software',
    projectType: 'Warehouse & Fleet ERP',
    budget: 'enterprise',
    contactMethod: 'whatsapp',
    message: 'We are seeking a centralized ERP to monitor multi-depot fleet dispatch, driver logs, and live fuel tracking.',
    status: 'New',
    priority: 'High',
    date: '2026-09-20T14:32:00.000Z',
    notes: 'Urgent enquiry — requires demo call on Tuesday.',
    followUpDate: '2026-09-23',
    assignedTo: 'Technical Director'
  },
  {
    id: 'lead-102',
    name: 'Dr. Ananya Joshi',
    company: 'Sanjeevani Clinic Group',
    email: 'contact@sanjeevaniclinic.org',
    phone: '+91 94220 89123',
    service: 'website-development',
    projectType: 'Clinic Portal & Test Bookings',
    budget: 'growth',
    contactMethod: 'phone',
    message: 'Need a patient consultation booking platform with automated WhatsApp reminder alerts.',
    status: 'Contacted',
    priority: 'Medium',
    date: '2026-09-19T10:15:00.000Z',
    notes: 'Shared case study and scheduled architecture discovery call.',
    followUpDate: '2026-09-22',
    assignedTo: 'Senior Consultant'
  },
  {
    id: 'lead-103',
    name: 'Vikram Mehta',
    company: 'UrbanMart Retail',
    email: 'vikram@urbanmartretail.com',
    phone: '+91 91580 33410',
    service: 'whatsapp-api',
    projectType: 'WhatsApp Commerce Catalogue & Bot',
    budget: 'standard',
    contactMethod: 'whatsapp',
    message: 'Looking to automate daily grocery catalog broadcasts and accept UPI order checkouts via WhatsApp bot.',
    status: 'In Progress',
    priority: 'High',
    date: '2026-09-18T16:45:00.000Z',
    notes: 'Proposal sent. Awaiting Meta Business Verification approval.',
    followUpDate: '2026-09-24',
    assignedTo: 'Lead Architect'
  },
  {
    id: 'lead-104',
    name: 'Pooja Patil',
    company: 'EduTech Horizons',
    email: 'pooja.p@edutechhorizons.co.in',
    phone: '+91 97630 11984',
    service: 'mobile-applications',
    projectType: 'Student Mobile Learning App (Flutter/React Native)',
    budget: 'growth',
    contactMethod: 'email',
    message: 'Cross-platform app for student video classes, offline PDF download, and quiz engine.',
    status: 'Closed',
    priority: 'Medium',
    date: '2026-09-15T11:20:00.000Z',
    notes: 'Contract signed. Moved to Sprint 01 Analysis & Wireframes.',
    followUpDate: '2026-09-21',
    assignedTo: 'Project Manager'
  }
];

// Initial Seed FAQs
const INITIAL_FAQS = [
  {
    id: 'faq-1',
    category: 'Timelines',
    q: 'What typical project timelines do you work with?',
    a: 'Project timelines depend on the scope and complexity of your requirements. A custom responsive website or landing page typically takes 2 to 4 weeks, while comprehensive custom software (CRM/ERP), cross-platform mobile apps, or multi-step AI automations range from 6 to 12 weeks. During Step 02 (Strategy), we provide a detailed sprint roadmap with clear milestone delivery dates.',
    published: true
  },
  {
    id: 'faq-2',
    category: 'Integrations',
    q: 'Can you integrate with our existing ERP, CRM, or third-party APIs?',
    a: 'Yes. Seamless integration is a core strength. We build custom API connectors, webhooks, and middleware to synchronize data across existing legacy databases, third-party CRMs, payment gateways, and WhatsApp Business API without interrupting your day-to-day operations.',
    published: true
  },
  {
    id: 'faq-3',
    category: 'Ownership',
    q: 'Who owns the source code and intellectual property (IP)?',
    a: 'You own 100% of the source code, digital assets, and intellectual property. Upon project completion and final milestone sign-off, we transfer full repository ownership, environment configurations, and technical documentation directly to your organization.',
    published: true
  },
  {
    id: 'faq-4',
    category: 'Support',
    q: 'Do you provide ongoing maintenance and technical support after launch?',
    a: 'Yes. As detailed in Step 07 of our Delivery Flow, we offer proactive post-launch maintenance, 24/7 uptime monitoring, security patches, regular database backups, and feature enhancements governed by dedicated Service Level Agreements (SLAs).',
    published: true
  },
  {
    id: 'faq-5',
    category: 'Quality',
    q: 'How does AASHA-SM TECHNOLOGIES ensure software quality and security?',
    a: 'We conduct comprehensive multi-stage Quality Assurance (QA) before any code reaches production. This includes functional testing, regression suites, cross-browser and mobile device validation, API payload stress testing, and security checks to eliminate vulnerabilities.',
    published: true
  },
  {
    id: 'faq-6',
    category: 'Onboarding',
    q: 'How do we begin a project with AASHA-SM TECHNOLOGIES?',
    a: 'You can start immediately by clicking the "Start a Project" button, contacting us directly via WhatsApp, or giving our engineering office a phone call. We will schedule an initial requirements discovery session within 24 hours to analyze your scope and present an architectural plan.',
    published: true
  }
];

// Initial Seed Testimonials
const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    quote: "AASHA-SM TECHNOLOGIES delivered our custom ERP system within our exact milestone schedule. Their 7-step roadmap gave us complete visibility from database design to staff rollout.",
    author: "Senior Operations Director",
    company: "Manufacturing & Distribution Client",
    service: "Custom ERP & Workflow Suite",
    rating: 5,
    visible: true
  },
  {
    id: 'test-2',
    quote: "The WhatsApp Cloud API integration transformed our retail operations. Our customer support response time dropped significantly, and order confirmations are fully automated.",
    author: "Founder & Head of Growth",
    company: "Omnichannel Consumer Brand",
    service: "WhatsApp & API Integration",
    rating: 5,
    visible: true
  },
  {
    id: 'test-3',
    quote: "Their team engineered a clean, modern web application that passed all our QA security and cross-device testing with flying colors. Responsive, transparent, and technically rigorous.",
    author: "Technical Product Lead",
    company: "Healthcare Solutions Partner",
    service: "Web Application & QA Testing",
    rating: 5,
    visible: true
  }
];

// Initial Seed Careers (Blueprint Page 7)
const INITIAL_CAREERS = [
  {
    id: 'career-1',
    title: 'Full Stack React / Node.js Engineer',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Pune / Remote',
    experience: '2-4 Years',
    status: 'Active',
    description: 'Lead client engineering projects across React, Tailwind, Node.js, and PostgreSQL.'
  },
  {
    id: 'career-2',
    title: 'Software Engineering Intern',
    department: 'Engineering',
    type: 'Internship (6 Months)',
    location: 'Hybrid / Onsite',
    experience: 'Final Year / Freshers',
    status: 'Active',
    description: 'Hands-on practical development internship working on live commercial applications and API integrations.'
  },
  {
    id: 'career-3',
    title: 'QA & Automation Test Specialist',
    department: 'Quality Assurance',
    type: 'Full-Time',
    location: 'Pune / Remote',
    experience: '1-3 Years',
    status: 'Active',
    description: 'Responsible for functional, regression, REST API validation and cross-browser quality assurance.'
  }
];

// Initial Seed Blogs (Blueprint Page 7)
const INITIAL_BLOGS = [
  {
    id: 'blog-1',
    title: 'Why Growing Enterprises Are Replacing Legacy Spreadsheets with Custom ERPs',
    category: 'Enterprise Software',
    date: 'September 15, 2026',
    author: 'Aasha Tech Architecture Team',
    status: 'Published',
    summary: 'A deep dive into operational bottlenecks, data security risks, and how dedicated web ERPs increase team productivity by 40%.'
  },
  {
    id: 'blog-2',
    title: 'Architecting High-Throughput WhatsApp Cloud API for E-Commerce',
    category: 'API & Automation',
    date: 'September 08, 2026',
    author: 'Cloud Integration Group',
    status: 'Published',
    summary: 'Best practices for Meta business verification, interactive messaging templates, and automated webhook pipelines.'
  }
];

// Initial Company Settings (Blueprint Page 7)
const INITIAL_SETTINGS = {
  companyName: 'AASHA-SM TECHNOLOGIES PRIVATE LIMITED',
  tagline: 'Enterprise Digital Engineering & Custom Software Architecture',
  phone: '+91 84849 53288',
  whatsapp: '+91 84849 53288',
  email: 'contact@aashatech.com',
  address: 'Commercial IT Hub, Pune, Maharashtra, India 411045',
  workingHours: 'Mon – Sat: 09:30 AM – 07:00 PM IST',
  seoTitle: 'AASHA-SM TECHNOLOGIES — Enterprise Software, Web & Mobile Engineering',
  seoDescription: 'Partner with AASHA-SM TECHNOLOGIES for bespoke custom software, high-performance web applications, cross-platform mobile apps, and business automations.',
  maintenanceMode: false
};

// Initial Seed Audit Logs
const INITIAL_AUDIT = [
  {
    id: 'log-1',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    action: 'System Initialized',
    module: 'System',
    user: 'Super Admin',
    details: 'AASHA-SM Production Platform initialized with 8 Core Services and 6 Case Studies.'
  },
  {
    id: 'log-2',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    action: 'Lead Captured',
    module: 'Leads CRM',
    user: 'System Bot',
    details: 'New enterprise inquiry received from Rajesh Sharma (Apex Logistics Ltd).'
  }
];

// -------------------------------------------------------------
// EVENT DISPATCHER FOR COMPONENT AUTO-REFRESH
// -------------------------------------------------------------
const emitStoreUpdate = (key) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('aasha_store_update', { detail: { key } }));
  }
};

// -------------------------------------------------------------
// HELPER STORAGE FUNCTIONS
// -------------------------------------------------------------
const getStored = (key, defaultVal) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
};

const setStored = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    emitStoreUpdate(key);
  } catch (e) {
    console.error('Storage error:', e);
  }
};

// -------------------------------------------------------------
// ADMIN STORE API
// -------------------------------------------------------------
export const adminStore = {
  // --- AUDIT LOGS ---
  getAuditLogs: () => getStored(STORAGE_KEYS.AUDIT, INITIAL_AUDIT),
  logAction: (action, module, details, user = 'Admin') => {
    const current = adminStore.getAuditLogs();
    const entry = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString(),
      action,
      module,
      details,
      user
    };
    setStored(STORAGE_KEYS.AUDIT, [entry, ...current.slice(0, 99)]);
  },

  // --- LEADS CRM ---
  getLeads: () => getStored(STORAGE_KEYS.LEADS, INITIAL_LEADS),
  saveLead: (lead) => {
    const leads = adminStore.getLeads();
    const newLead = {
      ...lead,
      id: 'lead-' + Date.now(),
      date: new Date().toISOString(),
      status: lead.status || 'New',
      priority: lead.priority || 'High',
      notes: lead.notes || '',
      followUpDate: lead.followUpDate || '',
      assignedTo: lead.assignedTo || 'Unassigned'
    };
    setStored(STORAGE_KEYS.LEADS, [newLead, ...leads]);
    adminStore.logAction('New Lead Captured', 'Leads CRM', `Lead from ${newLead.name} (${newLead.company || 'Individual'})`);
    return newLead;
  },
  updateLead: (id, updates) => {
    const leads = adminStore.getLeads();
    const updated = leads.map(l => l.id === id ? { ...l, ...updates } : l);
    setStored(STORAGE_KEYS.LEADS, updated);
    adminStore.logAction('Lead Updated', 'Leads CRM', `Lead ID ${id} updated with status: ${updates.status || 'Modified'}`);
  },
  deleteLead: (id) => {
    const leads = adminStore.getLeads().filter(l => l.id !== id);
    setStored(STORAGE_KEYS.LEADS, leads);
    adminStore.logAction('Lead Deleted', 'Leads CRM', `Deleted lead record ${id}`);
  },

  // --- PROJECTS ---
  getProjects: () => getStored(STORAGE_KEYS.PROJECTS, PROJECTS_DATA),
  saveProject: (project) => {
    const projects = adminStore.getProjects();
    if (project.id && projects.some(p => p.id === project.id)) {
      const updated = projects.map(p => p.id === project.id ? project : p);
      setStored(STORAGE_KEYS.PROJECTS, updated);
      adminStore.logAction('Project Updated', 'Projects', `Updated project: ${project.title}`);
    } else {
      const newProj = {
        ...project,
        id: project.id || 'proj-' + Date.now(),
        accentColor: project.accentColor || '#F25A19',
        badge: project.badge || project.category || 'Featured'
      };
      setStored(STORAGE_KEYS.PROJECTS, [newProj, ...projects]);
      adminStore.logAction('Project Created', 'Projects', `Created project: ${newProj.title}`);
    }
  },
  deleteProject: (id) => {
    const projects = adminStore.getProjects().filter(p => p.id !== id);
    setStored(STORAGE_KEYS.PROJECTS, projects);
    adminStore.logAction('Project Deleted', 'Projects', `Removed project ${id}`);
  },

  // --- SERVICES ---
  getServices: () => getStored(STORAGE_KEYS.SERVICES, SERVICES_DATA),
  updateService: (updatedService) => {
    const services = adminStore.getServices();
    const updated = services.map(s => s.id === updatedService.id ? { ...s, ...updatedService } : s);
    setStored(STORAGE_KEYS.SERVICES, updated);
    adminStore.logAction('Service Modified', 'Services', `Updated service spec: ${updatedService.title}`);
  },

  // --- FAQS ---
  getFaqs: () => getStored(STORAGE_KEYS.FAQS, INITIAL_FAQS),
  saveFaq: (faq) => {
    const faqs = adminStore.getFaqs();
    if (faq.id && faqs.some(f => f.id === faq.id)) {
      const updated = faqs.map(f => f.id === faq.id ? faq : f);
      setStored(STORAGE_KEYS.FAQS, updated);
      adminStore.logAction('FAQ Updated', 'FAQs', `Edited FAQ: "${faq.q.slice(0, 30)}..."`);
    } else {
      const newFaq = { ...faq, id: 'faq-' + Date.now(), published: true };
      setStored(STORAGE_KEYS.FAQS, [...faqs, newFaq]);
      adminStore.logAction('FAQ Created', 'FAQs', `Added FAQ: "${newFaq.q.slice(0, 30)}..."`);
    }
  },
  deleteFaq: (id) => {
    const faqs = adminStore.getFaqs().filter(f => f.id !== id);
    setStored(STORAGE_KEYS.FAQS, faqs);
    adminStore.logAction('FAQ Deleted', 'FAQs', `Removed FAQ ${id}`);
  },

  // --- TESTIMONIALS ---
  getTestimonials: () => getStored(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS),
  saveTestimonial: (t) => {
    const list = adminStore.getTestimonials();
    if (t.id && list.some(item => item.id === t.id)) {
      const updated = list.map(item => item.id === t.id ? t : item);
      setStored(STORAGE_KEYS.TESTIMONIALS, updated);
      adminStore.logAction('Testimonial Updated', 'Testimonials', `Updated review by ${t.author}`);
    } else {
      const newT = { ...t, id: 'test-' + Date.now(), visible: true };
      setStored(STORAGE_KEYS.TESTIMONIALS, [newT, ...list]);
      adminStore.logAction('Testimonial Added', 'Testimonials', `Added review by ${newT.author}`);
    }
  },
  deleteTestimonial: (id) => {
    const list = adminStore.getTestimonials().filter(t => t.id !== id);
    setStored(STORAGE_KEYS.TESTIMONIALS, list);
    adminStore.logAction('Testimonial Removed', 'Testimonials', `Removed review ${id}`);
  },

  // --- CAREERS ---
  getCareers: () => getStored(STORAGE_KEYS.CAREERS, INITIAL_CAREERS),
  saveCareer: (job) => {
    const list = adminStore.getCareers();
    if (job.id && list.some(j => j.id === job.id)) {
      const updated = list.map(j => j.id === job.id ? job : j);
      setStored(STORAGE_KEYS.CAREERS, updated);
      adminStore.logAction('Career Opening Updated', 'Careers', `Updated position: ${job.title}`);
    } else {
      const newJob = { ...job, id: 'career-' + Date.now(), status: 'Active' };
      setStored(STORAGE_KEYS.CAREERS, [newJob, ...list]);
      adminStore.logAction('Career Opening Created', 'Careers', `Posted position: ${newJob.title}`);
    }
  },
  deleteCareer: (id) => {
    const list = adminStore.getCareers().filter(j => j.id !== id);
    setStored(STORAGE_KEYS.CAREERS, list);
    adminStore.logAction('Career Deleted', 'Careers', `Removed job ${id}`);
  },

  // --- BLOG / INSIGHTS ---
  getBlogs: () => getStored(STORAGE_KEYS.BLOG, INITIAL_BLOGS),
  saveBlog: (post) => {
    const list = adminStore.getBlogs();
    if (post.id && list.some(p => p.id === post.id)) {
      const updated = list.map(p => p.id === post.id ? post : p);
      setStored(STORAGE_KEYS.BLOG, updated);
      adminStore.logAction('Blog Updated', 'Blog', `Updated article: ${post.title}`);
    } else {
      const newPost = { ...post, id: 'blog-' + Date.now(), status: 'Published', date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) };
      setStored(STORAGE_KEYS.BLOG, [newPost, ...list]);
      adminStore.logAction('Blog Published', 'Blog', `Published article: ${newPost.title}`);
    }
  },
  deleteBlog: (id) => {
    const list = adminStore.getBlogs().filter(p => p.id !== id);
    setStored(STORAGE_KEYS.BLOG, list);
    adminStore.logAction('Blog Deleted', 'Blog', `Removed article ${id}`);
  },

  // --- SETTINGS ---
  getSettings: () => getStored(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS),
  saveSettings: (settings) => {
    setStored(STORAGE_KEYS.SETTINGS, settings);
    adminStore.logAction('Settings Updated', 'Settings', 'Updated company contact and SEO configuration.');
  },

  // --- AUTH STATUS ---
  getAuth: () => getStored(STORAGE_KEYS.AUTH, { isAuthenticated: false, user: null }),
  setAuth: (authData) => setStored(STORAGE_KEYS.AUTH, authData),
  logout: () => {
    setStored(STORAGE_KEYS.AUTH, { isAuthenticated: false, user: null });
    adminStore.logAction('Admin Logout', 'Authentication', 'Admin logged out of console.');
  },

  // --- RESET ALL DATA TO DEFAULTS ---
  resetToDefaults: () => {
    localStorage.removeItem(STORAGE_KEYS.LEADS);
    localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    localStorage.removeItem(STORAGE_KEYS.SERVICES);
    localStorage.removeItem(STORAGE_KEYS.FAQS);
    localStorage.removeItem(STORAGE_KEYS.TESTIMONIALS);
    localStorage.removeItem(STORAGE_KEYS.CAREERS);
    localStorage.removeItem(STORAGE_KEYS.BLOG);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    localStorage.removeItem(STORAGE_KEYS.AUDIT);
    emitStoreUpdate('all');
  }
};
