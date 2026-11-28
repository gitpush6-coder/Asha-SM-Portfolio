import React from 'react';
import {
  Globe,
  Layers,
  Smartphone,
  Bot,
  MessageSquareCode,
  CreditCard,
  Palette,
  CheckCheck,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

const ICON_MAP = {
  'website-development': Globe,
  'custom-software': Layers,
  'mobile-applications': Smartphone,
  'ai-automation': Bot,
  'whatsapp-api': MessageSquareCode,
  'payment-integration': CreditCard,
  'ui-ux-design': Palette,
  'qa-testing': CheckCheck,
  'Globe': Globe,
  'Layers': Layers,
  'Smartphone': Smartphone,
  'Bot': Bot,
  'MessageSquareCode': MessageSquareCode,
  'CreditCard': CreditCard,
  'Palette': Palette,
  'CheckCheck': CheckCheck,
};

export function renderServiceIcon(icon, serviceId, size = 28, color = "#F25A19") {
  if (React.isValidElement(icon)) {
    return icon;
  }
  let IconComponent = null;
  if (typeof icon === 'string' && ICON_MAP[icon]) {
    IconComponent = ICON_MAP[icon];
  } else if (serviceId && ICON_MAP[serviceId]) {
    IconComponent = ICON_MAP[serviceId];
  }
  if (!IconComponent) {
    IconComponent = Globe;
  }
  return <IconComponent size={size} color={color} />;
}

export const SERVICES_DATA = [
  {
    id: 'website-development',
    title: 'Website Development',
    ctaText: 'Build My Website',
    icon: 'Globe',
    summary: 'High-performance business websites, landing pages, SEO-ready architecture, responsive UI, performance optimization, and global cloud deployment.',
    capabilities: [
      'Responsive Web Architecture',
      'SEO & Performance Optimization',
      'CMS & Headless Integrations',
      'Fast Load Times & Core Web Vitals',
      'Cross-Browser & Mobile Compatibility',
      'Secure Cloud Hosting & CI/CD'
    ],
    deliverables: 'Production-ready web platform, source code, hosting configuration, SEO metadata setup, and analytics integration.',
    workflow: ['Discovery & Requirements', 'Wireframing & UI Design', 'Frontend Engineering', 'SEO & Speed Optimization', 'Production Deployment'],
    useCases: 'Corporate business sites, high-converting product landing pages, enterprise service portals, and brand digital platforms.'
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    ctaText: 'Discuss Software',
    icon: 'Layers',
    summary: 'Tailored CRM, HRM, ERP systems, executive dashboards, workflow automation, granular user role permissions, and seamless third-party integrations.',
    capabilities: [
      'Custom CRM & Lead Tracking',
      'HRM & Employee Management',
      'ERP & Operations Pipelines',
      'Real-time Analytics Dashboards',
      'Role-Based Access Control (RBAC)',
      'Enterprise Database Architecture'
    ],
    deliverables: 'Custom web software application, full source code repository, role permissions engine, database schemas, and documentation.',
    workflow: ['Business Process Mapping', 'System Architecture & ERD', 'Sprint-Based Development', 'Security & Regression QA', 'Staff Onboarding & Rollout'],
    useCases: 'Companies needing to replace chaotic spreadsheets, automate approvals, centralize internal team data, and scale business operations.'
  },
  {
    id: 'mobile-applications',
    title: 'Mobile Applications',
    ctaText: 'Build an App',
    icon: 'Smartphone',
    summary: 'Native and cross-platform Android and iOS applications with fluid 60fps user experience, robust API integration, push notifications, and app store deployment.',
    capabilities: [
      'Android & iOS Cross-Platform Apps',
      'Offline Storage & Data Sync',
      'Push Notifications & Alerts',
      'Secure Mobile Authentication',
      'Device Sensor & GPS Integration',
      'Google Play & Apple Store Submission'
    ],
    deliverables: 'Compiled app bundles (APK/AAB, IPA), clean source code, backend API integration layer, and app store publishing support.',
    workflow: ['Mobile UX/UI Prototyping', 'Client-Side Architecture', 'API & Database Binding', 'Device Validation Testing', 'Store Approval & Release'],
    useCases: 'On-demand services, customer-facing portals, field-force tracking, e-commerce shopping apps, and client account management.'
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    ctaText: 'Explore Automation',
    icon: 'Bot',
    summary: 'Custom AI assistants, automated workflow orchestration, intelligent document processing, smart customer support chatbots, and business productivity enhancements.',
    capabilities: [
      'Bespoke AI Conversational Assistants',
      'Intelligent Document & Invoice OCR',
      'Multi-Step Workflow Automations',
      'Customer Support AI Bots',
      'Automated Data Extraction & Reports',
      'Private AI Knowledge Base Integration'
    ],
    deliverables: 'Automated workflow pipelines, AI chatbot interface, webhook connectors, API keys management, and operation manuals.',
    workflow: ['Workflow Bottleneck Analysis', 'AI Model & Prompt Strategy', 'Middleware Integration', 'Validation & Accuracy Tuning', 'Continuous Monitoring'],
    useCases: 'Automating manual document sorting, 24/7 instant client support responses, automated sales lead assignment, and repetitive workflow reduction.'
  },
  {
    id: 'whatsapp-api',
    title: 'WhatsApp & API Integration',
    ctaText: 'Automate My Business',
    icon: 'MessageSquareCode',
    summary: 'Official WhatsApp Business API integration, automated customer notifications, conversational lead capture workflows, and bespoke middleware messaging solutions.',
    capabilities: [
      'Official WhatsApp Cloud API Setup',
      'Automated Order & Booking Alerts',
      'Interactive Chatbots & Menus',
      'Broadcast & Campaign Messaging',
      'CRM & Database Real-Time Webhooks',
      'Two-Way Agent Chat Integration'
    ],
    deliverables: 'Verified WhatsApp API configuration, message template setups, automated webhook handlers, and CRM sync integration.',
    workflow: ['Meta Business Verification', 'Message Template Approval', 'Webhook & Trigger Wiring', 'Load & Delivery Testing', 'Live Campaign Launch'],
    useCases: 'Instant order confirmation messages, automated payment links via chat, customer support ticketing, and appointment reminders.'
  },
  {
    id: 'payment-integration',
    title: 'Payment Integration',
    ctaText: 'Discuss Payments',
    icon: 'CreditCard',
    summary: 'Secure payment gateway integrations, frictionless checkout experiences, automated webhooks, subscription billing, and real-time transaction reconciliation.',
    capabilities: [
      'Payment Gateway Setup & Verification',
      'UPI, Credit/Debit & Netbanking Checkout',
      'Automated Webhooks & Error Handling',
      'Recurring Subscriptions & Invoicing',
      'Instant Refund & Dispute Protocols',
      'PCI-DSS Compliant Architectures'
    ],
    deliverables: 'Tested checkout module, secure webhook listener, dashboard transaction logs, and sandbox testing documentation.',
    workflow: ['Merchant Gateway Account Setup', 'Security & Flow Architecture', 'API Key & Webhook Implementation', 'Sandbox Edge-Case QA', 'Live Production Rollout'],
    useCases: 'E-commerce checkout flows, SaaS subscription charges, invoice payment links, and customer account wallet balances.'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    ctaText: 'Improve My Product',
    icon: 'Palette',
    summary: 'User-centered wireframing, high-fidelity responsive interfaces, scalable design systems, UX audits, and usability enhancements that drive conversions.',
    capabilities: [
      'Interactive Clickable Prototypes',
      'Modern Scalable Design Systems',
      'Information Architecture & Flowcharts',
      'Mobile-First Responsive Layouts',
      'Accessibility (WCAG) Contrast Audits',
      'Developer-Ready Handoff Files'
    ],
    deliverables: 'Figma component libraries, design token specs, high-fidelity prototypes, user journey diagrams, and UI asset packages.',
    workflow: ['User Research & Competitor Audit', 'Low-Fidelity Wireframing', 'Visual Design & Tokens', 'Interactive Prototype Testing', 'Developer Handoff Support'],
    useCases: 'Redesigning outdated software, designing brand-new web/mobile applications, and improving conversion rates on existing web funnels.'
  },
  {
    id: 'qa-testing',
    title: 'QA & Testing',
    ctaText: 'Request QA Support',
    icon: 'CheckCheck',
    summary: 'Comprehensive software quality validation, functional testing, regression suites, API performance tests, cross-device responsive checks, and pre-release audits.',
    capabilities: [
      'Functional & Regression Testing',
      'Cross-Device & Mobile Browser Checks',
      'REST API Security & Payload Validation',
      'Performance, Speed & Load Testing',
      'Edge Case & Error Handling Verification',
      'Detailed QA Sign-off Reports'
    ],
    deliverables: 'Comprehensive test plans, bug tracking spreadsheets, API response test scripts, and pre-deployment release certifications.',
    workflow: ['Test Plan Specification', 'Manual Exploratory Testing', 'Automated Script Runs', 'Bug Logging & Developer Retest', 'Final Production Sign-Off'],
    useCases: 'Pre-launch validation of new web apps, regression testing before major software updates, and independent third-party code reviews.'
  }
];

export default function ServicesSection({ onSelectService, onOpenContact, services = null }) {
  const serviceList = services && services.length > 0 ? services : SERVICES_DATA;

  return (
    <section id="services" className="section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>What We Do • Core Capabilities</span>
          </div>
          <h2 className="section-title">
            Enterprise Digital Engineering & <span className="text-gradient-orange">Software Solutions</span>
          </h2>
          <p className="section-subtitle">
            Explore our 8 specialized engineering services built to help business leaders innovate,
            automate internal operations, and accelerate digital growth.
          </p>
        </div>

        {/* 8 Services Grid - Compact & Refined */}
        <div className="grid grid-4" style={{ gap: '16px' }}>
          {serviceList.map((service) => (
            <div
              key={service.id}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '18px',
                cursor: 'pointer'
              }}
              onClick={() => onSelectService(service)}
            >
              <div>
                {/* Icon & Title */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'rgba(242, 90, 25, 0.1)',
                      border: '1px solid rgba(242, 90, 25, 0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {renderServiceIcon(service.icon, service.id, 24, '#F25A19')}
                  </div>
                  <span className="badge badge-subtle" style={{ fontSize: '10px', padding: '3px 8px' }}>
                    Dedicated Detail
                  </span>
                </div>

                <h3 style={{ fontSize: '1.08rem', marginBottom: '8px', color: 'var(--text-primary)' }}>
                  {service.title}
                </h3>

                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                  {service.summary}
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--brand-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {service.ctaText} <ArrowRight size={13} />
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service);
                  }}
                  className="btn btn-sm btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '0.74rem' }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

