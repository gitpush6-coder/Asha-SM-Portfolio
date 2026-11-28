import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Code, Layers, Smartphone, Bot, Layout, CheckCircle, Globe, MapPin, Star } from 'lucide-react';

export const PROJECTS_DATA = [
  // 1. WEBSITES (Live Client Implementations)
  {
    id: 'project-kiran-distributors',
    title: 'Kiran Distributors',
    category: 'Websites',
    industry: 'Healthcare Supplies / Distribution',
    summary: 'A professional distribution website designed to present pharmaceutical and hospital-equipment offerings while providing businesses with a clear path for product and service enquiries.',
    problem: 'Client lacked a structured digital product catalog for institutional healthcare buyers, leading to reliance on manual PDF brochures and phone calls.',
    solution: 'Engineered a modern, responsive digital presence featuring structured medical equipment categories, instant enquiry forms, and rapid page loading.',
    features: [
      'Comprehensive hospital & surgical catalog presentation',
      'Direct enquiry lead generation with CRM notification trigger',
      'Sub-second page speeds with Core Web Vitals optimization',
      'SEO-structured metadata for healthcare distribution queries'
    ],
    techStack: ['React.js', 'JavaScript', 'Firebase', 'Tailwind CSS'],
    outcome: 'Elevated corporate credibility, generated 60+ qualified monthly healthcare inquiries, and streamlined buyer communication.',
    accentColor: '#0EA5E9',
    badge: 'WEBSITES'
  },
  {
    id: 'project-gdr-jewellers',
    title: 'GDR Jewellers',
    category: 'Websites',
    industry: 'Jewellery & Wholesale',
    summary: 'A premium jewellery website designed to showcase sterling silver jewellery products and create a professional wholesale-oriented digital presence.',
    problem: 'Showroom needed an elegant online showcase to display intricate sterling silver collections to out-of-town retail jewelers and wholesale buyers.',
    solution: 'Designed and deployed a luxury catalog website with retina product showcases, occasion collections, and direct wholesale WhatsApp chat integration.',
    features: [
      'High-resolution visual product gallery with category filters',
      'Occasion-based collections (Bridal, Festive, Everyday Sterling)',
      'Direct WhatsApp inquiry button on every product item',
      'Ultra-fast cloud image delivery and mobile-first experience'
    ],
    techStack: ['React.js', 'JavaScript', 'Firebase', 'Responsive UI'],
    outcome: 'Expanded wholesale inquiries across multiple regional districts and increased dealer engagement by 75%.',
    accentColor: '#F59E0B',
    badge: 'WEBSITES'
  },
  {
    id: 'project-ecommerce',
    title: 'Omnichannel E-Commerce & Retail Store',
    category: 'Websites',
    industry: 'Retail & Consumer Goods',
    summary: 'A high-converting online storefront engineered with fast checkout flows, payment gateway integrations, real-time inventory management, and automated GST billing.',
    problem: 'Legacy platform was slow, dropped mobile checkouts, and lacked automated inventory sync across warehouses.',
    solution: 'Built a headless web store with sub-second page transitions, integrated Razorpay/UPI gateway, and automated dispatch tracking.',
    features: [
      'Sub-second page speeds with Core Web Vitals optimization',
      'Seamless multi-gateway payment checkout (UPI, Cards, Netbanking)',
      'Automated GST compliant invoicing and order dispatch webhooks',
      'Dynamic multi-warehouse inventory synchronization'
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Payment Gateway API', 'AWS'],
    outcome: 'Reduced payment drop-offs to under 2% and elevated mobile checkout completion by 45%.',
    accentColor: '#EC4899',
    badge: 'WEBSITES'
  },

  // 2. SOFTWARE (Enterprise & Workflow Solutions)
  {
    id: 'project-digisahyadri-crm',
    title: 'Digisahyadri CRM',
    category: 'Software',
    industry: 'Business Management / Sales & Customer Operations',
    summary: 'DigiCRM is a centralized customer relationship management system designed to help businesses manage leads, customers, follow-ups, and sales conversions.',
    problem: 'Businesses were losing potential leads across loose phone calls, spreadsheets, and emails without agent accountability or follow-up timelines.',
    solution: 'Engineered an intuitive SaaS CRM featuring automated multi-channel lead ingestion, visual deal pipelines, agent assignment, and scheduled follow-up alerts.',
    features: [
      'Multi-channel lead capture (Website, WhatsApp, Phone, Ad Campaigns)',
      'Drag-and-drop Kanban pipeline with customizable sales stages',
      'Automated follow-up reminders and agent performance tracking',
      'Real-time conversion metrics and executive sales reporting'
    ],
    techStack: ['React.js', 'JavaScript', 'Firebase', 'Node.js', 'Express'],
    outcome: 'Boosted customer conversion rates by 38% and provided management with 100% transparency into daily agent activities.',
    accentColor: '#F25A19',
    badge: 'SOFTWARE'
  },
  {
    id: 'project-erp',
    title: 'Enterprise ERP & Operations Workflow Suite',
    category: 'Software',
    industry: 'Corporate & Manufacturing',
    summary: 'A unified enterprise resource platform centralizing multi-department workflows, inventory tracking, role-based approval matrices, and live financial reconciliations.',
    problem: 'Client struggled with disconnected spreadsheets, delayed manager approvals, and stock discrepancy errors across multiple warehouse locations.',
    solution: 'Engineered a centralized web ERP with granular Role-Based Access Control (RBAC), automated stock re-ordering triggers, and instant PDF purchase order generation.',
    features: [
      'Multi-warehouse real-time inventory ledger with audit trails',
      'Role-based approval hierarchy & multi-level sign-offs',
      'Automated invoice generation & payment tracking',
      'Custom KPI dashboards for executive leadership'
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Redis'],
    outcome: 'Eliminated manual spreadsheet reconciliations, reduced approval turnaround, and provided full operational transparency.',
    accentColor: '#3B82F6',
    badge: 'SOFTWARE'
  },

  // 3. GMB (Google My Business / Local Business Profiles & Maps Ranking)
  {
    id: 'project-gmb-naim-zaika',
    title: 'Naim Zaika Caterers — GMB & Local Orders',
    category: 'GMB',
    industry: 'Catering, Events & Hospitality',
    liveUrl: 'https://share.google/S09vgSUOKtYlY6dTX',
    summary: 'Complete Google My Business profile verification, local SEO ranking, catering menu showcase, and review optimization driving direct catering enquiries and event booking calls.',
    problem: 'Catering business was losing local wedding and bulk event food orders to competitors on Google Maps and lacked an authoritative verified local listing.',
    solution: 'Optimized GMB profile with verified catering service categories, high-resolution event banquet photos, service area coverage, and direct WhatsApp / call booking buttons.',
    features: [
      'Top Google Maps Local Pack ranking for local event catering queries',
      'Direct Click-to-Call catering booking & wedding inquiry flow',
      'Geotagged event food setup & banquet presentation galleries',
      '5-Star customer review management and local citation indexing'
    ],
    techStack: ['Google Business Profile', 'Google Maps API', 'Local SEO', 'Reputation Management'],
    outcome: 'Ranked in Top 3 on Google Maps, driving consistent high-ticket wedding & corporate catering orders.',
    accentColor: '#10B981',
    badge: 'GMB'
  },

  // 4. AUTOMATION & MOBILE APPS
  {
    id: 'project-whatsapp',
    title: 'Conversational WhatsApp Commerce & Lead System',
    category: 'AI / Automation',
    industry: 'Retail & E-Commerce',
    summary: 'An autonomous WhatsApp Cloud API integration that delivers automated catalog browsing, order confirmations, abandoned cart recovery, and CRM lead sync.',
    problem: 'Retail store was losing over 60% of website drop-offs without any direct follow-up channel, and support staff was overwhelmed with repetitive order status queries.',
    solution: 'Integrated the official WhatsApp Business API with webhook automation to instantly trigger interactive product menus, cart reminders, and live tracking alerts.',
    features: [
      'Interactive button menus & multi-product catalogs',
      'Automated abandoned checkout recovery pings',
      'Real-time order dispatch & delivery tracking',
      'Live chat handover to support agents'
    ],
    techStack: ['WhatsApp Cloud API', 'Node.js', 'Express', 'MongoDB', 'Webhooks'],
    outcome: 'Automated 70% of routine customer order status inquiries and increased customer re-engagement via direct mobile notifications.',
    accentColor: '#10B981',
    badge: 'AI / AUTOMATION'
  },
  {
    id: 'project-mobile',
    title: 'Cross-Platform Field Operations & Dispatch Mobile App',
    category: 'Mobile Apps',
    industry: 'Logistics & Services',
    summary: 'A cross-platform mobile application for field engineers and logistics staff featuring offline sync, GPS job dispatching, and digital customer signatures.',
    problem: 'Field technicians lacked offline connectivity in remote areas, leading to missing job completion signoffs and delayed customer billing.',
    solution: 'Built a high-performance cross-platform application using React Native with local SQLite cache for offline job tracking and instant sync upon reconnection.',
    features: [
      'Full offline-first data caching & auto-sync',
      'Real-time GPS dispatch & map navigation',
      'Digital stylus signatures & photo attachments',
      'Instant job completion push notifications'
    ],
    techStack: ['React Native', 'Android / iOS', 'Node.js', 'MongoDB', 'Firebase'],
    outcome: 'Eliminated lost field reports, ensured immediate post-job invoicing, and improved field team coordination.',
    accentColor: '#F59E0B',
    badge: 'MOBILE APPS'
  }
];

export default function FeaturedProjects({ onSelectProject, projects = null }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const projectList = projects && projects.length > 0 ? projects : PROJECTS_DATA;
  const filters = ['All', 'Websites', 'Software', 'GMB', 'AI / Automation', 'Mobile Apps'];

  const filteredProjects = activeFilter === 'All'
    ? projectList
    : projectList.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Engineered Systems Delivered as <span className="text-gradient-orange">Sales Proof</span>
          </h2>
          <p className="section-subtitle">
            Explore our real-world implementations across custom software, mobile apps, automation pipelines, and high-performance websites.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '24px'
          }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="btn btn-sm"
              style={{
                backgroundColor: activeFilter === filter ? 'var(--brand-primary)' : 'var(--bg-surface-elevated)',
                color: activeFilter === filter ? '#FFFFFF' : 'var(--text-secondary)',
                borderColor: activeFilter === filter ? 'var(--brand-primary)' : 'var(--border-medium)',
                fontWeight: 600,
                fontSize: '0.8rem',
                padding: '6px 14px'
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid - Compact */}
        <div className="grid grid-3" style={{ gap: '16px' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="card card-interactive"
              style={{
                padding: 0,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => onSelectProject(project)}
            >
              {/* Project Card Header Visual Mockup - Sleeker */}
              <div
                style={{
                  height: '130px',
                  background: 'linear-gradient(135deg, var(--bg-surface-elevated) 0%, var(--bg-surface) 100%)',
                  borderBottom: '1px solid var(--border-subtle)',
                  padding: '16px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-brand" style={{ fontSize: '10px', padding: '2px 7px' }}>
                    {project.badge}
                  </span>
                  <span style={{ fontSize: '10px', color: '#64748B', fontWeight: 600 }}>
                    {project.industry}
                  </span>
                </div>

                {/* Architecture Label */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${project.accentColor}20`, border: `1px solid ${project.accentColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: project.accentColor }}>
                    {project.category === 'GMB' ? <MapPin size={16} /> :
                     project.category === 'Websites' ? <Globe size={16} /> :
                     project.category === 'Software' ? <Layers size={16} /> :
                     project.category === 'Mobile Apps' ? <Smartphone size={16} /> :
                     project.category === 'AI / Automation' ? <Bot size={16} /> :
                     <Code size={16} />}
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>{project.title}</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
                      {project.category === 'GMB' ? 'Google Maps & Local SEO' : `${project.category} Implementation`}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body - Tight Spacing */}
              <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                    {project.summary}
                  </p>

                  {/* Tech Stack Chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
                    {(project.techStack || []).map((tech, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '10px',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Footer */}
                <div 
                  style={{ 
                    borderTop: '1px solid var(--border-subtle)', 
                    paddingTop: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    gap: '8px'
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: 'var(--brand-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    View Case Study <ArrowRight size={13} />
                  </button>

                  <a
                    href={project.liveUrl || (project.category === 'GMB' ? `https://www.google.com/maps/search/${encodeURIComponent(project.title)}` : '#projects')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!project.liveUrl && project.category !== 'GMB') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="btn btn-sm"
                    style={{
                      fontSize: '0.74rem',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      textDecoration: 'none'
                    }}
                  >
                    <span>{project.category === 'GMB' ? 'Live Proof' : 'Live Demo'}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
