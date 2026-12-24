// Single source of truth for Nexford Digital agency facts, routes and configuration.
// Keep this file plain ESM with no imports: Node scripts read it too.

export const TODO = 'TODO_CONFIRM';

export const site = {
  name: 'Nexford Digital',
  shortName: 'Nexford',
  founder: 'Vazahat Qureshi',
  role: 'Mobile App & Software Development Studio',
  tagline: 'Mobile apps, websites and business software',
  eyebrow: 'Nexford Digital · App & software studio · Indore, India',

  positioning:
    'Nexford Digital builds Android and iOS apps, websites and business software for local businesses, pan-India brands and international clients. Founded and led by Vazahat Qureshi.',
  heroStatement: 'Apps and software that run real businesses.',
  support:
    'Taxi and porter apps, 10-minute grocery, food delivery, billing ERPs, CRMs and admin panels. Designed, built, launched and supported by one accountable team.',

  location: {
    country: 'India',
    city: 'Indore',
    timezone: 'Asia/Kolkata',
    tzLabel: 'IST',
  },

  availability: 'Taking new projects for Q1 2027',
  // TODO_CONFIRM: replace with the real business email, phone and WhatsApp number before going live.
  email: 'contact@nexforddigital.com',
  phone: '+91 91799 00000',
  whatsapp: '919179900000',
  linkedin: 'https://linkedin.com/company/nexford-digital',
  github: 'https://github.com/nexford-digital',

  siteUrl: 'https://nexforddigital.com',

  education: {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'BM Institute of Technology',
    city: 'Indore',
    completed: '2025',
  },

  workflowStatement: 'One accountable lead, weekly demos, and code you own.',
};

/** The founder is the face of the studio: shown in the hero, footer, product pages and Company page. */
export const founder = {
  name: 'Vazahat Qureshi',
  initials: 'VQ',
  title: 'Founder & Director',
  // Kept deliberately low-key: shown in small type, never as a headline.
  craft: 'Senior Software Engineer',
  city: 'Indore, India',
  short: 'Founded and led by Vazahat Qureshi',
  bio: [
    'Vazahat Qureshi founded Nexford Digital and runs it end to end: the first call, the scope and quote, the architecture, the build and the support after launch.',
    'Clients deal with him directly. There is no hand-off to an account manager and no outsourcing chain, so decisions are quick and someone senior is always accountable.',
  ],
  handles: [
    'Discovery calls and scope',
    'Fixed quotes and timelines',
    'System design and architecture',
    'Code review on every release',
    'Play Store and App Store launches',
    'Support and scaling after launch',
  ],
  quote: 'Every product we ship has my name on it. That is the promise.',
};

export const coreStack = [
  'React Native',
  'React 18',
  'Vite',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Socket.IO & Redis',
  'BullMQ queues',
  'Firebase FCM',
  'Razorpay & UPI',
  'Google Maps SDK',
  'JWT & role-based access',
  'Cloudinary & S3',
  'Playwright QA',
];

export const navLinks = [
  { to: '/apps', label: 'Mobile Apps' },
  { to: '/software', label: 'Websites & Software' },
  { to: '/projects', label: 'Case Studies' },
  { to: '/company', label: 'Company' },
  { to: '/contact', label: 'Contact' },
];

export const routes = [
  { path: '/', title: 'Home', description: 'Nexford Digital: mobile apps, websites and business software, founded and led by Vazahat Qureshi.' },
  { path: '/apps', title: 'Mobile Apps', description: '40 Android and iOS apps: taxi, porter, quick commerce, food, services, payments, education and more.' },
  { path: '/software', title: 'Websites & Software', description: 'ERPs, CRMs, admin panels, e-commerce sites, LMS and HRMS built by Nexford Digital.' },
  { path: '/projects', title: 'Case Studies', description: 'Detailed case studies of delivered platforms and a directory of custom systems.' },
  { path: '/company', title: 'Company & Legal', description: 'Founder, registration details, government documents and engagement terms.' },
  { path: '/contact', title: 'Contact', description: 'Start a project with Nexford Digital.' },
  { path: '/systems', title: 'Systems Showroom', description: 'Interactive showroom of the architectures we build.' },
  { path: '/architecture', title: 'Architecture', description: 'System design records and data pipelines.' },
  { path: '/about', title: 'About', description: 'Team profile, methodology and technology stack.' },
  { path: '/lab', title: 'UI Lab', description: 'Motion and interface experiments.' },
  { path: '/resume', title: 'Studio Overview', description: 'Printable capability overview.' },
];
