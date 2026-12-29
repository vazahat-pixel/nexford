import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Smartphone, Apple, Layers, Radio } from 'lucide-react';
import { apps, APP_CATEGORIES } from '@/content/apps';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { AppCard } from '@/components/products/ProductCards';
import { FounderChip } from '@/components/brand/Founder';
import { Hl, FilterBar, StatSticker } from '@/components/ui/Pop';

export function AppsPage() {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? apps : apps.filter((a) => a.category === cat)), [cat]);
  const filters = useMemo(
    () => [
      { id: 'all', label: 'All apps', count: apps.length },
      ...APP_CATEGORIES.map((c) => ({ id: c.id, label: c.label, color: c.g1, count: apps.filter((a) => a.category === c.id).length })),
    ],
    [],
  );
  const panels = apps.reduce((n, a) => n + a.panels.length, 0);

  return (
    <>
      <Helmet>
        <title>{`Mobile Apps · ${apps.length} Android & iOS products | ${site.name}`}</title>
        <meta name="description" content={`${apps.length} Android and iOS apps by ${site.name}: taxi, porter, quick commerce, food, services, payments, education and business apps.`} />
      </Helmet>

      <section className="relative overflow-hidden bg-sun-soft border-b-2 border-plum">
        <div className="dots absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-accent border-2 border-plum bob-slow hidden md:block" aria-hidden="true" />
        <div className="shell relative pt-8 sm:pt-12 pb-8 sm:pb-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-plum shadow-pop-sm text-[12px] font-jakarta font-bold text-ink">
              <Radio className="w-3.5 h-3.5 text-accent" /> Every screen below is a live demo
            </span>
            <h1 className="font-display text-[2.1rem] sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight leading-[1.08] text-ink">
              {apps.length} mobile apps.
              <span className="block mt-1"><Hl delay={0.3}>Android and iOS.</Hl></span>
            </h1>
            <p className="text-[15px] sm:text-base text-muted leading-relaxed max-w-2xl">
              Taxi, porter, 10-minute grocery, food, services, payments, education and field-sales apps, each with a partner app and an admin panel.
              Every screen below is a live clip. Tap any app for the full flow.
            </p>
            <FounderChip />
          </motion.div>

          <div className="lg:col-span-5">
            <Model3D name="phone" className="h-44 sm:h-56 lg:h-64" />
            <div className="grid grid-cols-2 gap-3">
            <StatSticker icon={Smartphone} value={apps.length} label="mobile apps" className="bg-white" />
            <StatSticker icon={Layers} value={panels} label="connected panels" className="bg-mint-soft" tilt />
            <StatSticker icon={Apple} value="2" label="Android + iOS" className="bg-lilac" />
            <StatSticker icon={Radio} value={APP_CATEGORIES.length} label="industries" className="bg-peach" />
            </div>
          </div>
        </div>
      </section>

      <FilterBar items={filters} value={cat} onChange={setCat} label="Filter apps by category" />

      <section className="py-6 sm:py-8">
        <div className="shell">
          <div key={cat} className="fade-in grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {list.map((a, i) => <AppCard key={a.slug} app={a} index={i} />)}
          </div>
          <p className="mt-8 text-xs font-mono text-faint text-center max-w-2xl mx-auto">
            Demo screens use sample data. Client names, logos and live data are not shown. Every product is presented under the Nexford name.
          </p>
        </div>
      </section>
    </>
  );
}
