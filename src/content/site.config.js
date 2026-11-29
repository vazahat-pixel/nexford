// Single source of truth for Nexford Digital agency facts, routes and configuration.
// Keep this file plain ESM with no imports: Node scripts read it too.

export const TODO = 'TODO_CONFIRM';

export const site = {
  name: 'Nexford Digital',
  shortName: 'Nexford',
  founder: 'Vazahat Qureshi',
  role: 'Full-Stack Software Engineering & Product Agency',
  tagline: 'Enterprise Full-Stack Software Engineering & Digital Products',
  eyebrow: 'Nexford Digital · Enterprise Systems & Product Engineering Studio',

  positioning:
    'Nexford Digital engineers business-critical enterprise platforms, transactional ERPs, high-throughput commerce engines, and custom multi-panel SaaS architectures.',
  heroStatement: 'We engineer the digital systems that power market leaders.',
  heroAlt: 'Nexford Digital builds high-performance custom enterprise software.',
  support:
    'From GST billing ERPs and real-time mobility platforms to multi-vendor commerce and AI-powered workflows, we architect, build, and deploy mission-critical systems with speed, scale, and uncompromising quality.',

  location: {
    country: 'India',
    city: 'Indore',
    timezone: 'Asia/Kolkata',
    tzLabel: 'IST',
  },

  availability: 'Available for New Enterprise Projects & Dedicated Engagements',
  email: 'contact@nexforddigital.com',
  phone: '+91 91799 00000',
  linkedin: 'https://linkedin.com/company/nexford-digital',
  github: 'https://github.com/nexford-digital',

  siteUrl: 'https://nexforddigital.com',

  stats: {
    customSystemsCount: '50+',
    productionModulesCount: '120+',
    deliverySpeed: '2-4 Weeks MVP',
    reliability: '99.99% Architecture SLA',
  },

  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'BM Institute of Technology',
    city: 'Indore',
    completed: '2025',
  },

  workflowStatement: 'Spec-driven architecture, autonomous AI acceleration, and zero-compromise engineering audit.',
};

export const coreStack = [
  'React 18 / 19',
  'Vite',
  'Tailwind CSS',
  'Node.js (ESM)',
  'Express.js',
  'MongoDB',
  'Mongoose 8',
  'Socket.IO & Redis',
  'BullMQ Queues',
  'REST APIs & Microservices',
  'Razorpay & Payment Gateways',
  'JWT & RBAC Security',
  'Three.js & Canvas',
  'GSAP & Lenis',
  'Cloudinary & S3 Storage',
  'Firebase FCM v1',
  'Playwright Automated QA',
];

export const navLinks = [
  { to: '/projects', label: 'Projects & 50+ Systems' },
  { to: '/systems', label: 'Systems Showroom' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/about', label: 'About Agency' },
  { to: '/lab', label: 'UI Lab' },
  { to: '/contact', label: 'Hire Agency' },
];

export const routes = [
  { path: '/', title: 'Home', description: 'Nexford Digital: Enterprise systems, selected flagship work, and architectural capabilities.' },
  { path: '/projects', title: 'Projects & 50+ Systems', description: 'Searchable flagship case studies and comprehensive directory of 50+ custom enterprise systems.' },
  { path: '/systems', title: 'Systems Showroom', description: 'Interactive showroom of the enterprise architectures we build: ERP, Super-Apps, Dispatch, and Media.' },
  { path: '/architecture', title: 'Architecture & ADRs', description: 'Real system design records, concurrency guards, and data pipelines.' },
  { path: '/about', title: 'About Agency', description: 'Engineering team profile, methodology, and core technology stack.' },
  { path: '/experience', title: 'Experience', description: 'Track record of delivered platforms and business milestones.' },
  { path: '/skills', title: 'Capabilities Matrix', description: 'Comprehensive domain capabilities and engineering frameworks.' },
  { path: '/lab', title: 'UI & 3D Lab', description: 'Tactile experiments: 3D node networks, motion physics, and tactile UI components.' },
  { path: '/resume', title: 'Agency Overview', description: 'High-density printable agency capability overview and track record.' },
  { path: '/contact', title: 'Contact Nexford', description: 'Start an inquiry for custom enterprise software development.' },
];
