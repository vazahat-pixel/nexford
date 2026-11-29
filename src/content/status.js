// Status vocabulary shared by projects, modules and systems.
// Anything not listed here (including TODO_CONFIRM) renders as "Status pending".

export const STATUS = {
  live: { label: 'Live', tone: 'success', description: 'Publicly reachable, with a demo or production URL.' },
  implemented: { label: 'Implemented', tone: 'accent', description: 'Built and working; candidate-reported until a repo, demo or screenshots are attached.' },
  prototype: { label: 'Prototype', tone: 'ice', description: 'Working proof of concept, not production-hardened.' },
  'in-development': { label: 'In development', tone: 'warning', description: 'Actively being built; parts may be incomplete.' },
  planned: { label: 'Planned', tone: 'outline', description: 'Designed or scoped, not built yet.' },
};

export const PENDING = { label: 'Status pending', tone: 'pending', description: 'Status not yet confirmed; nothing is claimed.' };

export const STATUS_ORDER = ['live', 'implemented', 'prototype', 'in-development', 'planned'];

export const statusMeta = (status) => STATUS[status] ?? PENDING;

export const isKnownStatus = (status) => Object.prototype.hasOwnProperty.call(STATUS, status);
