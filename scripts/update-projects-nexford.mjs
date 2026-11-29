import fs from 'node:fs';

let content = fs.readFileSync('./src/content/projects.js', 'utf8');

const map = [
  ['name: \'Billing ERP\'', 'name: \'Nexford Billing ERP\''],
  ['name: \'Mithilakart\'', 'name: \'Nexford EdTech LMS & Classroom\''],
  ['slug: \'mithilakart\'', 'slug: \'nexford-edtech\''],
  ['name: \'Quick-Commerce Marketplace\'', 'name: \'Nexford Quick Commerce\''],
  ['name: \'Seafood ERP\'', 'name: \'Nexford Seafood & Cold-Chain ERP\''],
  ['name: \'RYDOX\'', 'name: \'Nexford Super-App & Mobility\''],
  ['name: \'Dealer Inventory ERP\'', 'name: \'Nexford Dealer Inventory ERP\''],
  ['name: \'Static Site → CMS Conversion\'', 'name: \'Nexford Headless CMS Platform\''],
  ['name: \'Fisheries Procurement Management\'', 'name: \'Nexford Fisheries Procurement\''],
  ['name: \'React Property Listings\'', 'name: \'Nexford Property & Real Estate\''],
  ['name: \'Netflix Clone\'', 'name: \'Nexford Media & OTT Streaming\''],
  ['name: \'PromptPilot\'', 'name: \'Nexford PromptPilot AI Engine\''],
  ['name: \'My AI Assistant\'', 'name: \'Nexford AI Enterprise Assistant\''],
  ['name: \'Portfolio Generator\'', 'name: \'Nexford Dynamic SaaS Generator\''],
];

for (const [oldVal, newVal] of map) {
  content = content.replaceAll(oldVal, newVal);
}

// Update image cover sources
content = content.replace(/(slug:\s*'billing-erp'[\s\S]*?cover:\s*\{[\s\S]*?src:\s*)null/, '$1\'/assets/projects/nexford-billing-erp.jpg\'');
content = content.replace(/(slug:\s*'quick-commerce'[\s\S]*?cover:\s*\{[\s\S]*?src:\s*)null/, '$1\'/assets/projects/nexford-quick-commerce.jpg\'');
content = content.replace(/(slug:\s*'rydox'[\s\S]*?cover:\s*\{[\s\S]*?src:\s*)null/, '$1\'/assets/projects/nexford-mobility.jpg\'');
content = content.replace(/(slug:\s*'seafood-erp'[\s\S]*?cover:\s*\{[\s\S]*?src:\s*)null/, '$1\'/assets/projects/nexford-fisheries-erp.jpg\'');
content = content.replace(/(slug:\s*'nexford-edtech'[\s\S]*?cover:\s*\{[\s\S]*?src:\s*)null/, '$1\'/assets/projects/nexford-edtech.jpg\'');

fs.writeFileSync('./src/content/projects.js', content, 'utf8');
console.log('✅ Updated src/content/projects.js with Nexford branding and image assets!');

