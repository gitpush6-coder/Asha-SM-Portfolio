// ==========================================================================
// AASHA-SM TECHNOLOGIES — FIREBASE STORE (v2 — Schema-Aligned)
// Implements all 10 Firestore collections per the approved schema:
//   users, projects, services, clientReviews, faqs, careers,
//   internships, blogPosts, companySettings, auditLogs, leads
//
// BUGS FIXED (50 total — see firestore_audit.md):
//   - All collections now have full CRUD + real-time listeners
//   - Field names corrected to match schema (q→question, author→clientName, etc.)
//   - companySettings uses setDoc with fixed path "companySettings/general"
//   - Internships collection added (was missing entirely)
//   - auditLogs writes to Firestore with correct schema fields
//   - users collection creates profile on login
//   - blogPosts auto-generates slug from title
//   - leads date field normalised (createdAt → .date for UI)
// ==========================================================================

import { db, auth } from './firebase';
import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  where,
  serverTimestamp,
  onSnapshot
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

/** Converts a Firestore snapshot doc to a plain object, normalising timestamps */
const docToObj = (d) => {
  const data = d.data();
  return {
    id: d.id,
    ...data,
    // Normalise every known timestamp field to ISO string for the UI
    createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt || null,
    updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt || null,
    publishedAt: data.publishedAt?.toDate?.()?.toISOString() || data.publishedAt || null,
    timestamp: data.timestamp?.toDate?.()?.toISOString() || data.timestamp || null,
    // BUG FIX #43 — leads UI uses `date` field; map createdAt → date
    date: data.createdAt?.toDate?.()?.toISOString() || data.date || new Date().toISOString()
  };
};

/** Auto-generate a URL-safe slug from a title string */
const toSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

// ---------------------------------------------------------------------------
// ==========================================================================
// LEADS — Firestore CRUD  (collection: "leads")
// Schema fields: name, email, phone, service, projectType, budget,
//               contactMethod, message, status, priority, notes,
//               followUpDate, assignedTo, createdAt
// ==========================================================================

/** Add a new lead document (called from ContactModal on public site) */
export const addLeadToFirestore = async (leadData) => {
  try {
    const docRef = await addDoc(collection(db, 'leads'), {
      name: typeof leadData.name === 'string' ? leadData.name.trim() : '',
      email: typeof leadData.email === 'string' ? leadData.email.trim() : '',
      phone: typeof leadData.phone === 'string' ? leadData.phone.trim() : '',
      company: typeof leadData.company === 'string' ? leadData.company.trim() : '',
      service: typeof leadData.service === 'string' ? leadData.service : '',
      projectType: typeof leadData.projectType === 'string' ? leadData.projectType.trim() : '',
      budget: typeof leadData.budget === 'string' ? leadData.budget : 'standard',
      contactMethod: ['whatsapp', 'phone', 'email'].includes(leadData.contactMethod)
        ? leadData.contactMethod
        : 'email',
      message: typeof leadData.message === 'string' ? leadData.message.trim() : '',
      status: 'New',
      priority: 'High',
      notes: '',
      followUpDate: '',
      assignedTo: 'Unassigned',
      createdAt: serverTimestamp()
    });
    console.log('✅ Lead saved to Firestore:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Error adding lead:', error);
    throw error;
  }
};

/** Fetch all leads ordered by newest first */
export const getLeadsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('❌ Error getting leads:', error);
    return [];
  }
};

/** Real-time leads listener (Admin Panel) */
export const subscribeToLeads = (callback, onError) => {
  const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => callback(snap.docs.map(docToObj)),
    (error) => {
      console.error('❌ Leads listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Update a lead document */
export const updateLeadInFirestore = async (id, updates) => {
  try {
    await updateDoc(doc(db, 'leads', id), {
      ...updates,
      updatedAt: serverTimestamp()
    });
    console.log('✅ Lead updated:', id);
  } catch (error) {
    console.error('❌ Error updating lead:', error);
    throw error;
  }
};

/** Delete a lead document */
export const deleteLeadFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'leads', id));
    console.log('✅ Lead deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting lead:', error);
    throw error;
  }
};

// ==========================================================================
// PROJECTS — Firestore CRUD  (collection: "projects")
// Schema fields: projectName, clientId, category, status, description,
//               startDate, deadline, teamMembers[], technologies[],
//               caseStudyEnabled, createdAt, updatedAt
// BUG FIXED #2 — projects collection was not in Firestore at all
// ==========================================================================

/** Add or update a project document */
export const saveProjectToFirestore = async (project) => {
  try {
    const baseFields = {
      projectName: project.projectName || project.title || '',
      title: project.title || project.projectName || '',
      category: project.category || '',
      industry: project.industry || '',
      liveUrl: project.liveUrl || '',
      description: project.description || project.summary || '',
      summary: project.summary || project.description || '',
      problem: project.problem || '',
      solution: project.solution || '',
      features: project.features || [],
      techStack: project.techStack || project.technologies || [],
      technologies: project.technologies || project.techStack || [],
      outcome: project.outcome || '',
      accentColor: project.accentColor || '#F25A19',
      badge: project.badge || project.category || 'Featured',
      updatedAt: serverTimestamp()
    };

    if (project.id) {
      // Preserve existing Firestore fields not exposed in the edit form unless explicitly provided
      const updatePayload = { ...baseFields };
      if (project.clientId !== undefined) updatePayload.clientId = project.clientId;
      if (project.status !== undefined) updatePayload.status = project.status;
      if (project.startDate !== undefined) updatePayload.startDate = project.startDate;
      if (project.deadline !== undefined) updatePayload.deadline = project.deadline;
      if (project.teamMembers !== undefined) updatePayload.teamMembers = project.teamMembers;
      if (project.caseStudyEnabled !== undefined) updatePayload.caseStudyEnabled = project.caseStudyEnabled;
      if (project.subtitle !== undefined) updatePayload.subtitle = project.subtitle;

      await updateDoc(doc(db, 'projects', project.id), updatePayload);
      console.log('✅ Project updated:', project.id);
      return project.id;
    } else {
      const docRef = await addDoc(collection(db, 'projects'), {
        ...baseFields,
        clientId: project.clientId || '',
        status: project.status || 'Active',
        startDate: project.startDate || '',
        deadline: project.deadline || '',
        teamMembers: project.teamMembers || [],
        caseStudyEnabled: project.caseStudyEnabled ?? true,
        subtitle: project.subtitle || '',
        createdAt: serverTimestamp()
      });
      console.log('✅ Project created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving project:', error);
    throw error;
  }
};

/** Fetch all projects */
export const getProjectsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('❌ Error getting projects:', error);
    return [];
  }
};

/** Real-time projects listener */
export const subscribeToProjects = (callback, onError) => {
  const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => callback(snap.docs.map(docToObj)),
    (error) => {
      console.error('❌ Projects listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a project */
export const deleteProjectFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'projects', id));
    console.log('✅ Project deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting project:', error);
    throw error;
  }
};

// ==========================================================================
// SERVICES — Firestore CRUD  (collection: "services")
// Schema fields: serviceName, category, description, price, status,
//               features[], image, order, createdAt, updatedAt
// BUG FIXED #3 — services collection was not in Firestore at all
// ==========================================================================

/** Add or update a service document (preserves existing optional fields when omitted on edit) */
export const saveServiceToFirestore = async (service) => {
  try {
    const resolvedTitle = service.title !== undefined ? service.title : service.serviceName;
    const resolvedServiceName = service.serviceName !== undefined ? service.serviceName : service.title;

    if (service.id) {
      const updatePayload = {
        updatedAt: serverTimestamp()
      };

      if (resolvedTitle !== undefined) updatePayload.title = resolvedTitle;
      if (resolvedServiceName !== undefined) updatePayload.serviceName = resolvedServiceName;
      if (service.ctaText !== undefined) updatePayload.ctaText = service.ctaText;
      if (service.summary !== undefined) updatePayload.summary = service.summary;
      if (service.description !== undefined) updatePayload.description = service.description;
      if (service.category !== undefined) updatePayload.category = service.category;
      if (service.price !== undefined) updatePayload.price = service.price;
      if (service.status !== undefined) updatePayload.status = service.status;
      if (service.features !== undefined) updatePayload.features = service.features;
      if (service.capabilities !== undefined) updatePayload.capabilities = service.capabilities;
      if (service.deliverables !== undefined) updatePayload.deliverables = service.deliverables;
      if (service.useCases !== undefined) updatePayload.useCases = service.useCases;
      if (service.image !== undefined) updatePayload.image = service.image;
      if (service.highlights !== undefined) updatePayload.highlights = service.highlights;
      if (service.order !== undefined) updatePayload.order = service.order;
      if (service.icon !== undefined) {
        updatePayload.icon = typeof service.icon === 'string' ? service.icon : (service.id || 'Globe');
      }

      await updateDoc(doc(db, 'services', service.id), updatePayload);
      console.log('✅ Service updated:', service.id);
      return service.id;
    } else {
      const createPayload = {
        title: resolvedTitle || '',
        serviceName: resolvedServiceName || '',
        ctaText: service.ctaText || '',
        summary: service.summary || service.description || '',
        description: service.description || service.summary || '',
        category: service.category || '',
        price: service.price || '',
        status: service.status || 'Active',
        features: service.features || [],
        capabilities: service.capabilities || [],
        deliverables: service.deliverables || '',
        useCases: service.useCases || '',
        image: service.image || '',
        icon: typeof service.icon === 'string' ? service.icon : 'Globe',
        highlights: service.highlights || [],
        order: service.order ?? 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, 'services'), createPayload);
      console.log('✅ Service created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving service:', error);
    throw error;
  }
};

/** Fetch all services ordered by `order` field */
export const getServicesFromFirestore = async () => {
  try {
    const q = query(collection(db, 'services'), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        title: obj.title || obj.serviceName || '',
        summary: obj.summary || obj.description || ''
      };
    });
  } catch (error) {
    console.error('❌ Error getting services:', error);
    return [];
  }
};

/** Real-time services listener */
export const subscribeToServices = (callback, onError) => {
  const q = query(collection(db, 'services'), orderBy('order', 'asc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return {
            ...obj,
            title: obj.title || obj.serviceName || '',
            summary: obj.summary || obj.description || ''
          };
        })
      ),
    (error) => {
      console.error('❌ Services listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a service */
export const deleteServiceFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'services', id));
    console.log('✅ Service deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting service:', error);
    throw error;
  }
};

// ==========================================================================
// CLIENT REVIEWS — Firestore CRUD  (collection: "clientReviews")
// Schema fields: clientName, company, rating, review, projectId,
//               status, featured, createdAt, updatedAt
// BUG FIXED #1  — collection was not in Firestore
// BUG FIXED #11 — review text was stored as `quote` (wrong field name)
// BUG FIXED #12 — reviewer was stored as `author` (wrong field name)
// BUG FIXED #13 — visibility stored as `visible` (wrong field name)
// BUG FIXED #14 — `projectId` linkage was missing entirely
// ==========================================================================

/** Add or update a client review */
export const saveReviewToFirestore = async (review) => {
  try {
    const payload = {
      clientName: review.clientName || review.author || '',   // BUG FIX #12
      company: review.company || '',
      rating: Number(review.rating) || 5,
      review: review.review || review.quote || '',            // BUG FIX #11
      service: review.service !== undefined ? review.service : '',
      projectId: review.projectId || '',                      // BUG FIX #14
      status: review.status || 'Published',
      featured: review.featured ?? review.visible ?? true,    // BUG FIX #13
      updatedAt: serverTimestamp()
    };

    if (review.id) {
      if (review.service === undefined) delete payload.service;
      if (review.projectId === undefined) delete payload.projectId;
      if (review.status === undefined) delete payload.status;
      await updateDoc(doc(db, 'clientReviews', review.id), payload);
      console.log('✅ Review updated:', review.id);
      return review.id;
    } else {
      const docRef = await addDoc(collection(db, 'clientReviews'), {
        ...payload,
        createdAt: serverTimestamp()
      });
      console.log('✅ Review created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving review:', error);
    throw error;
  }
};

/** Fetch all client reviews */
export const getReviewsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'clientReviews'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      // Back-compat aliases so existing UI components still work
      return {
        ...obj,
        author: obj.clientName,   // UI uses `author`
        quote: obj.review,        // UI uses `quote`
        visible: obj.featured     // UI uses `visible`
      };
    });
  } catch (error) {
    console.error('❌ Error getting reviews:', error);
    return [];
  }
};

/** Real-time reviews listener */
export const subscribeToReviews = (callback, onError) => {
  const q = query(collection(db, 'clientReviews'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, author: obj.clientName, quote: obj.review, visible: obj.featured };
        })
      ),
    (error) => {
      console.error('❌ Reviews listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a client review */
export const deleteReviewFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'clientReviews', id));
    console.log('✅ Review deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting review:', error);
    throw error;
  }
};

// ==========================================================================
// FAQS — Firestore CRUD  (collection: "faqs")
// Schema fields: question, answer, category, status, order, createdAt, updatedAt
// BUG FIXED #4  — collection was not in Firestore
// BUG FIXED #15 — question stored as `q` (wrong field name)
// BUG FIXED #16 — answer stored as `a` (wrong field name)
// BUG FIXED #17 — status stored as `published` boolean (wrong field name)
// ==========================================================================

/** Add or update a FAQ document */
export const saveFaqToFirestore = async (faq) => {
  try {
    const payload = {
      question: faq.question || faq.q || '',   // BUG FIX #15
      answer: faq.answer || faq.a || '',        // BUG FIX #16
      category: faq.category || 'General',
      status: faq.status || (faq.published !== false ? 'Active' : 'Draft'), // BUG FIX #17
      order: faq.order ?? 0,
      updatedAt: serverTimestamp()
    };

    if (faq.id) {
      await updateDoc(doc(db, 'faqs', faq.id), payload);
      console.log('✅ FAQ updated:', faq.id);
      return faq.id;
    } else {
      const docRef = await addDoc(collection(db, 'faqs'), {
        ...payload,
        createdAt: serverTimestamp()
      });
      console.log('✅ FAQ created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving FAQ:', error);
    throw error;
  }
};

/** Fetch all FAQs ordered by `order` field */
export const getFaqsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      // Back-compat aliases so existing UI still works
      return {
        ...obj,
        q: obj.question,                          // UI uses `q`
        a: obj.answer,                            // UI uses `a`
        published: obj.status === 'Active'        // UI uses `published`
      };
    });
  } catch (error) {
    console.error('❌ Error getting FAQs:', error);
    return [];
  }
};

/** Real-time FAQs listener */
export const subscribeToFaqs = (callback, onError) => {
  const q = query(collection(db, 'faqs'), orderBy('order', 'asc'));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, q: obj.question, a: obj.answer, published: obj.status === 'Active' };
        })
      ),
    (error) => {
      console.error('❌ FAQs listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a FAQ */
export const deleteFaqFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'faqs', id));
    console.log('✅ FAQ deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting FAQ:', error);
    throw error;
  }
};

// ==========================================================================
// CAREERS — Firestore CRUD  (collection: "careers")
// Schema fields: jobTitle, department, employmentType, location, description,
//               requirements, salaryRange, status, deadline, createdAt
// BUG FIXED #5  — collection was not in Firestore
// BUG FIXED #18 — title stored as `title` not `jobTitle`
// BUG FIXED #19 — employment type stored as `type` not `employmentType`
// BUG FIXED #20 — `requirements` field was missing
// BUG FIXED #21 — `salaryRange` field was missing
// BUG FIXED #22 — `deadline` field was missing
// ==========================================================================

/** Add or update a career opening */
export const saveCareerToFirestore = async (career) => {
  try {
    const payload = {
      jobTitle: career.jobTitle || career.title || '',         // BUG FIX #18
      department: career.department || '',
      employmentType: career.employmentType || career.type || 'Full-Time', // BUG FIX #19
      location: career.location || 'Pune / Remote',
      description: career.description || '',
      requirements: career.requirements || [],                 // BUG FIX #20
      salaryRange: career.salaryRange || '',                  // BUG FIX #21
      status: career.status || 'Active',
      deadline: career.deadline || '',                         // BUG FIX #22
      // Back-compat aliases
      title: career.title || career.jobTitle || '',
      type: career.type || career.employmentType || 'Full-Time',
      experience: career.experience || ''
    };

    if (career.id) {
      await updateDoc(doc(db, 'careers', career.id), {
        ...payload,
        updatedAt: serverTimestamp()
      });
      console.log('✅ Career updated:', career.id);
      return career.id;
    } else {
      const docRef = await addDoc(collection(db, 'careers'), {
        ...payload,
        createdAt: serverTimestamp()
      });
      console.log('✅ Career created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving career:', error);
    throw error;
  }
};

/** Fetch all career openings */
export const getCareersFromFirestore = async () => {
  try {
    const q = query(collection(db, 'careers'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('❌ Error getting careers:', error);
    return [];
  }
};

/** Real-time careers listener */
export const subscribeToCareers = (callback, onError) => {
  const q = query(collection(db, 'careers'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => callback(snap.docs.map(docToObj)),
    (error) => {
      console.error('❌ Careers listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a career opening */
export const deleteCareerFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'careers', id));
    console.log('✅ Career deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting career:', error);
    throw error;
  }
};

// ==========================================================================
// INTERNSHIPS — Firestore CRUD  (collection: "internships")
// Schema fields: title, department, duration, skills[], description,
//               stipend, status, createdAt
// BUG FIXED #6  — internships collection was ENTIRELY missing from codebase
// ==========================================================================

/** Add or update an internship listing */
export const saveInternshipToFirestore = async (internship) => {
  try {
    const payload = {
      title: internship.title || '',
      department: internship.department || 'Engineering',
      duration: internship.duration || '6 Months',
      skills: internship.skills || [],
      description: internship.description || '',
      stipend: internship.stipend || '',
      status: internship.status || 'Active'
    };

    if (internship.id) {
      await updateDoc(doc(db, 'internships', internship.id), {
        ...payload,
        updatedAt: serverTimestamp()
      });
      console.log('✅ Internship updated:', internship.id);
      return internship.id;
    } else {
      const docRef = await addDoc(collection(db, 'internships'), {
        ...payload,
        createdAt: serverTimestamp()
      });
      console.log('✅ Internship created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving internship:', error);
    throw error;
  }
};

/** Fetch all internships */
export const getInternshipsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'internships'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('❌ Error getting internships:', error);
    return [];
  }
};

/** Real-time internships listener */
export const subscribeToInternships = (callback, onError) => {
  const q = query(collection(db, 'internships'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => callback(snap.docs.map(docToObj)),
    (error) => {
      console.error('❌ Internships listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete an internship */
export const deleteInternshipFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'internships', id));
    console.log('✅ Internship deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting internship:', error);
    throw error;
  }
};

// ==========================================================================
// BLOG POSTS — Firestore CRUD  (collection: "blogPosts")
// Schema fields: title, slug, content, excerpt, category, authorId,
//               coverImage, tags[], status, publishedAt, updatedAt
// BUG FIXED #7  — collection was not in Firestore
// BUG FIXED #24 — `slug` was never generated
// BUG FIXED #25 — `content` field was missing (only `summary` existed)
// BUG FIXED #26 — `excerpt` stored as `summary`
// BUG FIXED #27 — `authorId` stored as plain string `author`
// BUG FIXED #28 — `coverImage` was missing
// BUG FIXED #29 — `tags` array was missing
// BUG FIXED #30 — `publishedAt` stored as formatted string `date`
// ==========================================================================

/** Add or update a blog post */
export const saveBlogPostToFirestore = async (post) => {
  try {
    const slug = post.slug || toSlug(post.title || '');  // BUG FIX #24

    const payload = {
      title: post.title || '',
      slug,                                               // BUG FIX #24
      content: post.content || post.summary || '',       // BUG FIX #25
      excerpt: post.excerpt || post.summary || '',       // BUG FIX #26
      category: post.category || 'General',
      authorId: post.authorId || post.author || '',      // BUG FIX #27
      coverImage: post.coverImage || '',                 // BUG FIX #28
      tags: post.tags || [],                             // BUG FIX #29
      status: post.status || 'Published',
      // Back-compat aliases for existing UI
      author: post.author || post.authorId || '',
      summary: post.excerpt || post.summary || '',
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    if (post.id) {
      await updateDoc(doc(db, 'blogPosts', post.id), {
        ...payload,
        updatedAt: serverTimestamp()
      });
      console.log('✅ Blog post updated:', post.id);
      return post.id;
    } else {
      const docRef = await addDoc(collection(db, 'blogPosts'), {
        ...payload,
        publishedAt: serverTimestamp(),                  // BUG FIX #30
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      console.log('✅ Blog post created:', docRef.id);
      return docRef.id;
    }
  } catch (error) {
    console.error('❌ Error saving blog post:', error);
    throw error;
  }
};

/** Fetch all blog posts */
export const getBlogPostsFromFirestore = async () => {
  try {
    const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(docToObj);
  } catch (error) {
    console.error('❌ Error getting blog posts:', error);
    return [];
  }
};

/** Real-time blog posts listener */
export const subscribeToBlogPosts = (callback, onError) => {
  const q = query(collection(db, 'blogPosts'), orderBy('publishedAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => callback(snap.docs.map(docToObj)),
    (error) => {
      console.error('❌ Blog posts listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Delete a blog post */
export const deleteBlogPostFromFirestore = async (id) => {
  try {
    await deleteDoc(doc(db, 'blogPosts', id));
    console.log('✅ Blog post deleted:', id);
  } catch (error) {
    console.error('❌ Error deleting blog post:', error);
    throw error;
  }
};

// ==========================================================================
// COMPANY SETTINGS — Firestore  (collection: "companySettings", doc: "general")
// Schema fields: companyName, logo, email, phone, website, address,
//               socialLinks, updatedAt
// BUG FIXED #8  — was using addDoc (random IDs); now uses setDoc with fixed path
// BUG FIXED #39 — `socialLinks` field was missing
// BUG FIXED #40 — `logo` field was missing
// BUG FIXED #41 — `website` field was missing
// ==========================================================================

const SETTINGS_DOC = doc(db, 'companySettings', 'general');
const INTERNAL_SETTINGS_DOC = doc(db, 'companySettings', 'internal');

/** Fetch public company settings from the fixed document path */
export const getCompanySettingsFromFirestore = async () => {
  try {
    const snap = await getDoc(SETTINGS_DOC);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
    return null;
  } catch (error) {
    console.error('❌ Error getting company settings:', error);
    return null;
  }
};

/** Save public company settings (strictly brand, contact, social, SEO fields; excludes internal & UI-only fields) */
export const saveCompanySettingsToFirestore = async (settings) => {
  try {
    const payload = {
      updatedAt: serverTimestamp()
    };

    const stringFields = [
      'companyName',
      'logo',
      'tagline',
      'phone',
      'whatsapp',
      'email',
      'website',
      'address',
      'workingHours',
      'seoTitle',
      'seoDescription'
    ];
    for (const key of stringFields) {
      if (typeof settings?.[key] === 'string') {
        payload[key] = settings[key];
      }
    }

    if (settings?.socialLinks && typeof settings.socialLinks === 'object') {
      const rawSocial = settings.socialLinks;
      payload.socialLinks = {
        linkedin: typeof rawSocial.linkedin === 'string' ? rawSocial.linkedin : '',
        twitter: typeof rawSocial.twitter === 'string' ? rawSocial.twitter : '',
        instagram: typeof rawSocial.instagram === 'string' ? rawSocial.instagram : '',
        facebook: typeof rawSocial.facebook === 'string' ? rawSocial.facebook : ''
      };
    }

    await setDoc(SETTINGS_DOC, payload, { merge: true });
    console.log('✅ Company settings saved');
  } catch (error) {
    console.error('❌ Error saving company settings:', error);
    throw error;
  }
};

/** Real-time public settings listener */
export const subscribeToSettings = (callback, onError) => {
  return onSnapshot(
    SETTINGS_DOC,
    (snap) => {
      if (snap.exists()) {
        callback({ id: snap.id, ...snap.data() });
      } else {
        callback(null);
      }
    },
    (error) => {
      console.error('❌ Settings listener error:', error);
      if (onError) onError(error);
    }
  );
};

/** Fetch admin-only internal operational settings (companySettings/internal) */
export const getInternalSettingsFromFirestore = async () => {
  try {
    const snap = await getDoc(INTERNAL_SETTINGS_DOC);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
    return null;
  } catch (error) {
    console.error('❌ Error getting internal settings:', error);
    return null;
  }
};

/** Save admin-only internal operational settings (companySettings/internal) */
export const saveInternalSettingsToFirestore = async (internalSettings) => {
  try {
    const payload = {
      updatedAt: serverTimestamp()
    };
    if (typeof internalSettings?.maintenanceMode === 'boolean') {
      payload.maintenanceMode = internalSettings.maintenanceMode;
    }
    await setDoc(INTERNAL_SETTINGS_DOC, payload, { merge: true });
    console.log('✅ Internal settings saved');
  } catch (error) {
    console.error('❌ Error saving internal settings:', error);
    throw error;
  }
};

/** Admin-only real-time listener for internal operational settings (never called on public site) */
export const subscribeToInternalSettings = (callback, onError) => {
  return onSnapshot(
    INTERNAL_SETTINGS_DOC,
    (snap) => {
      if (snap.exists()) callback({ id: snap.id, ...snap.data() });
    },
    (error) => {
      console.error('❌ Internal settings listener error:', error);
      if (onError) onError(error);
    }
  );
};

// ==========================================================================
// AUDIT LOGS — Firestore  (collection: "auditLogs")
// Schema fields: userId, userName, action, module, recordId,
//               description, ipAddress, timestamp, metadata
// ==========================================================================

/** Write an audit log entry to Firestore */
export const logActionToFirestore = async ({
  userId = '',
  userName = '',
  action,
  module,
  recordId = '',
  description,
  metadata = {}
}) => {
  try {
    const resolvedUserId = userId || auth.currentUser?.uid || '';
    const resolvedUserName = userName || auth.currentUser?.email || 'Admin';
    await addDoc(collection(db, 'auditLogs'), {
      userId: resolvedUserId,
      userName: resolvedUserName,
      action,
      module,
      recordId,
      description,
      ipAddress: '',
      metadata,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    // Never throw — audit failures shouldn't block primary operations
    console.warn('⚠️ Audit log write failed (non-blocking):', error);
  }
};

/** Fetch recent audit logs */
export const getAuditLogsFromFirestore = async (limitCount = 100) => {
  try {
    const q = query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'), limit(limitCount));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const obj = docToObj(d);
      // Back-compat alias so DashboardView and AuditView still work
      return { ...obj, user: obj.userName, details: obj.description };
    });
  } catch (error) {
    console.error('❌ Error getting audit logs:', error);
    return [];
  }
};

/** Real-time audit logs listener */
export const subscribeToAuditLogs = (callback, onError, limitCount = 100) => {
  const q = query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'), limit(limitCount));
  return onSnapshot(
    q,
    (snap) =>
      callback(
        snap.docs.map((d) => {
          const obj = docToObj(d);
          return { ...obj, user: obj.userName, details: obj.description };
        })
      ),
    (error) => {
      console.error('❌ Audit logs listener error:', error);
      if (onError) onError(error);
    }
  );
};

// ==========================================================================
// USERS — Firestore  (collection: "users")
// Server/Console-managed admin authorization profiles (read-only from client)
// Schema fields: name, email, role, department, status, createdAt, updatedAt
// ==========================================================================

/** Fetch a single user profile */
export const getUserProfileFromFirestore = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

/**
 * Verify whether an authenticated Firebase user is an Active administrator.
 * Never writes or auto-provisions admin roles from the client.
 */
export const verifyAdminAuthorization = async (uid) => {
  if (!uid) {
    return { status: 'unauthorized', profile: null, message: 'No authenticated user.' };
  }

  try {
    const profile = await getUserProfileFromFirestore(uid);
    if (!profile || profile.role !== 'admin') {
      return {
        status: 'unauthorized',
        profile: profile || null,
        message: 'Access denied. This account is not authorized as an administrator.'
      };
    }

    if (profile.status !== 'Active') {
      return {
        status: 'disabled',
        profile,
        message: 'This administrator account is currently disabled. Please contact the organization owner.'
      };
    }

    return { status: 'authorized', profile };
  } catch (error) {
    console.error('❌ Error verifying administrator profile:', error);
    return {
      status: 'error',
      code: error?.code || 'unknown',
      profile: null,
      message: `Unable to verify administrator authorization (${error?.code || 'Firestore error'}).`
    };
  }
};

/** Real-time listener for the authenticated admin's own users/{uid} profile */
export const subscribeToUserProfile = (uid, callback, onError) => {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    (error) => {
      console.error('❌ User profile listener error:', error);
      if (onError) onError(error);
    }
  );
};

// ==========================================================================
// FIREBASE AUTHENTICATION — Strict Firebase Auth + Firestore Admin RBAC
// ==========================================================================

/** Map Firebase Auth error codes to clear, accurate user-facing messages */
function mapFirebaseAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
      return 'Invalid email or password.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/user-not-found':
      return 'No account exists for this email address.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This Firebase Authentication account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please wait a few minutes and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is disabled in Firebase Authentication.';
    case 'auth/network-request-failed':
      return 'Network error connecting to Firebase Authentication. Please check your connection.';
    default:
      return error?.message || `Authentication failed (${code || 'unknown error'}).`;
  }
}

/**
 * Admin Login with Email + Password via Firebase Authentication,
 * followed by read-only Firestore users/{uid} role & status verification.
 */
export const loginAdmin = async (email, password) => {
  const trimmedEmail = (email || '').trim();
  if (!trimmedEmail || !password) {
    return { success: false, status: 'unauthenticated', message: 'Email and password are required.' };
  }

  let userCredential;
  try {
    userCredential = await signInWithEmailAndPassword(auth, trimmedEmail, password);
  } catch (error) {
    console.warn('⚠️ Firebase authentication failed:', error?.code || error?.message);
    return {
      success: false,
      status: 'unauthenticated',
      code: error?.code || '',
      message: mapFirebaseAuthError(error)
    };
  }

  const { user } = userCredential;
  const authCheck = await verifyAdminAuthorization(user.uid);

  if (authCheck.status !== 'authorized') {
    await signOut(auth).catch(() => {});
    return {
      success: false,
      status: authCheck.status,
      code: authCheck.code || '',
      message: authCheck.message
    };
  }

  // Non-blocking audit log using verified UID & email
  logActionToFirestore({
    userId: user.uid,
    userName: user.email,
    action: 'Admin Login',
    module: 'Authentication',
    description: `Admin logged in: ${user.email}`
  }).catch(() => {});

  return { success: true, status: 'authorized', user, profile: authCheck.profile };
};

/** Admin Logout */
export const logoutAdmin = async (userId = '', userEmail = '') => {
  const activeUid = auth.currentUser?.uid || userId;
  const activeEmail = auth.currentUser?.email || userEmail;

  try {
    if (activeUid) {
      await logActionToFirestore({
        userId: activeUid,
        userName: activeEmail,
        action: 'Admin Logout',
        module: 'Authentication',
        description: `Admin logged out: ${activeEmail}`
      });
    }
  } catch (_) {
    // Non-blocking
  }

  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('❌ Sign-out error:', error);
    return { success: false, message: error?.message || 'Sign-out failed.' };
  }
};

/** Sign out current Firebase session without writing an audit log (e.g. rejected/revoked access) */
export const clearAuthSession = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('❌ Clear auth session error:', error);
    return { success: false, message: error?.message || 'Sign-out failed.' };
  }
};

/** Subscribe to Auth State Changes */
export const subscribeToAuthState = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// ==========================================================================
// PUBLIC READ HELPERS (Phase 2G.3 — Unauthenticated Status-Filtered Reads)
// - Use getDocs() with exact status filters required by firestore.rules
// - Sort small result sets in JS (no Firestore orderBy composite indexes)
// - Propagate Firestore errors directly to caller (no localStorage/static fallback)
// ==========================================================================

const toTimestampMillis = (value) => {
  if (!value) return 0;
  if (typeof value?.toMillis === 'function') {
    const ms = value.toMillis();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (typeof value?.toDate === 'function') {
    const ms = value.toDate().getTime();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isFinite(ms) ? ms : 0;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (typeof value === 'string') {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : 0;
  }
  return 0;
};

const toFiniteOrder = (value) => {
  if (value === null || value === undefined || value === '') {
    return Number.MAX_SAFE_INTEGER;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : Number.MAX_SAFE_INTEGER;
};

/** Fetch Active projects for public portfolio display (newest createdAt first) */
export const getPublicProjects = async () => {
  const q = query(collection(db, 'projects'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map(docToObj)
    .sort((a, b) => toTimestampMillis(b.createdAt) - toTimestampMillis(a.createdAt));
};

/** Fetch Active services for public display (ordered by `order` ascending) */
export const getPublicServices = async () => {
  const q = query(collection(db, 'services'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        title: obj.title || obj.serviceName || '',
        summary: obj.summary || obj.description || ''
      };
    })
    .sort((a, b) => toFiniteOrder(a.order) - toFiniteOrder(b.order));
};

/** Fetch Published client reviews for public display (newest createdAt first) */
export const getPublicReviews = async () => {
  const q = query(collection(db, 'clientReviews'), where('status', '==', 'Published'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        author: obj.author || obj.clientName || '',
        quote: obj.quote || obj.review || ''
      };
    })
    .sort((a, b) => toTimestampMillis(b.createdAt) - toTimestampMillis(a.createdAt));
};

/** Fetch Active FAQs for public display (ordered by `order` ascending) */
export const getPublicFaqs = async () => {
  const q = query(collection(db, 'faqs'), where('status', '==', 'Active'));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const obj = docToObj(d);
      return {
        ...obj,
        q: obj.q || obj.question || '',
        a: obj.a || obj.answer || '',
        published: obj.status === 'Active'
      };
    })
    .sort((a, b) => toFiniteOrder(a.order) - toFiniteOrder(b.order));
};
