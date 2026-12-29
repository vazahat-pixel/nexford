import React, { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Monitor, Database, Globe2, Radio } from 'lucide-react';
import { software, SOFTWARE_CATEGORIES } from '@/content/software';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { SoftwareCard } from '@/components/products/ProductCards';
import { FounderChip } from '@/components/brand/Founder';
import { Hl, FilterBar, StatSticker } from '@/components/ui/Pop';

export function SoftwarePage() {
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? software : software.filter((s) => s.category === cat)), [cat]);
  const filters = useMemo(
    () => [
      { id: 'all', label: 'All systems', count: software.length },
      ...SOFTWARE_CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: software.filter((s) => s.category === c.id).length })),
    ],
    [],
  );

  return (
    <>
      <Helmet>
        <title>{`Websites & Software · ERP, CRM, admin panels | ${site.name}`}</title>
        <meta name="description" content="Billing ERPs, CRMs, admin and dispatch panels, e-commerce sites, LMS, HRMS and business websites built by Nexford Digital." />
      </Helmet>

      <section className="relative overflow-hidden bg-lilac border-b-2 border-plum">
        <div className="dots absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="absolute -right-10 -top-14 w-44 h-44 rounded-[36px] bg-grape border-2 border-plum rotate-12 bob-slow hidden md:block" aria-hidden="true" />
        <div className="shell relative pt-8 sm:pt-12 pb-8 sm:pb-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-plum shadow-pop-sm text-[12px] font-jakarta font-bold text-ink">
              <Radio className="w-3.5 h-3.5 text-grape" /> Live desktop demos with sample data
            </span>
            <h1 className="font-display text-[2.1rem] sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight leading-[1.08] text-ink">
              Websites & software
              <span className="block mt-1">that run <Hl delay={0.3} color="rgb(var(--sun-rgb))">the back office.</Hl></span>
            </h1>
            <p className="text-[15px] sm:text-base text-muted leading-relaxed max-w-2xl">
              GST billing ERPs, dealer and warehouse systems, CRMs, admin panels, online stores, learning platforms, HR and school software, and
              business websites. Every screen below is a live clip.
            </p>
            <FounderChip />
          </motion.div>
          <div className="lg:col-span-5">
            <Model3D name="laptop" className="h-44 sm:h-56 lg:h-64" />
            <div className="grid grid-cols-3 gap-3">
            <StatSticker icon={Monitor} value={software.length} label="web systems" className="bg-white" />
            <StatSticker icon={Database} value={SOFTWARE_CATEGORIES.length} label="categories" className="bg-sun-soft" tilt />
            <StatSticker icon={Globe2} value="3" label="markets" className="bg-mint-soft" />
            </div>
          </div>
        </div>
      </section>

      <FilterBar items={filters} value={cat} onChange={setCat} label="Filter software by category" />

      <section className="py-6 sm:py-8">
        <div className="shell">
          <div key={cat} className="fade-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {list.map((s, i) => <SoftwareCard key={s.slug} item={s} index={i} />)}
          </div>
          <p className="mt-8 text-xs font-mono text-faint text-center max-w-2xl mx-auto">
            Demo screens use sample data. Company names, GST numbers and figures shown are illustrative. Every product is presented under the Nexford name.
          </p>
        </div>
      </section>
    </>
  );
}
