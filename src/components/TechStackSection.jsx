import React, { useState } from 'react';
import { Code, Server, Database, Smartphone, Cloud, CheckCheck, Sparkles, ShieldCheck } from 'lucide-react';

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: <Code size={20} />,
      techs: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 & Vanilla CSS', 'Tailwind CSS', 'Vite']
    },
    {
      id: 'backend',
      name: 'Backend & APIs',
      icon: <Server size={20} />,
      techs: ['Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'Role-Based Authentication (RBAC)', 'Microservices']
    },
    {
      id: 'database',
      name: 'Databases & Storage',
      icon: <Database size={20} />,
      techs: ['PostgreSQL', 'MongoDB', 'Redis Caching', 'Cloud Object Storage', 'Schema Migration Tools']
    },
    {
      id: 'mobile',
      name: 'Mobile Development',
      icon: <Smartphone size={20} />,
      techs: ['React Native', 'Android (Kotlin)', 'iOS (Swift)', 'Cross-Platform Apps', 'Offline SQLite Sync']
    },
    {
      id: 'cloud',
      name: 'Cloud & DevOps',
      icon: <Cloud size={20} />,
      techs: ['Docker', 'AWS Infrastructure', 'Vercel / Netlify', 'CI/CD Pipelines', 'Nginx Web Server', 'SSL & DNS']
    },
    {
      id: 'testing',
      name: 'Testing & QA',
      icon: <CheckCheck size={20} />,
      techs: ['Functional Testing', 'Regression Suites', 'REST API Validation', 'Responsive Browser Audits', 'Performance Tests']
    },
    {
      id: 'ai-integrations',
      name: 'AI & Integrations',
      icon: <Sparkles size={20} />,
      techs: ['WhatsApp Cloud API', 'Payment Gateways', 'AI Assistant Models', 'Workflow Automation', 'Document Processing OCR']
    },
    {
      id: 'security',
      name: 'Security & Compliance',
      icon: <ShieldCheck size={20} />,
      techs: ['JWT & OAuth 2.0', 'Data Encryption (AES)', 'HTTPS / TLS Enforcement', 'Role-Based Access Control', 'Security Audit Logs']
    }
  ];

  return (
    <section id="tech" className="section" style={{ backgroundColor: 'var(--bg-surface-elevated)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <span>10 • Technology Stack</span>
          </div>
          <h2 className="section-title">
            Engineered With Modern, <span className="text-gradient-orange">Scalable Technologies</span>
          </h2>
          <p className="section-subtitle">
            Our architectural choices prioritize speed, bulletproof security, clean maintainability, and seamless scalability.
          </p>
        </div>

        {/* Tech Stack Grouped Cards - Compact & Clean */}
        <div className="tech-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="card card-interactive"
              style={{
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: 'rgba(242, 90, 25, 0.1)',
                      border: '1px solid rgba(242, 90, 25, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#F25A19'
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
                    {cat.name}
                  </h3>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {cat.techs.map((tech, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '11px',
                        padding: '3px 8px',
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

              <div style={{ marginTop: '12px', borderTop: '1px solid var(--border-subtle)', paddingTop: '8px', fontSize: '10px', color: 'var(--text-muted)' }}>
                Enterprise Grade Standards
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
