// Company registration details and government documents for the /company page.
//
// HOW TO ADD YOUR REAL DOCUMENTS
// 1. Put the scanned file (PDF, JPG or PNG) in  public/legal/  e.g. public/legal/udyam.pdf
// 2. In the matching entry below set:  file: '/legal/udyam.pdf'
//    and fill in `number` and `issued` exactly as printed on the certificate.
// 3. Delete any entry you do not have. Never publish a number you cannot back with a document.
// 4. Before going live, set showPending to false so empty slots are hidden.
//
// For privacy you may mask part of a number (e.g. PAN: ABCDE••••F). Do not publish
// Aadhaar numbers or personal PAN cards on a public website.

export const showPending = true;

export const companyDetails = [
  { label: 'Trade name', value: 'Nexford Digital' },
  { label: 'Founder & Director', value: 'Vazahat Qureshi' },
  { label: 'Legal entity type', value: null, hint: 'e.g. Proprietorship / LLP / Private Limited' },
  { label: 'Registered address', value: null, hint: 'As printed on GST or incorporation certificate' },
  { label: 'GSTIN', value: null, hint: '15-character GST number' },
  { label: 'Udyam (MSME) number', value: null, hint: 'UDYAM-MP-XX-XXXXXXX' },
  { label: 'CIN / LLPIN', value: null, hint: 'Only for companies and LLPs' },
  { label: 'Head office', value: 'Indore, Madhya Pradesh, India' },
];

export const documents = [
  {
    id: 'udyam',
    title: 'Udyam (MSME) Registration Certificate',
    issuer: 'Ministry of Micro, Small & Medium Enterprises, Government of India',
    plain: 'Confirms the business is registered as a micro, small or medium enterprise in India.',
    number: null,
    issued: null,
    file: null,
  },
  {
    id: 'gst',
    title: 'GST Registration Certificate',
    issuer: 'Goods and Services Tax Network (GSTN), Government of India',
    plain: 'Shows the business is registered to charge and file GST on its invoices.',
    number: null,
    issued: null,
    file: null,
  },
  {
    id: 'incorporation',
    title: 'Certificate of Incorporation / Registration',
    issuer: 'Ministry of Corporate Affairs (or the relevant registering authority)',
    plain: 'The legal birth certificate of the business entity.',
    number: null,
    issued: null,
    file: null,
  },
  {
    id: 'shop-act',
    title: 'Shop & Establishment Registration',
    issuer: 'Labour Department, Government of Madhya Pradesh',
    plain: 'Local registration for operating an office in the state.',
    number: null,
    issued: null,
    file: null,
  },
  {
    id: 'startup-india',
    title: 'Startup India (DPIIT) Recognition',
    issuer: 'DPIIT, Ministry of Commerce & Industry, Government of India',
    plain: 'Recognition as a startup under the Government of India programme.',
    number: null,
    issued: null,
    file: null,
  },
  {
    id: 'trademark',
    title: 'Trademark Application / Registration',
    issuer: 'Office of the Controller General of Patents, Designs & Trade Marks',
    plain: 'Protection for the Nexford name and logo.',
    number: null,
    issued: null,
    file: null,
  },
];

// Plain-language engagement terms. Edit to match the agreement you actually sign with clients.
export const engagementTerms = [
  { title: 'NDA before details', body: 'We sign a non-disclosure agreement before you share your idea, data or documents.' },
  { title: 'You own the code', body: 'Source code, designs and store listings transfer to you once the agreed payments are complete.' },
  { title: 'Milestone payments', body: 'Work is split into milestones. You pay for a milestone after you have seen it working in a demo.' },
  { title: 'Written scope and quote', body: 'Every project starts with a written scope, timeline and fixed quote, so there are no surprise bills.' },
  { title: 'Support after launch', body: 'A support window after launch for bug fixes, with optional monthly maintenance plans.' },
  { title: 'Data handled with care', body: 'Production credentials and customer data stay in your accounts. Access is removed when the project ends.' },
];

export const clientRegions = [
  {
    id: 'local',
    title: 'Local businesses',
    where: 'Indore and Madhya Pradesh',
    points: ['Meet in person for discovery and handover', 'Hindi or English, whichever you prefer', 'GST invoices and UPI / bank payments', 'Shops, clinics, schools, restaurants, factories'],
  },
  {
    id: 'india',
    title: 'Pan-India brands',
    where: 'Every state, remote-first',
    points: ['Video calls and shared weekly demos', 'Multi-city, multi-language and multi-branch setups', 'Razorpay, UPI, Indian maps and SMS gateways', 'Startups, distributors, D2C brands, institutes'],
  },
  {
    id: 'global',
    title: 'International clients',
    where: 'Any country, fully remote',
    points: ['Overlap hours for your time zone', 'Quotes and invoices in USD, GBP, EUR or AED', 'Stripe / PayPal and global payment gateways', 'Clear English documentation and handover'],
  },
];
