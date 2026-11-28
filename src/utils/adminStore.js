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
  AUTH: 'aasha_admin_auth',
  CHECKLIST: 'aasha_admin_checklist'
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
// BUG FIX #15/#16/#17 — corrected field names: q→question, a→answer, published→status
const INITIAL_FAQS = [
  {
    id: 'faq-1',
    category: 'Timelines',
    question: 'What typical project timelines do you work with?',
    answer: 'Project timelines depend on the scope and complexity of your requirements. A custom responsive website or landing page typically takes 2 to 4 weeks, while comprehensive custom software (CRM/ERP), cross-platform mobile apps, or multi-step AI automations range from 6 to 12 weeks. During Step 02 (Strategy), we provide a detailed sprint roadmap with clear milestone delivery dates.',
    status: 'Active',
    order: 1,
    // Back-compat aliases for UI components that still use old field names
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  },
  {
    id: 'faq-2',
    category: 'Integrations',
    question: 'Can you integrate with our existing ERP, CRM, or third-party APIs?',
    answer: 'Yes. Seamless integration is a core strength. We build custom API connectors, webhooks, and middleware to synchronize data across existing legacy databases, third-party CRMs, payment gateways, and WhatsApp Business API without interrupting your day-to-day operations.',
    status: 'Active',
    order: 2,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  },
  {
    id: 'faq-3',
    category: 'Ownership',
    question: 'Who owns the source code and intellectual property (IP)?',
    answer: 'You own 100% of the source code, digital assets, and intellectual property. Upon project completion and final milestone sign-off, we transfer full repository ownership, environment configurations, and technical documentation directly to your organization.',
    status: 'Active',
    order: 3,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  },
  {
    id: 'faq-4',
    category: 'Support',
    question: 'Do you provide ongoing maintenance and technical support after launch?',
    answer: 'Yes. As detailed in Step 07 of our Delivery Flow, we offer proactive post-launch maintenance, 24/7 uptime monitoring, security patches, regular database backups, and feature enhancements governed by dedicated Service Level Agreements (SLAs).',
    status: 'Active',
    order: 4,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  },
  {
    id: 'faq-5',
    category: 'Quality',
    question: 'How does AASHA-SM TECHNOLOGIES ensure software quality and security?',
    answer: 'We conduct comprehensive multi-stage Quality Assurance (QA) before any code reaches production. This includes functional testing, regression suites, cross-browser and mobile device validation, API payload stress testing, and security checks to eliminate vulnerabilities.',
    status: 'Active',
    order: 5,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  },
  {
    id: 'faq-6',
    category: 'Onboarding',
    question: 'How do we begin a project with AASHA-SM TECHNOLOGIES?',
    answer: 'You can start immediately by clicking the "Start a Project" button, contacting us directly via WhatsApp, or giving our engineering office a phone call. We will schedule an initial requirements discovery session within 24 hours to analyze your scope and present an architectural plan.',
    status: 'Active',
    order: 6,
    get q() { return this.question; },
    get a() { return this.answer; },
    get published() { return this.status === 'Active'; }
  }
];

// Initial Seed Testimonials (clientReviews)
// BUG FIX #11/#12/#13/#14 — corrected field names: quote→review, author→clientName, visible→featured
const INITIAL_TESTIMONIALS = [
  {
    id: 'test-1',
    clientName: "Senior Operations Director",
    company: "Manufacturing & Distribution Client",
    rating: 5,
    review: "AASHA-SM TECHNOLOGIES delivered our custom ERP system within our exact milestone schedule. Their 7-step roadmap gave us complete visibility from database design to staff rollout.",
    projectId: '',
    status: 'Published',
    featured: true,
    // Back-compat aliases for UI components
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; }
  },
  {
    id: 'test-2',
    clientName: "Founder & Head of Growth",
    company: "Omnichannel Consumer Brand",
    rating: 5,
    review: "The WhatsApp Cloud API integration transformed our retail operations. Our customer support response time dropped significantly, and order confirmations are fully automated.",
    projectId: '',
    status: 'Published',
    featured: true,
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; }
  },
  {
    id: 'test-3',
    clientName: "Technical Product Lead",
    company: "Healthcare Solutions Partner",
    rating: 5,
    review: "Their team engineered a clean, modern web application that passed all our QA security and cross-device testing with flying colors. Responsive, transparent, and technically rigorous.",
    projectId: '',
    status: 'Published',
    featured: true,
    get author() { return this.clientName; },
    get quote() { return this.review; },
    get visible() { return this.featured; }
  }
];

// Initial Seed Careers (Blueprint Page 7)
// BUG FIX #18/#19/#20/#21/#22 — corrected field names: title→jobTitle, type→employmentType
//   added missing fields: requirements, salaryRange, deadline
const INITIAL_CAREERS = [
  {
    id: 'career-1',
    jobTitle: 'Full Stack React / Node.js Engineer',
    department: 'Engineering',
    employmentType: 'Full-Time',
    location: 'Pune / Remote',
    description: 'Lead client engineering projects across React, Tailwind, Node.js, and PostgreSQL.',
    requirements: ['2-4 years React/Node.js experience', 'PostgreSQL proficiency', 'REST API design'],
    salaryRange: '₹8L – ₹14L per annum',
    status: 'Active',
    deadline: '',
    // Back-compat aliases for UI
    get title() { return this.jobTitle; },
    get type() { return this.employmentType; },
    experience: '2-4 Years'
  },
  {
    id: 'career-2',
    jobTitle: 'Software Engineering Intern',
    department: 'Engineering',
    employmentType: 'Internship (6 Months)',
    location: 'Hybrid / Onsite',
    description: 'Hands-on practical development internship working on live commercial applications and API integrations.',
    requirements: ['Final year / freshers welcome', 'React or Node.js basics', 'Git workflow'],
    salaryRange: 'Stipend: ₹8,000 – ₹12,000/month',
    status: 'Active',
    deadline: '',
    get title() { return this.jobTitle; },
    get type() { return this.employmentType; },
    experience: 'Final Year / Freshers'
  },
  {
    id: 'career-3',
    jobTitle: 'QA & Automation Test Specialist',
    department: 'Quality Assurance',
    employmentType: 'Full-Time',
    location: 'Pune / Remote',
    description: 'Responsible for functional, regression, REST API validation and cross-browser quality assurance.',
    requirements: ['1-3 years QA experience', 'Selenium or Playwright', 'API testing (Postman/Newman)'],
    salaryRange: '₹5L – ₹9L per annum',
    status: 'Active',
    deadline: '',
    get title() { return this.jobTitle; },
    get type() { return this.employmentType; },
    experience: '1-3 Years'
  }
];

// Initial Seed Blog Posts (collection: blogPosts)
// BUG FIX #24/#25/#26/#27/#28/#29/#30 — added slug, content, excerpt, authorId, coverImage, tags, publishedAt
const INITIAL_BLOGS = [
  {
    id: 'blog-1',
    title: 'Why Growing Enterprises Are Replacing Legacy Spreadsheets with Custom ERPs',
    slug: 'why-enterprises-replacing-spreadsheets-custom-erps',
    excerpt: 'A deep dive into operational bottlenecks, data security risks, and how dedicated web ERPs increase team productivity by 40%.',
    content: '',
    category: 'Enterprise Software',
    authorId: 'Aasha Tech Architecture Team',
    coverImage: '',
    tags: ['ERP', 'Enterprise Software', 'Digital Transformation'],
    status: 'Published',
    publishedAt: 'September 15, 2026',
    // Back-compat aliases for UI
    get summary() { return this.excerpt; },
    get author() { return this.authorId; },
    get date() { return this.publishedAt; }
  },
  {
    id: 'blog-2',
    title: 'Architecting High-Throughput WhatsApp Cloud API for E-Commerce',
    slug: 'architecting-whatsapp-cloud-api-ecommerce',
    excerpt: 'Best practices for Meta business verification, interactive messaging templates, and automated webhook pipelines.',
    content: '',
    category: 'API & Automation',
    authorId: 'Cloud Integration Group',
    coverImage: '',
    tags: ['WhatsApp API', 'Meta Business', 'E-Commerce', 'Automation'],
    status: 'Published',
    publishedAt: 'September 08, 2026',
    get summary() { return this.excerpt; },
    get author() { return this.authorId; },
    get date() { return this.publishedAt; }
  }
];

// Initial Company Settings (companySettings/general)
// BUG FIX #39/#40/#41 — added missing fields: socialLinks, logo, website
const INITIAL_SETTINGS = {
  companyName: 'AASHA-SM TECHNOLOGIES PRIVATE LIMITED',
  logo: '',                                               // BUG FIX #40
  tagline: 'Enterprise Digital Engineering & Custom Software Architecture',
  phone: '+91 84849 53288',
  whatsapp: '+91 84849 53288',
  email: 'SM@gmail.com',
  website: 'https://aashatech.com',                       // BUG FIX #41
  address: 'Commercial IT Hub, Pune, Maharashtra, India 411045',
  workingHours: 'Mon – Sat: 09:30 AM – 07:00 PM IST',
  socialLinks: {                                          // BUG FIX #39
    linkedin: '',
    twitter: '',
    instagram: '',
    facebook: ''
  },
  seoTitle: 'AASHA-SM TECHNOLOGIES — Enterprise Software, Web & Mobile Engineering',
  seoDescription: 'Partner with AASHA-SM TECHNOLOGIES for bespoke custom software, high-performance web applications, cross-platform mobile apps, and business automations.',
  maintenanceMode: false
};

// Initial Seed Audit Logs
// BUG FIX #31/#32/#33/#34/#35/#36 — corrected field names: user→userName, details→description
//   added missing fields: userId, recordId, ipAddress, metadata
const INITIAL_AUDIT = [
  {
    id: 'log-1',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    action: 'System Initialized',
    module: 'System',
    userId: '',
    userName: 'Super Admin',
    recordId: '',
    description: 'AASHA-SM Production Platform initialized with 8 Core Services and 6 Case Studies.',
    ipAddress: '',
    metadata: {},
    // Back-compat aliases
    get user() { return this.userName; },
    get details() { return this.description; }
  },
  {
    id: 'log-2',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    action: 'Lead Captured',
    module: 'Leads CRM',
    userId: '',
    userName: 'System Bot',
    recordId: 'lead-101',
    description: 'New enterprise inquiry received from Rajesh Sharma (Apex Logistics Ltd).',
    ipAddress: '',
    metadata: {},
    get user() { return this.userName; },
    get details() { return this.description; }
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
  // BUG FIX #31-36 — corrected field names; added userId, recordId, ipAddress, metadata
  getAuditLogs: () => getStored(STORAGE_KEYS.AUDIT, INITIAL_AUDIT),
  logAction: (action, module, description, userName = 'Admin', { userId = '', recordId = '', metadata = {} } = {}) => {
    const current = adminStore.getAuditLogs();
    const entry = {
      id: 'log-' + Date.now(),
      timestamp: new Date().toISOString(),
      action,
      module,
      userId,
      userName,
      recordId,
      description,
      ipAddress: '',
      metadata,
      // Back-compat aliases so existing UI still reads correctly
      get user() { return this.userName; },
      get details() { return this.description; }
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
  getProjects: () => {
    const stored = getStored(STORAGE_KEYS.PROJECTS, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      setStored(STORAGE_KEYS.PROJECTS, PROJECTS_DATA);
      return PROJECTS_DATA;
    }
    const cleaned = stored.filter(p => p.id !== 'project-gmb-sanjeevani' && p.id !== 'project-gmb-kalyani');
    const hasNaim = cleaned.some(p => p.id === 'project-gmb-naim-zaika');
    if (!hasNaim) {
      const naimProject = PROJECTS_DATA.find(p => p.id === 'project-gmb-naim-zaika');
      const merged = naimProject ? [naimProject, ...cleaned] : cleaned;
      setStored(STORAGE_KEYS.PROJECTS, merged);
      return merged;
    }
    if (cleaned.length !== stored.length) {
      setStored(STORAGE_KEYS.PROJECTS, cleaned);
    }
    return cleaned;
  },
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
  getServices: () => {
    const services = getStored(STORAGE_KEYS.SERVICES, SERVICES_DATA);
    if (!Array.isArray(services)) return SERVICES_DATA;
    return services.map(s => {
      if (s && typeof s.icon === 'object' && s.icon !== null) {
        return { ...s, icon: s.id || 'Globe' };
      }
      return s;
    });
  },
  updateService: (updatedService) => {
    const services = adminStore.getServices();
    const cleanService = {
      ...updatedService,
      icon: typeof updatedService.icon === 'string' ? updatedService.icon : (updatedService.id || 'Globe')
    };
    const updated = services.map(s => s.id === cleanService.id ? cleanService : s);
    setStored(STORAGE_KEYS.SERVICES, updated);
    adminStore.logAction('Service Modified', 'Services', `Updated service spec: ${cleanService.title}`);
  },
  deleteService: (id) => {
    const services = adminStore.getServices().filter(s => s.id !== id);
    setStored(STORAGE_KEYS.SERVICES, services);
    adminStore.logAction('Service Deleted', 'Services', `Removed service record ${id}`);
  },

  // --- FAQS ---
  // BUG FIX #15/#16/#17 — normalise field names when saving/reading
  getFaqs: () => {
    const faqs = getStored(STORAGE_KEYS.FAQS, INITIAL_FAQS);
    // Ensure back-compat aliases exist for plain objects from localStorage
    return faqs.map(f => ({
      ...f,
      question: f.question || f.q || '',
      answer: f.answer || f.a || '',
      status: f.status || (f.published !== false ? 'Active' : 'Draft'),
      get q() { return this.question; },
      get a() { return this.answer; },
      get published() { return this.status === 'Active'; }
    }));
  },
  saveFaq: (faq) => {
    const faqs = adminStore.getFaqs();
    const question = faq.question || faq.q || '';
    const answer = faq.answer || faq.a || '';
    const status = faq.status || (faq.published !== false ? 'Active' : 'Draft');
    const normalised = { ...faq, question, answer, status };
    if (faq.id && faqs.some(f => f.id === faq.id)) {
      const updated = faqs.map(f => f.id === faq.id ? normalised : f);
      setStored(STORAGE_KEYS.FAQS, updated);
      adminStore.logAction('FAQ Updated', 'FAQs', `Edited FAQ: "${question.slice(0, 30)}..."`);
    } else {
      const newFaq = { ...normalised, id: 'faq-' + Date.now() };
      setStored(STORAGE_KEYS.FAQS, [...faqs, newFaq]);
      adminStore.logAction('FAQ Created', 'FAQs', `Added FAQ: "${question.slice(0, 30)}..."`);
    }
  },
  deleteFaq: (id) => {
    const faqs = adminStore.getFaqs().filter(f => f.id !== id);
    setStored(STORAGE_KEYS.FAQS, faqs);
    adminStore.logAction('FAQ Deleted', 'FAQs', `Removed FAQ ${id}`);
  },

  // --- TESTIMONIALS (clientReviews) ---
  // BUG FIX #11/#12/#13/#14 — normalise field names: quote→review, author→clientName, visible→featured
  getTestimonials: () => {
    const list = getStored(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
    return list.map(t => ({
      ...t,
      clientName: t.clientName || t.author || '',
      review: t.review || t.quote || '',
      featured: t.featured ?? t.visible ?? true,
      status: t.status || 'Published',
      projectId: t.projectId || '',
      // Back-compat aliases
      get author() { return this.clientName; },
      get quote() { return this.review; },
      get visible() { return this.featured; }
    }));
  },
  saveTestimonial: (t) => {
    const list = adminStore.getTestimonials();
    const clientName = t.clientName || t.author || '';
    const review = t.review || t.quote || '';
    const featured = t.featured ?? t.visible ?? true;
    const normalised = { ...t, clientName, review, featured, status: t.status || 'Published', projectId: t.projectId || '' };
    if (t.id && list.some(item => item.id === t.id)) {
      const updated = list.map(item => item.id === t.id ? normalised : item);
      setStored(STORAGE_KEYS.TESTIMONIALS, updated);
      adminStore.logAction('Testimonial Updated', 'Testimonials', `Updated review by ${clientName}`);
    } else {
      const newT = { ...normalised, id: 'test-' + Date.now() };
      setStored(STORAGE_KEYS.TESTIMONIALS, [newT, ...list]);
      adminStore.logAction('Testimonial Added', 'Testimonials', `Added review by ${clientName}`);
    }
  },
  deleteTestimonial: (id) => {
    const list = adminStore.getTestimonials().filter(t => t.id !== id);
    setStored(STORAGE_KEYS.TESTIMONIALS, list);
    adminStore.logAction('Testimonial Removed', 'Testimonials', `Removed review ${id}`);
  },

  // --- CAREERS ---
  // BUG FIX #18/#19/#20/#21/#22 — normalise field names
  getCareers: () => {
    const list = getStored(STORAGE_KEYS.CAREERS, INITIAL_CAREERS);
    return list.map(j => ({
      ...j,
      jobTitle: j.jobTitle || j.title || '',
      employmentType: j.employmentType || j.type || 'Full-Time',
      requirements: j.requirements || [],
      salaryRange: j.salaryRange || '',
      deadline: j.deadline || '',
      // Back-compat aliases
      get title() { return this.jobTitle; },
      get type() { return this.employmentType; }
    }));
  },
  saveCareer: (job) => {
    const list = adminStore.getCareers();
    const jobTitle = job.jobTitle || job.title || '';
    const normalised = {
      ...job,
      jobTitle,
      employmentType: job.employmentType || job.type || 'Full-Time',
      requirements: job.requirements || [],
      salaryRange: job.salaryRange || '',
      deadline: job.deadline || '',
      status: job.status || 'Active'
    };
    if (job.id && list.some(j => j.id === job.id)) {
      const updated = list.map(j => j.id === job.id ? normalised : j);
      setStored(STORAGE_KEYS.CAREERS, updated);
      adminStore.logAction('Career Opening Updated', 'Careers', `Updated position: ${jobTitle}`);
    } else {
      const newJob = { ...normalised, id: 'career-' + Date.now() };
      setStored(STORAGE_KEYS.CAREERS, [newJob, ...list]);
      adminStore.logAction('Career Opening Created', 'Careers', `Posted position: ${jobTitle}`);
    }
  },
  deleteCareer: (id) => {
    const list = adminStore.getCareers().filter(j => j.id !== id);
    setStored(STORAGE_KEYS.CAREERS, list);
    adminStore.logAction('Career Deleted', 'Careers', `Removed job ${id}`);
  },

  // --- BLOG POSTS (blogPosts) ---
  // BUG FIX #24-30 — normalise field names; add slug, tags, coverImage, excerpt, authorId
  getBlogs: () => {
    const list = getStored(STORAGE_KEYS.BLOG, INITIAL_BLOGS);
    return list.map(p => ({
      ...p,
      slug: p.slug || p.title?.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') || '',
      excerpt: p.excerpt || p.summary || '',
      authorId: p.authorId || p.author || '',
      coverImage: p.coverImage || '',
      tags: p.tags || [],
      publishedAt: p.publishedAt || p.date || '',
      // Back-compat aliases
      get summary() { return this.excerpt; },
      get author() { return this.authorId; },
      get date() { return this.publishedAt; }
    }));
  },
  saveBlog: (post) => {
    const list = adminStore.getBlogs();
    const slug = post.slug || post.title?.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') || '';
    const publishedAt = post.publishedAt || post.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const normalised = {
      ...post,
      slug,
      excerpt: post.excerpt || post.summary || '',
      authorId: post.authorId || post.author || '',
      coverImage: post.coverImage || '',
      tags: post.tags || [],
      status: post.status || 'Published',
      publishedAt
    };
    if (post.id && list.some(p => p.id === post.id)) {
      const updated = list.map(p => p.id === post.id ? normalised : p);
      setStored(STORAGE_KEYS.BLOG, updated);
      adminStore.logAction('Blog Updated', 'Blog', `Updated article: ${post.title}`);
    } else {
      const newPost = { ...normalised, id: 'blog-' + Date.now() };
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
