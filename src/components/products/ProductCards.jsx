import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { PhoneDemo, WebDemo } from '@/components/demo/ProductDemo';
import { categoryById } from '@/content/apps';

// Sticker card: plum outline, hard shadow, lifts on hover. The entrance only fades
// opacity so framer-motion never writes an inline transform that would block the hover lift.
const cardClass = 'group relative rounded-[18px] bg-white pop pop-hover overflow-hidden';
const tint = (g1) => ({ background: `color-mix(in srgb, ${g1} 17%, #FFF8EE)` });

function Arrow({ g1 }) {
  return (
    <span
      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white border-2 border-plum transition-transform duration-300 group-hover:rotate-45"
      style={{ background: g1 }}
      aria-hidden="true"
    >
      <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
    </span>
  );
}

/** Compact app tile: a small live phone, name and one-line tagline. The whole tile opens the app page. */
export function AppCard({ app, index = 0 }) {
  const cat = categoryById(app.category);
  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, delay: (index % 5) * 0.04 }}
      className={cardClass}
      data-ripple
    >
      <div className="relative px-3 pt-9 pb-3 border-b-2 border-plum" style={tint(app.g1)}>
        <div className="dots absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
          <span className="px-2 py-0.5 rounded-full bg-white border-2 border-plum text-[9.5px] font-jakarta font-extrabold text-ink truncate">{cat?.label}</span>
          <span className="text-[10px] font-jakarta font-extrabold text-ink/60 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="relative">
          <PhoneDemo app={app} tone="light" initial={index % 4} ms={3200 + (index % 3) * 300} className="max-w-[160px] mx-auto" captionClassName="mt-2.5" />
        </div>
      </div>
      <div className="px-3.5 py-2.5 flex items-center gap-2.5">
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-jakarta font-extrabold text-ink tracking-tight truncate">{app.name}</h3>
          <p className="text-[12px] text-muted truncate">{app.tagline}</p>
        </div>
        <Arrow g1={app.g1} />
      </div>
      <Link to={`/apps/${app.slug}`} className="absolute inset-0 z-20" aria-label={`Open ${app.name}: ${app.tagline}`} />
    </motion.article>
  );
}

/** Compact software tile: a live browser demo, audience, name and tagline. */
export function SoftwareCard({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
      className={cardClass}
      data-ripple
    >
      <div className="relative p-3 sm:p-4 border-b-2 border-plum" style={tint(item.g1)}>
        <div className="dots absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative">
          <WebDemo app={item} tone="light" initial={index % 4} ms={4200 + (index % 3) * 300} captionClassName="mt-2.5" />
        </div>
      </div>
      <div className="px-4 py-3 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-faint truncate"><Monitor className="w-3 h-3 shrink-0" />{item.users}</div>
          <h3 className="text-[15px] font-jakarta font-extrabold text-ink tracking-tight truncate">{item.name}</h3>
          <p className="text-[12.5px] text-muted truncate">{item.tagline}</p>
        </div>
        <Arrow g1={item.g1} />
      </div>
      <Link to={`/software/${item.slug}`} className="absolute inset-0 z-20" aria-label={`Open ${item.name}: ${item.tagline}`} />
    </motion.article>
  );
}
