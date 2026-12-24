import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Smartphone, Apple, Monitor, Pause, Play, Users, LayoutDashboard, Truck } from 'lucide-react';
import { apps, appBySlug, categoryById } from '@/content/apps';
import { software, softwareBySlug, SOFTWARE_CATEGORIES } from '@/content/software';
import { founder, site } from '@/content/site.config';
import { PhoneDemo, WebDemo, useClip } from '@/components/demo/ProductDemo';
import { AppCard, SoftwareCard } from '@/components/products/ProductCards';
import { FounderChip, FounderMonogram, whatsappLink } from '@/components/brand/Founder';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { cn } from '@/lib/utils';

const PANEL_ICONS = [Smartphone, Truck, LayoutDashboard, Users];

function Chapters({ product, clip }) {
  return (
    <div className="space-y-2">
      {product.steps.map((s, i) => {
        const on = i === clip.step;
        return (
          <button
            key={s}
            type="button"
            onClick={() => {
              clip.setStep(i);
              clip.setPaused(true);
            }}
            className={cn('w-full text-left flex items-center gap-3 rounded-2xl px-4 py-3 border transition-all', on ? 'bg-white/10 border-white/25' : 'border-white/5 hover:bg-white/5')}
          >
            <span className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shrink-0" style={on ? { background: `linear-gradient(135deg, ${product.g1}, ${product.g2})`, color: '#fff' } : { background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={cn('text-sm font-semibold', on ? 'text-white' : 'text-white/60')}>{s}</span>
            {on && <motion.span layoutId="chapter-dot" className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: product.g1 }} />}
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => clip.setPaused((p) => !p)}
        className="mt-2 inline-flex items-center gap-2 text-xs font-mono text-white/60 hover:text-white"
      >
        {clip.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        {clip.paused ? 'Play clip' : 'Pause clip'}
      </button>
    </div>
  );
}

export function ProductPage({ kind }) {
  const { slug } = useParams();
  const isWeb = kind === 'web';
  const product = isWeb ? softwareBySlug(slug) : appBySlug(slug);
  const clip = useClip(product?.steps.length || 4, isWeb ? 4600 : 3600);

  if (!product) return <NotFoundPage />;

  const catLabel = isWeb ? SOFTWARE_CATEGORIES.find((c) => c.id === product.category)?.label : categoryById(product.category)?.label;
  const pool = isWeb ? software : apps;
  const related = pool.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, isWeb ? 2 : 3);
  const fallback = related.length ? related : pool.filter((p) => p.slug !== product.slug).slice(0, isWeb ? 2 : 3);
  const ask = whatsappLink(`Hi ${founder.name.split(' ')[0]}, I saw ${product.name} on the Nexford portfolio. I want something similar for my business.`);
  const listPath = isWeb ? '/software' : '/apps';

  return (
    <>
      <Helmet>
        <title>{`${product.name}: ${product.tagline} | ${site.name}`}</title>
        <meta name="description" content={product.summary} />
      </Helmet>

      <section className="stage border-b border-black/20" style={{ '--g1': product.g1, '--g2': product.g2 }}>
        <div className="grade-glow absolute inset-0 -z-[1] opacity-60" />
        <div className="stage-grid absolute inset-0 -z-[1]" />
        <div className="shell pt-8 pb-14 sm:pb-20">
          <Link to={listPath} className="inline-flex items-center gap-2 text-xs font-mono text-white/60 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> All {isWeb ? 'software' : 'mobile apps'}
          </Link>

          <div className={cn('mt-8 grid gap-10 lg:gap-14 items-center', isWeb ? 'lg:grid-cols-1' : 'lg:grid-cols-12')}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className={cn('space-y-6', isWeb ? 'max-w-3xl' : 'lg:col-span-5')}>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/80">{catLabel}</span>
                {isWeb ? (
                  <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 inline-flex items-center gap-1"><Monitor className="w-3 h-3" />Web · cloud</span>
                ) : (
                  <>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 inline-flex items-center gap-1"><Smartphone className="w-3 h-3" />Android</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 inline-flex items-center gap-1"><Apple className="w-3 h-3" />iOS</span>
                  </>
                )}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.02] grade-text">{product.name}</h1>
              <p className="text-xl sm:text-2xl text-white font-medium leading-snug">{product.tagline}</p>
              <p className="text-base text-white/65 leading-relaxed">{product.summary}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={ask} target="_blank" rel="noreferrer" className="btn-tactile btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-lg" style={{ background: `linear-gradient(120deg, ${product.g1}, ${product.g2})` }}>
                  <MessageCircle className="w-4 h-4" /> Get {isWeb ? 'a system' : 'an app'} like this
                </a>
                <Link to="/contact" className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold">
                  Request a quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <FounderChip tone="dark" />
            </motion.div>

            {isWeb ? (
              <div ref={clip.ref} className="grid lg:grid-cols-[1fr_260px] gap-8 items-start">
                <WebDemo app={product} clip={clip} />
                <Chapters product={product} clip={clip} />
              </div>
            ) : (
              <div ref={clip.ref} className="lg:col-span-7 grid sm:grid-cols-[minmax(0,340px)_1fr] gap-8 items-center">
                <div className="w-full max-w-[340px] mx-auto"><PhoneDemo app={product} clip={clip} /></div>
                <Chapters product={product} clip={clip} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-line">
        <div className="shell grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">What you get</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{isWeb ? 'Who uses it' : `${product.panels.length} connected panels`}</h2>
            <p className="text-muted leading-relaxed">
              {isWeb
                ? `${product.users}. Runs in the browser on desktop and tablet, with role-based access for each team.`
                : 'Every app ships with the other sides of the business: the partner or staff app, and an admin panel to run operations, pricing and payouts.'}
            </p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {(isWeb ? product.users.split(', ') : product.panels).map((p, i) => {
              const I = PANEL_ICONS[i % PANEL_ICONS.length];
              return (
                <motion.div key={p} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="rounded-2xl border border-line bg-surface-1 p-5 flex items-center gap-4 shadow-xs" style={{ '--g1': product.g1 }}>
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: `linear-gradient(135deg, ${product.g1}, ${product.g2})` }}><I className="w-5 h-5" /></span>
                  <span className="font-semibold text-ink">{p}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-line bg-surface-2/50">
        <div className="shell grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">Features</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">Built for daily use</h2>
            <p className="text-muted leading-relaxed">The core features below come standard. Every build is adjusted to your business rules, pricing and language.</p>
            <div className="pt-4">
              <div className="text-xs font-mono text-faint uppercase tracking-wider mb-2">Typical stack</div>
              <div className="flex flex-wrap gap-1.5">
                {product.stack.map((t) => <span key={t} className="px-2.5 py-1 rounded-lg bg-surface-1 border border-line text-xs font-mono text-ink">{t}</span>)}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {product.features.map((f, i) => (
              <motion.div key={f} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-2xl bg-surface-1 border border-line p-4 flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: product.g1 }} />
                <span className="text-sm text-ink leading-snug">{f}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-line">
        <div className="shell">
          <div className="rounded-[28px] border border-line bg-surface-1 p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 shadow-xs">
            <FounderMonogram size={64} />
            <div className="flex-1 space-y-1">
              <div className="font-display text-xl font-semibold text-ink">Scoped, built and delivered under {founder.name}</div>
              <p className="text-sm text-muted">{founder.title}, {site.name}. You talk to the person who designs and reviews the system, from the first call to launch.</p>
            </div>
            <a href={ask} target="_blank" rel="noreferrer" className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-white text-sm font-semibold shrink-0">
              <MessageCircle className="w-4 h-4" /> Talk to {founder.name.split(' ')[0]}
            </a>
          </div>
          <p className="mt-4 text-xs font-mono text-faint">Demo uses sample data. Client names and live data are not shown.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="shell space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink">More {isWeb ? 'software' : 'apps'} like this</h2>
            <Link to={listPath} className="text-sm font-semibold text-accent-text inline-flex items-center gap-1.5">See all <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className={cn('grid gap-6', isWeb ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3')}>
            {fallback.map((p, i) => (isWeb ? <SoftwareCard key={p.slug} item={p} index={i} /> : <AppCard key={p.slug} app={p} index={i} />))}
          </div>
        </div>
      </section>
    </>
  );
}
