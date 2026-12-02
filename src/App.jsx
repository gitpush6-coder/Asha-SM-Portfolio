import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';

import AboutSection from './components/AboutSection';
import FeaturedProjects from './components/FeaturedProjects';
import ProcessSection from './components/ProcessSection';
import IndustriesSection from './components/IndustriesSection';
import TechStackSection from './components/TechStackSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

import ServicesSection from './components/ServicesSection';
import ServiceDetailModal from './components/ServiceDetailModal';
import CaseStudyModal from './components/CaseStudyModal';
import AdminModal from './components/admin/AdminModal';
import { adminStore } from './utils/adminStore';
import {
  subscribeToSettings,
  getPublicProjects,
  getPublicServices,
  getPublicReviews,
  getPublicFaqs
} from './firebaseStore';

export default function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');
  const [activeServiceModal, setActiveServiceModal] = useState(null);
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [, setStoreVersion] = useState(0);
  const [firestoreSettings, setFirestoreSettings] = useState(null);
  const [projects, setProjects] = useState(null);
  const [services, setServices] = useState(null);
  const [testimonials, setTestimonials] = useState(null);
  const [faqs, setFaqs] = useState(null);

  // Fetch public Firestore collections independently (retain static fallbacks if empty/error)
  // and subscribe to live public company settings updates
  useEffect(() => {
    let isMounted = true;
    const handleUpdate = () => setStoreVersion((v) => v + 1);
    window.addEventListener('aasha_store_update', handleUpdate);
    const unsubSettings = subscribeToSettings(
      (s) => {
        if (isMounted) setFirestoreSettings(s);
      },
      (err) => {
        console.warn(
          'Public company settings subscription error; retaining canonical fallback:',
          err?.code || err?.message || 'Unknown error'
        );
      }
    );

    const loadPublicCollection = (fetcher, setter, label) => {
      fetcher()
        .then((data) => {
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setter(data);
          }
        })
        .catch((err) => {
          console.warn(
            `Public ${label} fetch failed; retaining static fallback:`,
            err?.code || err?.message || 'Unknown error'
          );
        });
    };

    loadPublicCollection(getPublicProjects, setProjects, 'projects');
    loadPublicCollection(getPublicServices, setServices, 'services');
    loadPublicCollection(getPublicReviews, setTestimonials, 'reviews');
    loadPublicCollection(getPublicFaqs, setFaqs, 'FAQs');

    return () => {
      isMounted = false;
      window.removeEventListener('aasha_store_update', handleUpdate);
      try { unsubSettings(); } catch (_) {}
    };
  }, []);

  const settings = firestoreSettings || adminStore.getSettings();

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('aasha_theme');
      if (!saved || saved === 'light') {
        localStorage.setItem('aasha_theme', 'dark');
        return 'dark';
      }
      return saved;
    } catch {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('aasha_theme', nextTheme);
      document.documentElement.setAttribute('data-theme', nextTheme);
    } catch {
      // Ignored
    }
  };

  // Ensure theme is always set correctly
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Synchronize document title and meta description with Firestore company settings
  useEffect(() => {
    const nextTitle =
      settings?.seoTitle ||
      'AASHA-SM TECHNOLOGIES — Enterprise Software, Web & Mobile Engineering';
    if (document.title !== nextTitle) {
      document.title = nextTitle;
    }

    const nextDesc =
      settings?.seoDescription ||
      'Partner with AASHA-SM TECHNOLOGIES for bespoke custom software, high-performance web applications, cross-platform mobile apps, and business automations.';
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', nextDesc);
  }, [settings?.seoTitle, settings?.seoDescription]);

  const handleOpenContact = (serviceId = '') => {
    setSelectedServiceForContact(serviceId);
    setContactModalOpen(true);
  };

  const handleSelectProject = (project) => {
    setActiveProjectModal(project);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* 01 — HEADER (Sticky Glassmorphic Nav with Theme Toggle) */}
      <Navbar
        onOpenContact={() => handleOpenContact('')}
        theme={theme}
        onToggleTheme={toggleTheme}
        settings={settings}
      />

      {/* 02 — HERO SECTION */}
      <Hero onOpenContact={() => handleOpenContact('')} />

      {/* 03 — TRUST STRIP */}
      <TrustStrip />

      {/* 04 — SERVICES (8 Enterprise Capabilities) */}
      <ServicesSection
        services={services}
        onSelectService={(service) => setActiveServiceModal(service)}
        onOpenContact={handleOpenContact}
      />

      {/* 05 — WHO WE ARE & 06 — WHY CHOOSE US */}
      <AboutSection onOpenContact={() => handleOpenContact('')} />

      {/* 07 — FEATURED PROJECTS & CASE STUDIES */}
      <FeaturedProjects 
        projects={projects}
        onSelectProject={handleSelectProject} 
      />


      {/* 09 — INDUSTRIES / SOLUTIONS */}
      <IndustriesSection onOpenContact={() => handleOpenContact('')} />

      {/* 10 — TECH STACK (Categorized) */}
      <TechStackSection />

      {/* 11 — TESTIMONIALS & TRUST */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 12 — FAQ (Pre-Sale & Delivery) */}
      <FaqSection 
        faqs={faqs}
        onOpenContact={() => handleOpenContact('')} 
      />

      {/* 13 — FINAL CTA */}
      <FinalCta onOpenContact={() => handleOpenContact('')} settings={settings} />

      {/* 14 — ENTERPRISE FOOTER (with Secret 5-Click Admin Trigger) */}
      <Footer
        onOpenContact={handleOpenContact}
        onOpenAdmin={() => setAdminModalOpen(true)}
        theme={theme}
        settings={settings}
      />

      {/* ================================================================= */}
      {/* INTERACTIVE MODALS & DETAIL FLOWS */}
      {/* ================================================================= */}
      
      {/* Lead Qualification Contact Form Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        preselectedService={selectedServiceForContact}
        settings={settings}
      />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={activeServiceModal}
        isOpen={!!activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onStartProject={(serviceId) => {
          setActiveServiceModal(null);
          handleOpenContact(serviceId);
        }}
      />

      {/* Full Case Study Modal (Blueprint Anatomy from PDF Section 5) */}
      <CaseStudyModal
        project={activeProjectModal}
        isOpen={!!activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        onStartProject={() => {
          setActiveProjectModal(null);
          handleOpenContact('');
        }}
      />

      {/* Protected Enterprise Admin Console (Secret 5-Click Trigger) */}
      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

    </div>
  );
}
