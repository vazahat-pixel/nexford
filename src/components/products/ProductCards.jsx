import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Smartphone, Apple, Monitor } from 'lucide-react';
import { PhoneDemo, WebDemo } from '@/components/demo/ProductDemo';
import { categoryById } from '@/content/apps';
import { cn } from '@/lib/utils';

function PlatformBadges({ platforms }) {
  return (
    <span className="flex items-center gap-1.5 text-[10.5px] font-mono text-faint">
      {platforms.includes('Android') && <span className="inline-flex items-center gap-1"><Smartphone className="w-3 h-3" />Android</span>}
      {platforms.includes('iOS') && <span className="inline-flex items-center gap-1"><Apple className="w-3 h-3" />iOS</span>}
    </span>
  );
}

export function AppCard({ app, index = 0 }) {
  const cat = categoryById(app.category);
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-[26px] bg-surface-1 border border-line overflow-hidden hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(18,17,16,0.35)] transition-all duration-500"
      style={{ '--g1': app.g1, '--g2': app.g2 }}
    >
      <div className="stage px-8 pt-8 pb-5">
        <div className="grade-glow absolute inset-0 -z-[1] opacity-90 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/55 z-10">
          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10">{cat?.label}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="mt-4 transition-transform duration-500 group-hover:-translate-y-1">
          <PhoneDemo app={app} initial={index % 4} ms={3200 + (index % 3) * 300} />
        </div>
      </div>
      <div className="p-5 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-ink tracking-tight truncate">{app.name}</h3>
            <p className="text-sm text-muted leading-snug">{app.tagline}</p>
          </div>
          <Link
            to={`/apps/${app.slug}`}
            className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:rotate-45"
            style={{ background: `linear-gradient(135deg, ${app.g1}, ${app.g2})` }}
            aria-label={`Open ${app.name}`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex items-center justify-between pt-1">
          <PlatformBadges platforms={app.platforms} />
          <span className="text-[10.5px] font-mono text-faint">{app.panels.length} panels</span>
        </div>
      </div>
      <Link to={`/apps/${app.slug}`} className="absolute inset-0 z-0" aria-hidden="true" tabIndex={-1} />
    </motion.article>
  );
}

export function SoftwareCard({ item, index = 0, large = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={cn('group relative rounded-[26px] bg-surface-1 border border-line overflow-hidden hover:border-line-strong hover:shadow-[0_30px_60px_-30px_rgba(18,17,16,0.35)] transition-all duration-500')}
      style={{ '--g1': item.g1, '--g2': item.g2 }}
    >
      <div className={cn('stage', large ? 'p-8 sm:p-10' : 'p-6 sm:p-7')}>
        <div className="grade-glow absolute inset-0 -z-[1] opacity-80" />
        <WebDemo app={item} initial={index % 4} ms={4200 + (index % 3) * 300} />
      </div>
      <div className="p-5 flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 text-[10.5px] font-mono text-faint"><Monitor className="w-3 h-3" />{item.users}</div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-ink tracking-tight">{item.name}</h3>
          <p className="text-sm text-muted leading-snug">{item.tagline}</p>
        </div>
        <Link
          to={`/software/${item.slug}`}
          className="relative z-10 shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform group-hover:rotate-45"
          style={{ background: `linear-gradient(135deg, ${item.g1}, ${item.g2})` }}
          aria-label={`Open ${item.name}`}
        >
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
