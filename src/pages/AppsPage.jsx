import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Apple, Layers, Radio } from 'lucide-react';
import { apps, APP_CATEGORIES } from '@/content/apps';
import { site } from '@/content/site.config';
import { AppCard } from '@/components/products/ProductCards';
import { FounderChip } from '@/components/brand/Founder';
import { cn } from '@/lib/utils';

export function AppsPage() {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? apps : apps.filter((a) => a.category === cat)), [cat]);
  const counts = useMemo(() => Object.fromEntries(APP_CATEGORIES.map((c) => [c.id, apps.filter((a) => a.category === c.id).length])), []);
  const panels = apps.reduce((n, a) => n + a.panels.length, 0);

  return (
    <>
      <Helmet>
        <title>{`Mobile Apps · ${apps.length} Android & iOS products | ${site.name}`}</title>
        <meta name="description" content={`${apps.length} Android and iOS apps by ${site.name}: taxi, porter, quick commerce, food, services, payments, education and business apps.`} />
      </Helmet>

      <section className="stage border-b border-black/20">
        <div className="stage-grid absolute inset-0 -z-[1]" />
        <div className="shell pt-16 sm:pt-24 pb-12 sm:pb-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/80">
              <Radio className="w-3.5 h-3.5 text-[#F97316]" /> Every screen below is a live demo
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-white">
              {apps.length} mobile apps.
              <span className="block font-serif italic font-normal text-[#F9B27C]">Android and iOS.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
              Taxi, porter, 10-minute grocery, food, home services, payments, education and field-sales apps. Each one comes with the apps your
              partners use and an admin panel to run the business. Pick a category, watch the screens play, open any app for the full flow.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <FounderChip tone="dark" />
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
            {[
              [Smartphone, apps.length, 'apps in this portfolio'],
              [Layers, panels, 'user, partner and admin panels'],
              [Apple, '2', 'platforms: Android and iOS'],
              [Radio, APP_CATEGORIES.length, 'industries'],
            ].map(([I, v, l]) => (
              <div key={l} className="stage-card rounded-2xl px-4 py-3">
                <I className="w-4 h-4 text-[#F9B27C]" />
                <div className="text-2xl font-display font-semibold text-white mt-1.5 tabular-nums">{v}</div>
                <div className="text-[11px] text-white/55 leading-snug">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-[var(--nav-h)] z-30 bg-bg/85 backdrop-blur-xl border-b border-line">
        <div className="shell py-3 flex gap-2 overflow-x-auto scrollbar-none" role="tablist" aria-label="Filter apps by category">
          {[{ id: 'all', label: 'All apps', g1: '#121110' }, ...APP_CATEGORIES].map((c) => {
            const on = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setCat(c.id)}
                className={cn('relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors', on ? 'text-white border-transparent' : 'text-muted bg-surface-1 border-line hover:text-ink')}
              >
                {on && <motion.span layoutId="apps-cat" className="absolute inset-0 rounded-full -z-0" style={{ background: c.id === 'all' ? '#121110' : `linear-gradient(120deg, ${c.g1}, ${c.g2})` }} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{c.label}</span>
                <span className={cn('relative ml-1.5 tabular-nums', on ? 'text-white/70' : 'text-faint')}>{c.id === 'all' ? apps.length : counts[c.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="shell">
          <AnimatePresence mode="popLayout">
            <motion.div key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {list.map((a, i) => <AppCard key={a.slug} app={a} index={i} />)}
            </motion.div>
          </AnimatePresence>
          <p className="mt-10 text-xs font-mono text-faint text-center max-w-2xl mx-auto">
            Demo screens use sample data. Client names, logos and live data are not shown. Every product is presented under the Nexford name.
          </p>
        </div>
      </section>
    </>
  );
}
