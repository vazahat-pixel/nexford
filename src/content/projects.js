// Project catalog. Add or edit projects here only: every page, filter, the palette,
// the sitemap and the skills map are derived from this file.
//
// Truth rules (enforced by `npm run validate`):
// - status / module status: live | implemented | prototype | in-development | planned | TODO_CONFIRM
// - nothing is 'live' without links.demo
// - metrics only with label, value, date, scope and source
// - clientName is only rendered when clientNamePublic === true
// - sections marked `illustrative: true` describe intended design, flagged in the UI as pending confirmation
//
// Section shape: { body?: string[], bullets?: string[], illustrative?: boolean, code?: { title, lang, content } }

import { TODO } from './site.config.js';

const SOURCE_REPORTED = 'candidate-reported';

export const projects = [
  {
    slug: 'billing-erp',
    name: 'Nexford Billing ERP',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Production billing ERP for Indian trading and textile businesses',
    category: ['ERP', 'Billing', 'Accounting', 'Inventory'],
    featured: true,
    rank: 1,
    summary:
      'A MERN billing ERP covering company setup, masters, GST invoicing, inventory, ledgers, job work and outstanding reports for the Indian market.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: {
      src: '/assets/projects/nexford-billing-erp.jpg',
      isMockup: true,
      mockup: 'erp-invoice',
      alt: 'Representative mockup of a GST sales invoice editor with line items and a tax summary.',
    },
    evidence: {
      source: SOURCE_REPORTED,
      screenshots: 'pending',
      tests: null,
      notes: ['Production system per candidate. Repository visibility is being confirmed before it is linked.'],
    },
    modules: [
      { name: 'Company & branch setup', status: 'implemented' },
      { name: 'Multi-company', status: 'implemented' },
      { name: 'Party & account masters', status: 'implemented' },
      { name: 'Item & inventory masters', status: 'implemented' },
      { name: 'Sales invoicing', status: 'implemented' },
      { name: 'Purchase invoicing', status: 'implemented' },
      { name: 'GST calculation', status: 'implemented', note: 'Tax computation on invoices. No government filing integration or certification is claimed.' },
      { name: 'Ledgers', status: 'implemented' },
      { name: 'Job work', status: 'implemented' },
      { name: 'Outstanding reports', status: 'implemented' },
      { name: 'Subscriptions', status: 'implemented' },
      { name: 'Exports', status: TODO, note: 'Export formats to be confirmed.' },
    ],
    gallery: [
      { src: null, mockup: 'erp-invoice', alt: 'Representative invoice editor with item lines, HSN codes and tax split.', caption: 'Sales invoice editor: items, quantities, tax split', group: 'Transactions', device: 'desktop', isMockup: true },
      { src: null, mockup: 'erp-masters', alt: 'Representative item master list with unit and GST rate columns.', caption: 'Item master with unit and GST rate', group: 'Masters', device: 'desktop', isMockup: true },
      { src: null, mockup: 'erp-ledger', alt: 'Representative party ledger with debit, credit and running balance.', caption: 'Party ledger with running balance', group: 'Accounting', device: 'desktop', isMockup: true },
      { src: null, mockup: 'erp-report', alt: 'Representative outstanding report grouped by party.', caption: 'Outstanding report by party', group: 'Reports', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: [
          'A billing ERP on the MERN stack for Indian businesses that need GST-correct invoicing tied directly to inventory and accounts. It covers the chain from company and branch setup, through party and item masters, to sales and purchase invoicing, ledgers, job work and outstanding reports, across multiple companies.',
        ],
      },
      problem: {
        body: [
          'Trading and textile businesses run billing, stock and party balances every day, and each invoice touches all three: it needs the right GST treatment, it moves stock, and it lands in a party ledger. When those steps live in separate spreadsheets or tools, totals drift and month-end reconciliation becomes manual work.',
        ],
      },
      scope: {
        body: ['In scope: masters, transactions, tax computation, accounting entries and reports for one or more companies.'],
        bullets: [
          'Out of scope: government return filing (GSTR), e-invoice IRN generation and any certification. The system computes tax; it does not file it.',
        ],
      },
      features: {
        bullets: [
          'Company and branch setup with multi-company support',
          'Party/account and item/inventory masters',
          'Sales and purchase invoicing with GST calculation',
          'Ledgers and outstanding reports',
          'Job work tracking',
          'Subscriptions',
        ],
      },
      businessLogic: {
        illustrative: true,
        body: [
          'An invoice is the unit of truth. Saving one is expected to produce three consistent effects: line-level stock movement, a party ledger entry, and tax amounts derived from each line.',
          'GST follows the standard place-of-supply rule: when the supplier and party are in the same state the tax splits into CGST + SGST; across states it is IGST. Rates come from the item master, so the invoice never asks the operator to type a tax rate.',
        ],
        bullets: [
          'Lifecycle: draft, then saved/posted, then optionally cancelled through a reversing entry rather than a silent edit',
          'Totals: taxable value, tax per head and round-off are stored on the invoice, so reports never recompute history',
        ],
      },
      dataModel: {
        illustrative: true,
        bullets: [
          'Company and Branch scope every master and transaction (multi-company isolation)',
          'Party (customer/supplier) carries state and GSTIN-style tax identity used for tax split',
          'Item carries unit, HSN and GST rate',
          'Invoice holds header + lines; LedgerEntry records the accounting side',
          'JobWork records material sent and received against a party',
        ],
      },
      edgeCases: {
        illustrative: true,
        bullets: [
          'Party without a state: tax split cannot be decided, so the invoice should be blocked rather than defaulted',
          'Per-line vs per-invoice rounding: round-off is computed once at invoice level',
          'Editing a posted invoice: reverse and re-post so ledgers and stock stay auditable',
          'Masters shared across companies: every query is scoped by company',
        ],
      },
      architecture: {
        illustrative: true,
        body: ['React (Vite) single-page app talking to an Express REST API, with MongoDB through Mongoose. Module boundaries mirror the business: masters, transactions, accounting and reports.'],
      },
    },
    diagrams: [
      { type: 'flow', title: 'Module flow', nodes: ['Company setup', 'Masters', 'Transactions', 'Accounting', 'GST', 'Reports'], verified: false },
      { type: 'flow', title: 'Invoice lifecycle', nodes: ['Draft', 'Validate', 'Compute GST', 'Post', 'Stock + ledger', 'Outstanding'], verified: false },
    ],
  },

  {
    slug: 'nexford-edtech',
    name: 'Nexford EdTech LMS & Classroom',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Multi-vendor marketplace',
    category: ['E-commerce', 'Marketplace'],
    featured: true,
    rank: 2,
    summary:
      'A multi-vendor marketplace with seller and customer journeys, single-seller cart routing, multi-tier fulfillment fallback and inventory consistency, backed by backend tests.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: {
      src: '/assets/projects/nexford-edtech.jpg',
      isMockup: true,
      mockup: 'marketplace',
      alt: 'Representative mockup of a marketplace catalog with a single-seller cart.',
    },
    evidence: {
      source: SOURCE_REPORTED,
      screenshots: 'pending',
      tests: 'Backend tests reported; counts withheld until a dated run with scope is confirmed.',
      notes: [],
    },
    modules: [
      { name: 'Customer journey', status: 'implemented' },
      { name: 'Seller journey', status: 'implemented' },
      { name: 'Cart', status: 'implemented' },
      { name: 'Single-seller cart routing', status: 'implemented' },
      { name: 'Multi-tier fulfillment fallback', status: 'implemented' },
      { name: 'Inventory consistency', status: 'implemented' },
      { name: 'Pagination', status: 'implemented' },
      { name: 'Backend tests', status: 'implemented' },
    ],
    gallery: [
      { src: null, mockup: 'marketplace', alt: 'Representative catalog grid with cart drawer.', caption: 'Catalog and cart', group: 'Customer', device: 'desktop', isMockup: true },
      { src: null, mockup: 'seller-orders', alt: 'Representative seller order queue with statuses.', caption: 'Seller order queue', group: 'Seller', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: [
          'A multi-vendor marketplace where many sellers list products and customers order from them. The engineering weight sits behind the cart: deciding which seller fulfils an order, what happens when they cannot, and keeping stock counts honest while orders race each other.',
        ],
      },
      problem: {
        body: [
          'In a multi-vendor store, a cart is not just a list of items. Each order needs exactly one accountable seller, a fallback when that seller cannot fulfil, and stock that cannot be oversold when two customers check out at once.',
        ],
      },
      features: {
        bullets: [
          'Customer journey: browse, cart, checkout, order status',
          'Seller journey: listings and order handling',
          'Single-seller cart routing',
          'Multi-tier fulfillment fallback',
          'Inventory consistency on order placement',
          'Paginated listings',
        ],
      },
      businessLogic: {
        illustrative: true,
        body: [
          'Cart routing resolves each order to a single seller, so every order has one fulfillment owner and one status timeline. If that seller cannot fulfil, the order falls through a tiered fallback rather than failing outright.',
          'Stock is checked and decremented as part of order validation, so two checkouts cannot both claim the last unit.',
        ],
      },
      testing: {
        body: [
          'The backend has an automated test suite covering marketplace flows (candidate-reported). Test counts are deliberately not shown yet: they will be published as a dated run with its scope and command, not as a scale claim.',
        ],
      },
    },
    diagrams: [
      { type: 'flow', title: 'Order flow', nodes: ['Catalog', 'Cart', 'Order validation', 'Seller routing', 'Fulfillment', 'Status'], verified: false },
    ],
  },

  {
    slug: 'quick-commerce',
    name: 'Nexford Quick Commerce',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Quick-commerce marketplace with user, seller, delivery and admin panels',
    category: ['Q-Commerce', 'Marketplace', 'Logistics'],
    featured: true,
    rank: 3,
    summary:
      'Four connected panels (user, seller, delivery, admin) running a live order and delivery flow, plus a migration from hardcoded data to dynamic, API-driven data.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: {
      src: '/assets/projects/nexford-quick-commerce.jpg',
      isMockup: true,
      mockup: 'qcommerce',
      alt: 'Representative mockup of an order moving through store, rider and delivery stages.',
    },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [
      { name: 'User panel', status: 'implemented' },
      { name: 'Seller panel', status: 'implemented' },
      { name: 'Delivery panel', status: 'implemented' },
      { name: 'Admin panel', status: 'implemented' },
      { name: 'Live order flow', status: 'implemented' },
      { name: 'Live delivery flow', status: 'implemented' },
      { name: 'Hardcoded → dynamic data migration', status: TODO },
    ],
    gallery: [
      { src: null, mockup: 'qcommerce', alt: 'Representative order tracking view.', caption: 'Order and delivery tracking', group: 'User panel', device: 'desktop', isMockup: true },
      { src: null, mockup: 'seller-orders', alt: 'Representative seller order queue.', caption: 'Seller order queue', group: 'Seller panel', device: 'desktop', isMockup: true },
      { src: null, mockup: 'admin-dashboard', alt: 'Representative admin overview with panels and order states.', caption: 'Admin overview', group: 'Admin panel', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: [
          'A quick-commerce system where one order passes through four hands: the customer who places it, the seller who packs it, the rider who delivers it, and the admin who oversees all three. Each role has its own panel, and they share one live order state.',
        ],
      },
      problem: {
        body: [
          'Multi-panel products fail at the seams: a status changed in one panel has to show up correctly in the other three. The project also had to move from hardcoded data to dynamic data without breaking flows that already worked.',
        ],
      },
      features: {
        bullets: [
          'User, seller, delivery and admin panels',
          'Live order flow from placement to completion',
          'Live delivery flow for riders',
          'Migration from hardcoded data to dynamic, API-backed data',
        ],
      },
      businessLogic: {
        illustrative: true,
        body: ['One order document is the shared state; every panel reads and advances it through allowed transitions only, so a rider cannot mark delivered an order the seller has not packed.'],
      },
    },
    diagrams: [
      { type: 'flow', title: 'Order to doorstep', nodes: ['Order', 'Store assignment', 'Picking', 'Rider assignment', 'Live tracking', 'Delivered'], verified: false },
    ],
  },

  {
    slug: 'seafood-erp',
    name: 'Nexford Seafood & Cold-Chain ERP',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Operations ERP for a seafood business, with four role panels',
    category: ['ERP', 'Operations'],
    featured: true,
    rank: 4,
    summary: 'An operations ERP with four user panels wired to live APIs and a Tapal slip system.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: {
      src: '/assets/projects/nexford-fisheries-erp.jpg',
      isMockup: true,
      mockup: 'ops-panels',
      alt: 'Representative mockup of a four-panel operations ERP with a slip register.',
    },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [
      { name: 'Four role-based panels', status: 'implemented' },
      { name: 'Live API flows', status: 'implemented' },
      { name: 'Tapal slip system', status: 'implemented' },
    ],
    gallery: [
      { src: null, mockup: 'ops-panels', alt: 'Representative panel switcher with a slip register table.', caption: 'Panels and slip register', group: 'Operations', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: [
          'An ERP for seafood operations split into four panels, each scoped to a role. The panels run on live API flows rather than mocked data, and include a Tapal slip system for recording slips within the workflow.',
        ],
      },
      features: {
        bullets: ['Four role-scoped panels', 'Live API flows across panels', 'Tapal slip system'],
      },
    },
    diagrams: [],
  },

  {
    slug: 'nexford-super-app',
    name: 'Nexford Super-App & Mobility',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Multi-service platform: rides, logistics, services, hotels, education and food',
    category: ['Super App', 'Mobility', 'Marketplace'],
    featured: true,
    rank: 5,
    summary:
      'A multi-service platform spanning taxi, bike rides, porter/logistics, quick services, hotels, education and food, with each module labeled by its own status.',
    role: TODO,
    status: 'in-development',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: {
      src: '/assets/projects/nexford-mobility.jpg',
      isMockup: true,
      mockup: 'super-app',
      alt: 'Representative mockup of a multi-service home screen with service tiles.',
    },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: ['Module statuses are listed individually; the platform is not presented as complete.'] },
    modules: [
      { name: 'Taxi', status: TODO },
      { name: 'Bike rides', status: TODO },
      { name: 'Porter / logistics', status: TODO },
      { name: 'Quick services', status: TODO },
      { name: 'Hotels', status: TODO },
      { name: 'Education', status: TODO },
      { name: 'Food', status: TODO },
    ],
    gallery: [
      { src: null, mockup: 'super-app', alt: 'Representative service selection home.', caption: 'Service hub', group: 'Customer', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: [
          'A super-app style platform that puts several service verticals behind one account: rides, logistics, on-demand services, hotels, education and food. Each vertical carries its own status below, because a platform of this breadth is only honest when it is shown module by module.',
        ],
      },
      scope: {
        body: ['Seven verticals share one identity and booking backbone. Which verticals are implemented, prototyped, in development or on the roadmap is being confirmed module by module.'],
      },
      architecture: {
        illustrative: true,
        body: ['Shared core (accounts, roles, bookings, assignment, tracking, notifications) with each vertical as a module that plugs its own catalog and pricing rules into that core.'],
      },
    },
    diagrams: [
      { type: 'flow', title: 'Booking flow', nodes: ['Discovery', 'Availability', 'Booking', 'Assignment', 'Tracking'], verified: false },
    ],
  },

  {
    slug: 'dealer-inventory-erp',
    name: 'Nexford Dealer Inventory ERP',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Multi-module inventory ERP with five user panels',
    category: ['ERP', 'Inventory'],
    featured: false,
    rank: 6,
    summary: 'A multi-module ERP for dealer inventory operations, organised around five role-specific user panels.',
    role: TODO,
    status: TODO,
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: { src: null, isMockup: true, mockup: 'inventory', alt: 'Representative mockup of a stock table with panel navigation.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [{ name: 'Five user panels', status: TODO }],
    gallery: [],
    metrics: [],
    sections: {
      overview: {
        body: ['A multi-module ERP for dealer inventory with five user panels, each giving a different role its own view of stock and operations.'],
      },
    },
    diagrams: [],
  },

  {
    slug: 'cms-conversion',
    name: 'Nexford Headless CMS Platform',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'Landing site converted into a CMS-driven system with an embedded admin panel',
    category: ['CMS', 'Web'],
    featured: false,
    rank: 7,
    summary: 'Converted a static landing site into a CMS-driven system, with an Admin Panel module embedded so content changes no longer need a developer.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: { src: null, isMockup: true, mockup: 'cms', alt: 'Representative mockup of a content editor beside a live page preview.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [
      { name: 'CMS-driven content', status: 'implemented' },
      { name: 'Embedded admin panel', status: 'implemented' },
    ],
    gallery: [
      { src: null, mockup: 'cms', alt: 'Representative content editor with section list and preview.', caption: 'Admin panel: content editing', group: 'Admin', device: 'desktop', isMockup: true },
    ],
    metrics: [],
    sections: {
      overview: {
        body: ['A landing site whose content was hardcoded in markup, rebuilt so that its sections are driven by data managed through an embedded admin panel.'],
      },
      problem: {
        body: ['On a static site every copy change is a code change and a redeploy. Moving content into a CMS model makes the marketing surface editable without engineering time.'],
      },
    },
    diagrams: [
      { type: 'flow', title: 'Content path', nodes: ['Admin edits', 'API', 'Content store', 'Site renders'], verified: false },
    ],
  },

  {
    slug: 'fisheries-procurement',
    name: 'Nexford Fisheries Procurement',
    clientName: null,
    clientNamePublic: false,
    publicDescriptor: 'MERN procurement management app for fisheries operations',
    category: ['Procurement', 'Operations'],
    featured: false,
    rank: 8,
    summary: 'A MERN application for managing procurement in fisheries operations.',
    role: TODO,
    status: TODO,
    period: TODO,
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: 'private',
    cover: { src: null, isMockup: true, mockup: 'procurement', alt: 'Representative mockup of a procurement register.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['A procurement management application built on the MERN stack for fisheries operations.'] },
    },
    diagrams: [],
  },

  {
    slug: 'property-listings',
    name: 'Nexford Property & Real Estate',
    clientName: null,
    clientNamePublic: true,
    publicDescriptor: 'Property listing discovery app',
    category: ['Frontend', 'Listings'],
    featured: false,
    rank: 9,
    summary: 'A React app for discovering property listings, with filters and detail views.',
    role: TODO,
    status: 'implemented',
    period: TODO,
    stack: ['React'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: TODO,
    cover: { src: null, isMockup: true, mockup: 'listings', alt: 'Representative mockup of a property grid with a filter sidebar.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [
      { name: 'Listing discovery', status: 'implemented' },
      { name: 'Filters', status: 'implemented' },
      { name: 'Detail views', status: 'implemented' },
    ],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['A frontend for browsing property listings: a discovery grid, filters to narrow results, and a detail view per listing.'] },
    },
    diagrams: [],
  },

  {
    slug: 'nexford-stream',
    name: 'Nexford Stream OTT UI',
    clientName: null,
    clientNamePublic: true,
    publicDescriptor: 'Streaming app interface: browse rows, featured banner and title pages',
    category: ['Frontend', 'Streaming UI'],
    featured: false,
    rank: 10,
    summary: 'A frontend streaming interface built as a UI study: content rows, featured banner and title browsing.',
    role: 'Built it as a personal frontend study.',
    status: 'implemented',
    period: TODO,
    stack: ['React'],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: TODO,
    cover: { src: null, isMockup: true, mockup: 'streaming', alt: 'Representative mockup of a generic streaming browse screen with content rows.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [{ name: 'Streaming browse UI', status: 'implemented' }],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['A frontend-only OTT streaming interface built as a UI study: a featured banner, horizontal content rows, title detail pages and media-heavy layouts. It has no backend or video licensing; it shows how Nexford approaches streaming-style products.'] },
    },
    diagrams: [],
  },

  {
    slug: 'promptpilot',
    name: 'Nexford PromptPilot AI Engine',
    clientName: null,
    clientNamePublic: true,
    publicDescriptor: 'AI prompt enhancement tool',
    category: ['AI', 'Developer Tools'],
    featured: false,
    rank: 11,
    summary: 'A tool that takes a rough prompt and returns an enhanced, better-structured version.',
    role: TODO,
    status: TODO,
    period: TODO,
    stack: [],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: TODO,
    cover: { src: null, isMockup: true, mockup: 'prompt', alt: 'Representative mockup of a prompt input beside an enhanced output.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: ['Model/API provider not yet confirmed, so none is named.'] },
    modules: [
      { name: 'Prompt input', status: TODO },
      { name: 'Enhancement step', status: TODO, note: 'Model/API pending confirmation.' },
    ],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['PromptPilot rewrites a rough prompt into a clearer, more structured one. The model or API behind the enhancement step is listed once confirmed.'] },
    },
    diagrams: [],
  },

  {
    slug: 'ai-assistant',
    name: 'Nexford AI Enterprise Assistant',
    clientName: null,
    clientNamePublic: true,
    publicDescriptor: 'Voice-driven AI assistant',
    category: ['AI', 'Voice'],
    featured: false,
    rank: 12,
    summary: 'A voice assistant experiment covering voice input, speech-to-text, text-to-speech and conversation state.',
    role: TODO,
    status: TODO,
    period: TODO,
    stack: [],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: TODO,
    cover: { src: null, isMockup: true, mockup: 'assistant', alt: 'Representative mockup of a voice assistant conversation.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: ['Only features confirmed to exist will be listed as implemented.'] },
    modules: [
      { name: 'Voice input', status: TODO },
      { name: 'Speech-to-text', status: TODO },
      { name: 'Text-to-speech', status: TODO },
      { name: 'Conversation state', status: TODO },
    ],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['An assistant you talk to: voice in, speech-to-text, a response, text-to-speech out, with conversation state carried between turns.'] },
    },
    diagrams: [
      { type: 'flow', title: 'Voice loop', nodes: ['Voice input', 'Speech-to-text', 'Response', 'Text-to-speech', 'State update'], verified: false },
    ],
  },

  {
    slug: 'portfolio-generator',
    name: 'Nexford Dynamic SaaS Generator',
    clientName: null,
    clientNamePublic: true,
    publicDescriptor: 'Tool that generates portfolio sites from structured input',
    category: ['Developer Tools', 'Web'],
    featured: false,
    rank: 13,
    summary: 'Takes structured profile input and generates a portfolio site.',
    role: TODO,
    status: TODO,
    period: TODO,
    stack: [],
    links: { demo: null, repo: null, caseStudyPdf: null },
    repoVisibility: TODO,
    cover: { src: null, isMockup: true, mockup: 'generator', alt: 'Representative mockup of a form generating a site preview.' },
    evidence: { source: SOURCE_REPORTED, screenshots: 'pending', tests: null, notes: [] },
    modules: [
      { name: 'Input workflow', status: TODO },
      { name: 'Generated output', status: TODO },
      { name: 'Persistence', status: TODO },
      { name: 'Deployment', status: TODO },
    ],
    gallery: [],
    metrics: [],
    sections: {
      overview: { body: ['A generator that turns structured profile data into a portfolio site. Workflow, output format, persistence and deployment are listed once verified.'] },
    },
    diagrams: [],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug) ?? null;

export const projectsByRank = () => [...projects].sort((a, b) => a.rank - b.rank);

export const featuredProjects = () => projectsByRank().filter((p) => p.featured);

/** Display name: never leaks a client name unless explicitly approved. */
export const displayClient = (p) => (p.clientNamePublic && p.clientName ? p.clientName : p.publicDescriptor);

export const SECTION_ORDER = [
  ['overview', 'Overview'],
  ['problem', 'Problem'],
  ['context', 'Context'],
  ['scope', 'Scope'],
  ['contribution', 'My contribution'],
  ['features', 'Features'],
  ['architecture', 'Architecture'],
  ['frontend', 'Frontend'],
  ['backend', 'Backend'],
  ['dataModel', 'Data model'],
  ['api', 'API'],
  ['auth', 'Auth & permissions'],
  ['businessLogic', 'Business logic'],
  ['edgeCases', 'Edge cases'],
  ['testing', 'Testing'],
  ['deployment', 'Deployment'],
  ['challenges', 'Challenges'],
  ['learnings', 'Learnings'],
];
