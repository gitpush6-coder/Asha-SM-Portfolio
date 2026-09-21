import React, { useState } from 'react';
import { ExternalLink, ArrowRight, Code, Layers, Smartphone, Bot, Layout, CheckCircle } from 'lucide-react';

export const PROJECTS_DATA = [
  {
    id: 'project-erp',
    title: 'Enterprise ERP & Operations Workflow Suite',
    category: 'Software',
    industry: 'Corporate & Manufacturing',
    summary: 'A unified enterprise resource platform centralizing multi-department workflows, inventory tracking, role-based approval matrices, and live financial reconciliations.',
    problem: 'The client struggled with disparate spreadsheets, delayed department approvals, and stock discrepancy errors across multiple warehouse locations.',
    solution: 'Engineered a centralized web ERP with granular Role-Based Access Control (RBAC), automated stock re-ordering triggers, and instant PDF purchase order generation.',
    features: [
      'Multi-warehouse real-time inventory ledger',
      'Role-based approval hierarchy & audit logs',
      'Automated invoice generation & payment tracking',
      'Custom KPI dashboards for executive leadership'
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Redis'],
    outcome: 'Eliminated manual spreadsheet reconciliations, reduced approval turnaround, and provided full operational transparency.',
    accentColor: '#F25A19',
    badge: 'Enterprise Software'
  },
  {
    id: 'project-health',
    title: 'Integrated Healthcare Diagnostics & Patient Portal',
    category: 'Web Apps',
    industry: 'Healthcare & Diagnostics',
    summary: 'A modern, secure patient portal allowing online diagnostic test bookings, digital health record storage, and automated doctor consultation scheduling.',
    problem: 'Patients experienced long waiting queues for diagnostic test bookings and had no secure way to access historical test reports online.',
    solution: 'Designed and deployed a responsive, HIPAA-aligned patient platform with automated SMS/WhatsApp report delivery notifications and secure PDF vault.',
    features: [
      'One-click diagnostic test catalog & checkout',
      'Encrypted digital health records vault',
      'Automated test result ready notifications',
      'Doctor appointment calendar scheduler'
    ],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'WhatsApp API'],
    outcome: 'Streamlined patient appointment booking, cut desk inquiries significantly, and enabled 24/7 report accessibility.',
    accentColor: '#38BDF8',
    badge: 'Web Application'
  },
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
    badge: 'Automation & Messaging'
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
    badge: 'Mobile App'
  },
  {
    id: 'project-ecommerce',
    title: 'Omnichannel E-Commerce & Payment Gateway Platform',
    category: 'Websites',
    industry: 'Retail & Consumer Goods',
    summary: 'A responsive digital store built with custom checkout flows, payment gateway integrations, real-time inventory management, and automated invoice delivery.',
    problem: 'Slow page load speeds and high checkout friction on a legacy platform caused high cart abandonment and frequent payment failures.',
    solution: 'Re-engineered the store with a modern headless frontend, sub-second page transitions, and dual payment gateway failover with automated retry webhooks.',
    features: [
      'Sub-second page speeds with Core Web Vitals optimization',
      'Seamless multi-gateway payment checkout (UPI, Cards, Netbanking)',
      'Automated tax calculation & GST compliant invoicing',
      'Dynamic inventory synchronization across channels'
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Payment Gateway API', 'AWS'],
    outcome: 'Accelerated page speed significantly, reduced payment failure rates, and elevated mobile checkout completion.',
    accentColor: '#EC4899',
    badge: 'Custom E-Commerce'
  },
  {
    id: 'project-fintech-ui',
    title: 'Financial Analytics & Investment Dashboard Design System',
    category: 'UI / UX',
    industry: 'FinTech & Corporate Services',
    summary: 'A complete enterprise design system, information architecture, and UI/UX redesign for a wealth management and portfolio analytics platform.',
    problem: 'Legacy dashboard had cluttered, dense tables with poor mobile usability, causing customer confusion during investment reviews.',
    solution: 'Executed a complete UX audit, designed a high-contrast dark financial design system, and created interactive data visualization components.',
    features: [
      'Accessible WCAG-compliant high-contrast theme',
      'Modular dashboard widgets & customizable layouts',
      'Responsive data tables with column prioritization',
      'Interactive return-on-investment simulation charts'
    ],
    techStack: ['Figma', 'Design Systems', 'Responsive UI', 'HTML5/CSS3'],
    outcome: 'Transformed complex financial datasets into clear intuitive charts, lowering customer support onboarding queries.',
    accentColor: '#8B5CF6',
    badge: 'UI / UX Design'
  }
];

export default function FeaturedProjects({ onSelectProject, projects = null }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const projectList = projects && projects.length > 0 ? projects : PROJECTS_DATA;
  const filters = ['All', 'Software', 'Web Apps', 'Mobile Apps', 'AI / Automation', 'Websites', 'UI / UX'];

  const filteredProjects = activeFilter === 'All'
    ? projectList
    : projectList.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>07 • Featured Projects & Proof</span>
          </div>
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
                    <Code size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>{project.title}</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{project.category} Implementation</div>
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
                    {project.techStack.map((tech, i) => (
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

                {/* Case Study Trigger */}
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    View Case Study <ArrowRight size={13} />
                  </span>
                  <span style={{ fontSize: '10px', color: '#64748B' }}>Verified Delivery</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
