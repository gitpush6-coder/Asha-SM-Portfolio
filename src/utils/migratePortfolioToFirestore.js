// ============================================================================
// AASHA-SM TECHNOLOGIES — SAFE ONE-TIME PORTFOLIO MIGRATION UTILITY
// Phase 2F.2: Collection-wide duplicate detection + atomic Firestore transactions
// ============================================================================

import {
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { verifyAdminAuthorization } from '../firebaseStore';
import { PROJECTS_DATA } from '../components/FeaturedProjects';
import { SERVICES_DATA } from '../components/ServicesSection';
import {
  INITIAL_TESTIMONIALS,
  INITIAL_FAQS,
  INITIAL_CAREERS,
  INITIAL_BLOGS
} from './adminStore';

const TESTIMONIAL_SERVICES_BY_ID = {
  'test-1': 'Custom ERP & Workflow Suite',
  'test-2': 'WhatsApp & API Integration',
  'test-3': 'Web Application & QA Testing'
};

const BLOG_PUBLISHED_DATES = {
  'blog-1': new Date('2026-09-15T00:00:00Z'),
  'blog-2': new Date('2026-09-08T00:00:00Z')
};

/**
 * Verify that an authenticated active admin session exists before any
 * dry-run read or migration write is allowed to proceed.
 */
async function assertAuthorizedAdmin() {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Authentication required: sign in as an active administrator first.');
  }
  const authCheck = await verifyAdminAuthorization(uid);
  if (authCheck.status !== 'authorized') {
    throw new Error(authCheck.message || 'Administrator authorization failed.');
  }
  return { uid, email: auth.currentUser?.email || '' };
}

/**
 * Build deterministic migration entries from the exact Phase 2F source records.
 * Total: 30 records across 6 collections (no fake internships records).
 */
export function buildPortfolioMigrationPlan() {
  const entries = [];

  // 1. PROJECTS (8)
  PROJECTS_DATA.forEach((p) => {
    entries.push({
      collection: 'projects',
      id: p.id,
      displayTitle: p.title,
      buildData: () => ({
        projectName: p.title,
        title: p.title,
        category: p.category,
        industry: p.industry,
        liveUrl: p.liveUrl || '',
        summary: p.summary,
        description: p.summary,
        problem: p.problem,
        solution: p.solution,
        features: Array.isArray(p.features) ? [...p.features] : [],
        techStack: Array.isArray(p.techStack) ? [...p.techStack] : [],
        technologies: Array.isArray(p.techStack) ? [...p.techStack] : [],
        outcome: p.outcome,
        accentColor: p.accentColor || '#F25A19',
        badge: p.badge || p.category,
        clientId: '',
        status: 'Active',
        startDate: '',
        deadline: '',
        teamMembers: [],
        caseStudyEnabled: true,
        subtitle: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  // 2. SERVICES (8 deterministic slug IDs, order 1..8)
  SERVICES_DATA.forEach((s, index) => {
    entries.push({
      collection: 'services',
      id: s.id,
      displayTitle: s.title,
      buildData: () => ({
        title: s.title,
        serviceName: s.title,
        ctaText: s.ctaText,
        icon: s.icon,
        summary: s.summary,
        description: s.summary,
        capabilities: Array.isArray(s.capabilities) ? [...s.capabilities] : [],
        features: Array.isArray(s.capabilities) ? [...s.capabilities] : [],
        deliverables: s.deliverables,
        useCases: s.useCases,
        workflow: Array.isArray(s.workflow) ? [...s.workflow] : [],
        category: '',
        price: '',
        status: 'Active',
        image: '',
        highlights: [],
        order: index + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  // 3. CLIENT REVIEWS (3)
  INITIAL_TESTIMONIALS.forEach((t) => {
    entries.push({
      collection: 'clientReviews',
      id: t.id,
      displayTitle: `${t.clientName} (${t.company})`,
      buildData: () => ({
        clientName: t.clientName,
        company: t.company,
        rating: Number(t.rating) || 5,
        review: t.review,
        service: TESTIMONIAL_SERVICES_BY_ID[t.id] || '',
        projectId: t.projectId || '',
        status: t.status || 'Published',
        featured: t.featured ?? true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  // 4. FAQS (6)
  INITIAL_FAQS.forEach((f) => {
    entries.push({
      collection: 'faqs',
      id: f.id,
      displayTitle: f.question,
      buildData: () => ({
        category: f.category,
        question: f.question,
        answer: f.answer,
        status: f.status || 'Active',
        order: f.order,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  // 5. CAREERS (3 — includes career-2 internship role managed inside Careers)
  INITIAL_CAREERS.forEach((c) => {
    entries.push({
      collection: 'careers',
      id: c.id,
      displayTitle: c.jobTitle,
      buildData: () => ({
        jobTitle: c.jobTitle,
        title: c.jobTitle,
        department: c.department,
        employmentType: c.employmentType,
        type: c.employmentType,
        location: c.location,
        description: c.description,
        requirements: Array.isArray(c.requirements) ? [...c.requirements] : [],
        salaryRange: c.salaryRange || '',
        status: c.status || 'Active',
        deadline: c.deadline || '',
        experience: c.experience || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  // 6. BLOG POSTS (2)
  INITIAL_BLOGS.forEach((b) => {
    entries.push({
      collection: 'blogPosts',
      id: b.id,
      displayTitle: b.title,
      buildData: () => ({
        title: b.title,
        slug: b.slug,
        excerpt: b.excerpt,
        summary: b.excerpt,
        content: b.content || '',
        category: b.category,
        authorId: b.authorId,
        author: b.authorId,
        coverImage: b.coverImage || '',
        tags: Array.isArray(b.tags) ? [...b.tags] : [],
        status: b.status || 'Published',
        date: b.publishedAt,
        publishedAt: BLOG_PUBLISHED_DATES[b.id]
          ? Timestamp.fromDate(BLOG_PUBLISHED_DATES[b.id])
          : serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    });
  });

  return entries;
}

function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function normalizeSlug(value) {
  return String(value || '')
    .trim()
    .toLowerCase();
}

function slugifyTitle(value) {
  return normalizeText(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Inspect all existing documents across target collections (read-only).
 * Returns a map: collectionName -> Array<{ id, data }>.
 */
async function fetchExistingCollectionDocs(plan) {
  const uniqueCollections = [...new Set(plan.map((entry) => entry.collection))];
  const docsByCollection = {};

  for (const colName of uniqueCollections) {
    const snapshot = await getDocs(collection(db, colName));
    docsByCollection[colName] = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      data: docSnap.data() || {}
    }));
  }

  return docsByCollection;
}

/**
 * Confirmed duplicates intentionally excluded from automatic migration.
 * These entries are never created, updated, or deleted, and their existing
 * Firestore documents are preserved as-is.
 */
const CONFIRMED_EXCLUDED_DUPLICATES = {
  'blogPosts/blog-1': {
    existingId: 'uw4PlPfecRZ1CsNShw35',
    reason: 'Confirmed duplicate of existing published blogPosts/uw4PlPfecRZ1CsNShw35'
  }
};

/**
 * Compare a planned entry against all existing documents in its collection
 * (not just the expected document ID) to detect potential duplicates.
 */
function inspectEntryAgainstExisting(entry, existingDocs) {
  const exclusion = CONFIRMED_EXCLUDED_DUPLICATES[`${entry.collection}/${entry.id}`];
  if (exclusion) {
    return {
      exists: false,
      excluded: true,
      actionType: 'excluded',
      statusLabel: 'Confirmed Duplicate — Excluded',
      action: 'Confirmed Duplicate — Excluded',
      manualReviewRequired: false,
      duplicateMatches: [
        {
          existingId: exclusion.existingId,
          reason: exclusion.reason
        }
      ]
    };
  }

  const exactDoc = existingDocs.find((d) => d.id === entry.id);
  if (exactDoc) {
    return {
      exists: true,
      actionType: 'skip',
      statusLabel: 'Exists',
      action: 'Will Skip',
      manualReviewRequired: false,
      duplicateMatches: []
    };
  }

  const sourceData = entry.buildData();
  const entryIdSlug = normalizeSlug(entry.id);
  const entrySlug = normalizeSlug(sourceData.slug || entry.id);
  const duplicateMatches = [];

  for (const existing of existingDocs) {
    if (existing.id === entry.id) continue;
    const data = existing.data;
    const reasons = [];

    // 1. Slug / ID-slug comparisons
    const existingSlug = normalizeSlug(data.slug);
    if (existingSlug && (existingSlug === entrySlug || existingSlug === entryIdSlug)) {
      reasons.push(`slug "${data.slug}"`);
    }

    // 2. Collection-specific stable identifier comparisons
    if (entry.collection === 'projects') {
      const sourceTitle = normalizeText(sourceData.title);
      const existingTitle = normalizeText(data.projectName || data.title);
      if (sourceTitle && existingTitle && existingTitle === sourceTitle) {
        reasons.push(`title "${data.projectName || data.title}"`);
      } else if (sourceTitle && slugifyTitle(existingTitle) === slugifyTitle(sourceTitle)) {
        reasons.push(`normalized title "${data.projectName || data.title}"`);
      }
    } else if (entry.collection === 'services') {
      const sourceTitle = normalizeText(sourceData.title);
      const existingTitle = normalizeText(data.title || data.serviceName);
      if (sourceTitle && existingTitle && existingTitle === sourceTitle) {
        reasons.push(`title "${data.title || data.serviceName}"`);
      } else if (
        slugifyTitle(existing.id) === entryIdSlug ||
        (existingTitle && slugifyTitle(existingTitle) === slugifyTitle(sourceTitle))
      ) {
        reasons.push(`normalized service "${data.title || data.serviceName || existing.id}"`);
      }
    } else if (entry.collection === 'clientReviews') {
      const sourceClient = normalizeText(sourceData.clientName);
      const sourceCompany = normalizeText(sourceData.company);
      const sourceReview = normalizeText(sourceData.review);
      const existingClient = normalizeText(data.clientName);
      const existingCompany = normalizeText(data.company);
      const existingReview = normalizeText(data.review);
      if (
        sourceClient &&
        existingClient === sourceClient &&
        (!sourceCompany || !existingCompany || existingCompany === sourceCompany)
      ) {
        reasons.push(`client "${data.clientName}"${data.company ? ` (${data.company})` : ''}`);
      } else if (sourceReview && existingReview && existingReview === sourceReview) {
        reasons.push('identical review text');
      }
    } else if (entry.collection === 'faqs') {
      const sourceQuestion = normalizeText(sourceData.question);
      const existingQuestion = normalizeText(data.question);
      if (sourceQuestion && existingQuestion && existingQuestion === sourceQuestion) {
        reasons.push(`question "${data.question}"`);
      }
    } else if (entry.collection === 'careers') {
      const sourceJobTitle = normalizeText(sourceData.jobTitle);
      const existingJobTitle = normalizeText(data.jobTitle || data.title);
      if (sourceJobTitle && existingJobTitle && existingJobTitle === sourceJobTitle) {
        reasons.push(`jobTitle "${data.jobTitle || data.title}"`);
      }
    } else if (entry.collection === 'blogPosts') {
      const sourceTitle = normalizeText(sourceData.title);
      const existingTitle = normalizeText(data.title);
      if (sourceTitle && existingTitle && existingTitle === sourceTitle) {
        reasons.push(`title "${data.title}"`);
      }
    }

    if (reasons.length > 0) {
      duplicateMatches.push({
        existingId: existing.id,
        reason: reasons.join(', ')
      });
    }
  }

  if (duplicateMatches.length > 0) {
    return {
      exists: false,
      actionType: 'manual_review',
      statusLabel: 'Possible Duplicate',
      action: 'Manual Review Required',
      manualReviewRequired: true,
      duplicateMatches
    };
  }

  return {
    exists: false,
    actionType: 'create',
    statusLabel: 'Missing',
    action: 'Will Create',
    manualReviewRequired: false,
    duplicateMatches: []
  };
}

/**
 * Read-only Dry-Run Preview.
 * Inspects all existing documents in each target collection via getDocs
 * (not only the 30 expected IDs) and detects potential duplicates.
 * Executes ZERO Firestore writes, overwrites, or deletes.
 */
export async function previewPortfolioMigration() {
  const admin = await assertAuthorizedAdmin();
  const plan = buildPortfolioMigrationPlan();
  const docsByCollection = await fetchExistingCollectionDocs(plan);
  const items = [];
  const byCollection = {};
  const existingCollectionCounts = {};

  for (const [colName, docs] of Object.entries(docsByCollection)) {
    existingCollectionCounts[colName] = docs.length;
  }

  for (const entry of plan) {
    if (!byCollection[entry.collection]) {
      byCollection[entry.collection] = {
        total: 0,
        eligible: 0,
        willCreate: 0,
        willSkip: 0,
        excluded: 0,
        manualReview: 0,
        existingDocsInCollection: existingCollectionCounts[entry.collection] || 0
      };
    }
    byCollection[entry.collection].total += 1;

    const existingDocs = docsByCollection[entry.collection] || [];
    const inspection = inspectEntryAgainstExisting(entry, existingDocs);

    if (inspection.actionType === 'excluded') {
      byCollection[entry.collection].excluded += 1;
    } else {
      byCollection[entry.collection].eligible += 1;
      if (inspection.actionType === 'skip') {
        byCollection[entry.collection].willSkip += 1;
      } else if (inspection.actionType === 'manual_review') {
        byCollection[entry.collection].manualReview += 1;
      } else {
        byCollection[entry.collection].willCreate += 1;
      }
    }

    items.push({
      collection: entry.collection,
      id: entry.id,
      title: entry.displayTitle,
      exists: inspection.exists,
      excluded: Boolean(inspection.excluded),
      actionType: inspection.actionType,
      statusLabel: inspection.statusLabel,
      action: inspection.action,
      manualReviewRequired: inspection.manualReviewRequired,
      duplicateMatches: inspection.duplicateMatches
    });
  }

  const excluded = items.filter((i) => i.actionType === 'excluded').length;
  const eligible = items.length - excluded;
  const willCreate = items.filter((i) => i.actionType === 'create').length;
  const willSkip = items.filter((i) => i.actionType === 'skip').length;
  const manualReview = items.filter((i) => i.actionType === 'manual_review').length;

  return {
    checkedBy: admin.email,
    checkedAt: new Date().toISOString(),
    items,
    summary: {
      total: items.length,
      eligible,
      excluded,
      willCreate,
      willSkip,
      manualReview,
      updates: 0,
      deletions: 0,
      existingCollectionCounts,
      byCollection
    }
  };
}

/**
 * Execute one-time migration for missing documents only.
 * - Re-verifies active admin authorization before execution.
 * - Always skips confirmed duplicates (even if preview was refreshed or omitted).
 * - Re-checks collection documents for duplicates under other IDs and skips
 *   any flagged items for manual review (never auto-creates duplicates).
 * - Uses an atomic Firestore transaction per document: reads inside the
 *   transaction, skips if present, creates only if absent, never overwrites.
 */
export async function runPortfolioMigration() {
  await assertAuthorizedAdmin();
  const plan = buildPortfolioMigrationPlan();
  const docsByCollection = await fetchExistingCollectionDocs(plan);
  const results = [];

  for (const entry of plan) {
    const existingDocs = docsByCollection[entry.collection] || [];
    const inspection = inspectEntryAgainstExisting(entry, existingDocs);

    if (inspection.actionType === 'excluded') {
      const preserved = inspection.duplicateMatches?.[0]?.existingId;
      results.push({
        collection: entry.collection,
        id: entry.id,
        title: entry.displayTitle,
        status: 'excluded',
        message: preserved
          ? `Confirmed Duplicate — Excluded (preserved ${entry.collection}/${preserved})`
          : 'Confirmed Duplicate — Excluded'
      });
      continue;
    }

    if (inspection.actionType === 'manual_review') {
      const matchSummary = inspection.duplicateMatches
        .map((m) => `${m.existingId} (${m.reason})`)
        .join('; ');
      results.push({
        collection: entry.collection,
        id: entry.id,
        title: entry.displayTitle,
        status: 'manual_review',
        message: `Skipped for manual review — possible duplicate: ${matchSummary}`
      });
      continue;
    }

    const targetRef = doc(db, entry.collection, entry.id);
    try {
      const txResult = await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(targetRef);
        if (snap.exists()) {
          return {
            status: 'skipped',
            message: 'Document already exists (skipped in transaction)'
          };
        }
        transaction.set(targetRef, entry.buildData());
        return {
          status: 'created',
          message: 'Created atomically via Firestore transaction'
        };
      });

      results.push({
        collection: entry.collection,
        id: entry.id,
        title: entry.displayTitle,
        status: txResult.status,
        message: txResult.message
      });
    } catch (error) {
      results.push({
        collection: entry.collection,
        id: entry.id,
        title: entry.displayTitle,
        status: 'failed',
        message: error?.message || error?.code || 'Transaction failed'
      });
    }
  }

  const created = results.filter((r) => r.status === 'created').length;
  const skipped = results.filter((r) => r.status === 'skipped').length;
  const excluded = results.filter((r) => r.status === 'excluded').length;
  const manualReview = results.filter((r) => r.status === 'manual_review').length;
  const failed = results.filter((r) => r.status === 'failed').length;

  return {
    completedAt: new Date().toISOString(),
    results,
    hasErrors: failed > 0,
    summary: {
      total: results.length,
      created,
      skipped,
      excluded,
      manualReview,
      failed
    }
  };
}

// ============================================================================
// PHASE 2F.7 — ESTATE VISTA SAFE SINGLE-DOCUMENT FIRESTORE MIGRATION
// ============================================================================

const ESTATE_VISTA_SOURCE = {
  id: 'proj-1796019740268',
  title: 'Estate-Vista',
  category: 'Websites',
  industry: 'Real Estate ',
  liveUrl: 'https://estate-vista-wheat.vercel.app/',
  summary:
    'EstateVista is a real estate website for luxury homes and premier properties. It presents luxury properties, premium apartments, independent villas and plots in prime locations. The project aims to give these property types a single online presence under one brand, so that people interested in buying can discover them on the web.',
  problem:
    "A property business needs an online place to showcase what it offers. Without one, buyers may have to depend on brokers, phone calls or scattered listings to learn what's available, and the business has a harder time presenting a consistent, premium image. EstateVista addresses this by bringing apartments, villas, plots and luxury properties together on one branded website where people can discover them.",
  solution:
    'EstateVista is a web-based real estate application built with React, Node.js and Firebase. The solution separates the user interface, application logic and backend services, which makes the project easier to maintain and extend.\n\nFrontend (React): Builds the user interface from reusable components and presents the property content in the browser.\nBackend (Node.js): Provides the server-side environment for application logic and for processing requests.\nBackend services (Firebase): Provides cloud-based services that support the application, reducing the need to manage separate infrastructure for them.\nDeployment (Vercel): Hosts the web application and makes it accessible online.',
  features: [
    'High-availability architecture',
    'Real-time analytics dashboard',
    'Automated reporting pipeline'
  ],
  techStack: ['React', 'Node.js', 'Firebase'],
  outcome: 'Improved workflow efficiency and transparency.',
  accentColor: '#0EA5E9',
  badge: 'WEBSITES'
};

function normalizeUrl(url) {
  return String(url || '')
    .trim()
    .toLowerCase()
    .replace(/\/+$/, '');
}

function buildEstateVistaPayload(includeTimestamps = true) {
  const payload = {
    projectName: ESTATE_VISTA_SOURCE.title,
    title: ESTATE_VISTA_SOURCE.title,
    category: ESTATE_VISTA_SOURCE.category,
    industry: ESTATE_VISTA_SOURCE.industry,
    liveUrl: ESTATE_VISTA_SOURCE.liveUrl,
    summary: ESTATE_VISTA_SOURCE.summary,
    description: ESTATE_VISTA_SOURCE.summary,
    problem: ESTATE_VISTA_SOURCE.problem,
    solution: ESTATE_VISTA_SOURCE.solution,
    features: [...ESTATE_VISTA_SOURCE.features],
    techStack: [...ESTATE_VISTA_SOURCE.techStack],
    technologies: [...ESTATE_VISTA_SOURCE.techStack],
    outcome: ESTATE_VISTA_SOURCE.outcome,
    accentColor: ESTATE_VISTA_SOURCE.accentColor,
    badge: ESTATE_VISTA_SOURCE.badge,
    clientId: '',
    status: 'Active',
    startDate: '',
    deadline: '',
    teamMembers: [],
    caseStudyEnabled: true,
    subtitle: ''
  };

  if (includeTimestamps) {
    payload.createdAt = serverTimestamp();
    payload.updatedAt = serverTimestamp();
  } else {
    payload.createdAt = '<serverTimestamp()>';
    payload.updatedAt = '<serverTimestamp()>';
  }

  return payload;
}

function findEstateVistaDuplicates(existingDocs) {
  const targetId = ESTATE_VISTA_SOURCE.id;
  const targetTitleNorm = normalizeText(ESTATE_VISTA_SOURCE.title);
  const targetTitleSlug = slugifyTitle(ESTATE_VISTA_SOURCE.title);
  const targetUrlNorm = normalizeUrl(ESTATE_VISTA_SOURCE.liveUrl);

  const exactExists = existingDocs.some((d) => d.id === targetId);
  const duplicateMatches = [];

  for (const existing of existingDocs) {
    if (existing.id === targetId) continue;
    const data = existing.data || {};
    const reasons = [];

    const existingTitle = normalizeText(data.title || data.projectName);
    if (
      existingTitle &&
      (existingTitle === targetTitleNorm || slugifyTitle(existingTitle) === targetTitleSlug)
    ) {
      reasons.push(`title "${data.title || data.projectName}"`);
    }

    const existingUrl = normalizeUrl(data.liveUrl);
    if (existingUrl && existingUrl === targetUrlNorm) {
      reasons.push(`liveUrl "${data.liveUrl}"`);
    }

    if (reasons.length > 0) {
      duplicateMatches.push({
        existingId: existing.id,
        reason: reasons.join(', ')
      });
    }
  }

  return { exactExists, duplicateMatches };
}

function arraysEqual(a, b) {
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
}

function verifyEstateVistaReadBack(data) {
  const checks = [
    { field: 'title', ok: data.title === ESTATE_VISTA_SOURCE.title },
    { field: 'projectName (alias)', ok: data.projectName === ESTATE_VISTA_SOURCE.title },
    { field: 'category', ok: data.category === ESTATE_VISTA_SOURCE.category },
    { field: 'industry (trailing space)', ok: data.industry === ESTATE_VISTA_SOURCE.industry },
    { field: 'liveUrl', ok: data.liveUrl === ESTATE_VISTA_SOURCE.liveUrl },
    { field: 'summary', ok: data.summary === ESTATE_VISTA_SOURCE.summary },
    { field: 'description (alias)', ok: data.description === ESTATE_VISTA_SOURCE.summary },
    { field: 'problem', ok: data.problem === ESTATE_VISTA_SOURCE.problem },
    { field: 'solution', ok: data.solution === ESTATE_VISTA_SOURCE.solution },
    { field: 'features', ok: arraysEqual(data.features, ESTATE_VISTA_SOURCE.features) },
    { field: 'techStack', ok: arraysEqual(data.techStack, ESTATE_VISTA_SOURCE.techStack) },
    { field: 'technologies (alias)', ok: arraysEqual(data.technologies, ESTATE_VISTA_SOURCE.techStack) },
    { field: 'outcome', ok: data.outcome === ESTATE_VISTA_SOURCE.outcome },
    { field: 'accentColor', ok: data.accentColor === ESTATE_VISTA_SOURCE.accentColor },
    { field: 'badge', ok: data.badge === ESTATE_VISTA_SOURCE.badge },
    { field: 'status', ok: data.status === 'Active' },
    { field: 'caseStudyEnabled', ok: data.caseStudyEnabled === true },
    { field: 'createdAt', ok: Boolean(data.createdAt) },
    { field: 'updatedAt', ok: Boolean(data.updatedAt) }
  ];

  return {
    passed: checks.every((c) => c.ok),
    checks
  };
}

/**
 * Read-only preview for Estate Vista single-document migration.
 * Checks target ID and scans `projects` collection for matching title or liveUrl.
 */
export async function previewEstateVistaMigration() {
  const admin = await assertAuthorizedAdmin();
  const snapshot = await getDocs(collection(db, 'projects'));
  const existingDocs = snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    data: docSnap.data() || {}
  }));

  const { exactExists, duplicateMatches } = findEstateVistaDuplicates(existingDocs);

  let status = 'ready';
  let statusLabel = 'Ready to Create';
  if (exactExists) {
    status = 'already_exists';
    statusLabel = 'Already Exists';
  } else if (duplicateMatches.length > 0) {
    status = 'manual_review';
    statusLabel = 'Manual Review';
  }

  return {
    checkedBy: admin.email,
    checkedAt: new Date().toISOString(),
    targetCollection: 'projects',
    targetId: ESTATE_VISTA_SOURCE.id,
    existingProjectsCount: existingDocs.length,
    status,
    statusLabel,
    duplicateMatches,
    previewPayload: buildEstateVistaPayload(false)
  };
}

/**
 * Execute one-time atomic Firestore transaction for Estate Vista only.
 * Never reruns the 29-doc migration, never updates/deletes existing docs,
 * and reads back the created document to verify every field and alias.
 */
export async function runEstateVistaMigration() {
  await assertAuthorizedAdmin();

  const snapshot = await getDocs(collection(db, 'projects'));
  const existingDocs = snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    data: docSnap.data() || {}
  }));

  const { duplicateMatches } = findEstateVistaDuplicates(existingDocs);
  if (duplicateMatches.length > 0) {
    const matchText = duplicateMatches.map((m) => `${m.existingId} (${m.reason})`).join('; ');
    return {
      status: 'manual_review',
      statusLabel: 'Manual Review',
      targetId: ESTATE_VISTA_SOURCE.id,
      duplicateMatches,
      verification: null,
      message: `Stopped for manual review — matching project exists under another ID: ${matchText}`
    };
  }

  const targetRef = doc(db, 'projects', ESTATE_VISTA_SOURCE.id);
  try {
    const txResult = await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(targetRef);
      if (snap.exists()) {
        return { status: 'already_exists' };
      }
      transaction.set(targetRef, buildEstateVistaPayload(true));
      return { status: 'created' };
    });

    if (txResult.status === 'already_exists') {
      return {
        status: 'already_exists',
        statusLabel: 'Already Exists',
        targetId: ESTATE_VISTA_SOURCE.id,
        duplicateMatches: [],
        verification: null,
        message: `Document projects/${ESTATE_VISTA_SOURCE.id} already exists in Firestore (skipped without modification).`
      };
    }

    const readBackSnap = await getDoc(targetRef);
    if (!readBackSnap.exists()) {
      return {
        status: 'failed',
        statusLabel: 'Failed',
        targetId: ESTATE_VISTA_SOURCE.id,
        duplicateMatches: [],
        verification: null,
        message: `Transaction finished, but read-back of projects/${ESTATE_VISTA_SOURCE.id} returned missing.`
      };
    }

    const readBackData = readBackSnap.data();
    const verification = verifyEstateVistaReadBack(readBackData);

    return {
      status: 'created',
      statusLabel: 'Created',
      targetId: ESTATE_VISTA_SOURCE.id,
      duplicateMatches: [],
      verification,
      message: verification.passed
        ? `Created projects/${ESTATE_VISTA_SOURCE.id} and verified all ${verification.checks.length} fields and aliases on read-back.`
        : `Created projects/${ESTATE_VISTA_SOURCE.id}, but some read-back checks failed.`
    };
  } catch (error) {
    return {
      status: 'failed',
      statusLabel: 'Failed',
      targetId: ESTATE_VISTA_SOURCE.id,
      duplicateMatches: [],
      verification: null,
      message: error?.message || error?.code || 'Transaction failed'
    };
  }
}
