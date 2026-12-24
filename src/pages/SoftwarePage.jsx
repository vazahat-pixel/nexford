import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Database, Globe2, Radio } from 'lucide-react';
import { software, SOFTWARE_CATEGORIES } from '@/content/software';
import { site } from '@/content/site.config';
import { SoftwareCard } from '@/components/products/ProductCards';
import { FounderChip } from '@/components/brand/Founder';
import { cn } from '@/lib/utils';

export function SoftwarePage() {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? software : software.filter((s) => s.category === cat)), [cat]);

  return (
    <>
      <Helmet>
        <title>{`Websites & Software · ERP, CRM, admin panels | ${site.name}`}</title>
        <meta name="description" content="Billing ERPs, CRMs, admin and dispatch panels, e-commerce sites, LMS, HRMS and business websites built by Nexford Digital." />
      </Helmet>

      <section className="stage border-b border-black/20">
        <div className="stage-grid absolute inset-0 -z-[1]" />
        <div className="shell pt-16 sm:pt-24 pb-12 sm:pb-16 grid lg:grid-cols-12 gap-10 items-end">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/80">
              <Radio className="w-3.5 h-3.5 text-[#38BDF8]" /> Live desktop demos with sample data
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-white">
              Websites & software
              <span className="block font-serif italic font-normal text-[#7DD3FC]">that run the back office.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
              GST billing ERPs, dealer and warehouse systems, CRMs, multi-service admin panels, online stores, learning platforms, HR and school
              software, and business websites. Built for daily use by real teams.
            </p>
            <FounderChip tone="dark" />
          </motion.div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {[[Monitor, software.length, 'web systems'], [Database, '5', 'categories'], [Globe2, '3', 'markets: local, India, global']].map(([I, v, l]) => (
              <div key={l} className="stage-card rounded-2xl px-4 py-3">
                <I className="w-4 h-4 text-[#7DD3FC]" />
                <div className="text-2xl font-display font-semibold text-white mt-1.5 tabular-nums">{v}</div>
                <div className="text-[11px] text-white/55 leading-snug">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="sticky top-[var(--nav-h)] z-30 bg-bg/85 backdrop-blur-xl border-b border-line">
        <div className="shell py-3 flex gap-2 overflow-x-auto scrollbar-none" role="tablist" aria-label="Filter software by category">
          {[{ id: 'all', label: 'All systems' }, ...SOFTWARE_CATEGORIES].map((c) => {
            const on = cat === c.id;
            const n = c.id === 'all' ? software.length : software.filter((s) => s.category === c.id).length;
            return (
              <button key={c.id} type="button" role="tab" aria-selected={on} onClick={() => setCat(c.id)} className={cn('relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors', on ? 'text-white border-transparent' : 'text-muted bg-surface-1 border-line hover:text-ink')}>
                {on && <motion.span layoutId="sw-cat" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{c.label}</span>
                <span className={cn('relative ml-1.5 tabular-nums', on ? 'text-white/70' : 'text-faint')}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="shell">
          <AnimatePresence mode="popLayout">
            <motion.div key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {list.map((s, i) => <SoftwareCard key={s.slug} item={s} index={i} />)}
            </motion.div>
          </AnimatePresence>
          <p className="mt-10 text-xs font-mono text-faint text-center max-w-2xl mx-auto">
            Demo screens use sample data. Company names, GST numbers and figures shown are illustrative. Every product is presented under the Nexford name.
          </p>
        </div>
      </section>
    </>
  );
}
