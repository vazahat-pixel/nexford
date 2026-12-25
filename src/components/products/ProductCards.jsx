import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { PhoneDemo, WebDemo } from '@/components/demo/ProductDemo';
import { categoryById } from '@/content/apps';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1];
const cardClass =
  'group relative rounded-[18px] bg-surface-1 border border-line overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_18px_36px_-22px_rgba(18,17,16,0.45)]';

function Arrow({ g1, g2 }) {
  return (
    <span
      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-45"
      style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
      aria-hidden="true"
    >
      <ArrowUpRight className="w-3.5 h-3.5" />
    </span>
  );
}

/** Compact app tile: a small live phone, name and one-line tagline. The whole tile opens the app page. */
export function AppCard({ app, index = 0 }) {
  const cat = categoryById(app.category);
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.04, ease }}
      className={cardClass}
      style={{ '--g1': app.g1, '--g2': app.g2 }}
      data-ripple
    >
      <div className="stage px-3 pt-8 pb-3">
        <div className="grade-glow absolute inset-0 -z-[1] opacity-90" />
        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[9.5px] font-mono text-white/55 z-10">
          <span className="px-1.5 py-0.5 rounded-full bg-white/10 border border-white/10 truncate">{cat?.label}</span>
          <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <PhoneDemo app={app} initial={index % 4} ms={3200 + (index % 3) * 300} className="max-w-[160px] mx-auto" captionClassName="mt-2.5" />
      </div>
      <div className="px-3.5 py-2.5 flex items-center gap-2.5">
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-semibold text-ink tracking-tight truncate">{app.name}</h3>
          <p className="text-[12px] text-muted truncate">{app.tagline}</p>
        </div>
        <Arrow g1={app.g1} g2={app.g2} />
      </div>
      <Link to={`/apps/${app.slug}`} className="absolute inset-0 z-20" aria-label={`Open ${app.name}: ${app.tagline}`} />
    </motion.article>
  );
}

/** Compact software tile: a live browser demo, audience, name and tagline. */
export function SoftwareCard({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05, ease }}
      className={cardClass}
      style={{ '--g1': item.g1, '--g2': item.g2 }}
      data-ripple
    >
      <div className="stage p-3 sm:p-4">
        <div className="grade-glow absolute inset-0 -z-[1] opacity-80" />
        <WebDemo app={item} initial={index % 4} ms={4200 + (index % 3) * 300} captionClassName="mt-2.5" />
      </div>
      <div className={cn('px-4 py-3 flex items-center gap-3')}>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-faint truncate"><Monitor className="w-3 h-3 shrink-0" />{item.users}</div>
          <h3 className="text-[15px] font-semibold text-ink tracking-tight truncate">{item.name}</h3>
          <p className="text-[12.5px] text-muted truncate">{item.tagline}</p>
        </div>
        <Arrow g1={item.g1} g2={item.g2} />
      </div>
      <Link to={`/software/${item.slug}`} className="absolute inset-0 z-20" aria-label={`Open ${item.name}: ${item.tagline}`} />
    </motion.article>
  );
}
