// Truth rules validation script for projects.js and site.config.js
import { projects } from '../src/content/projects.js';
import { site, routes } from '../src/content/site.config.js';
import { isKnownStatus, STATUS_ORDER } from '../src/content/status.js';

console.log('🔍 Validating content catalog and truth rules...');

let errors = 0;
let warnings = 0;

// Validate projects catalog
if (!Array.isArray(projects) || projects.length === 0) {
  console.error('❌ Error: projects catalog is empty or not an array');
  errors++;
} else {
  console.log(`✓ Loaded ${projects.length} cataloged projects`);
}

const slugs = new Set();

projects.forEach((p, idx) => {
  // Check slug uniqueness
  if (!p.slug) {
    console.error(`❌ Project #${idx + 1} is missing a slug`);
    errors++;
  } else if (slugs.has(p.slug)) {
    console.error(`❌ Duplicate project slug: "${p.slug}"`);
    errors++;
  } else {
    slugs.add(p.slug);
  }

  // Check required fields
  if (!p.name) {
    console.error(`❌ Project "${p.slug || idx}" is missing a name`);
    errors++;
  }

  // Check status
  if (!isKnownStatus(p.status) && p.status !== 'TODO_CONFIRM') {
    console.warn(`⚠️ Warning: Project "${p.slug}" has unconfirmed status: "${p.status}"`);
    warnings++;
  }

  // Check truth rule: nothing is 'live' without links.demo
  if (p.status === 'live' && !p.links?.demo) {
    console.error(`❌ Truth Violation: Project "${p.slug}" is marked 'live' but has no links.demo`);
    errors++;
  }

  // Check clientName confidentiality
  if (p.clientName && !p.clientNamePublic) {
    console.warn(`ℹ️ Notice: Project "${p.slug}" clientName is confidential (clientNamePublic === false)`);
  }

  // Check modules
  if (p.modules) {
    p.modules.forEach((mod) => {
      if (!isKnownStatus(mod.status) && mod.status !== 'TODO_CONFIRM') {
        warnings++;
      }
    });
  }
});

// Validate site config
if (!site.name || !site.role) {
  console.error('❌ Error: site.name or site.role is missing');
  errors++;
}

// Validate routes
if (!Array.isArray(routes) || routes.length === 0) {
  console.error('❌ Error: routes array is empty');
  errors++;
} else {
  console.log(`✓ Loaded ${routes.length} defined routes`);
}

console.log(`\nValidation complete: ${errors} errors, ${warnings} warnings.`);

if (errors > 0) {
  process.exit(1);
} else {
  console.log('✅ Content validation passed successfully!\n');
  process.exit(0);
}

