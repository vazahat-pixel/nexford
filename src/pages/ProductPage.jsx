import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MessageCircle, Smartphone, Apple, Monitor, Pause, Play, Users, LayoutDashboard, Truck } from 'lucide-react';
import { apps, appBySlug, categoryById } from '@/content/apps';
import { software, softwareBySlug, SOFTWARE_CATEGORIES } from '@/content/software';
import { founder, site } from '@/content/site.config';
import { PhoneDemo, WebDemo, useClip } from '@/components/demo/ProductDemo';
import { AppCard, SoftwareCard } from '@/components/products/ProductCards';
import { FounderChip, FounderMonogram, whatsappLink } from '@/components/brand/Founder';
import { Hl, PopHead } from '@/components/ui/Pop';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { Model3D } from '@/components/three/Model3D';
import { cn } from '@/lib/utils';

const PANEL_ICONS = [Smartphone, Truck, LayoutDashboard, Users];
const PANEL_TINTS = ['bg-sun-soft', 'bg-mint-soft', 'bg-lilac', 'bg-peach'];

function Chapters({ product, clip }) {
  return (
    <div className="space-y-2">
      <div className="text-[11px] font-jakarta font-extrabold uppercase tracking-wider text-ink/60 mb-1">Clip chapters</div>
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
            aria-pressed={on}
            className={cn(
              'w-full text-left flex items-center gap-3 rounded-[14px] px-3.5 py-2.5 border-2 border-plum transition-all duration-150',
              on ? 'bg-white shadow-pop -translate-x-[2px] -translate-y-[2px]' : 'bg-white/60 hover:bg-white',
            )}
          >
            <span
              className="w-7 h-7 rounded-full border-2 border-plum flex items-center justify-center text-[11px] font-jakarta font-extrabold shrink-0"
              style={on ? { background: product.g1, color: '#fff' } : { background: '#fff', color: 'rgb(var(--text-rgb))' }}
            >
              {i + 1}
            </span>
            <span className={cn('text-sm font-jakarta', on ? 'font-extrabold text-ink' : 'font-semibold text-ink/70')}>{s}</span>
            {on && <motion.span layoutId="chapter-dot" className="ml-auto w-2.5 h-2.5 rounded-full border-2 border-plum" style={{ background: product.g1 }} />}
          </button>
        );
      })}
      <button type="button" onClick={() => clip.setPaused((p) => !p)} className="pop-btn pop-btn-white mt-1 px-3 py-1.5 text-xs">
        {clip.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        {clip.paused ? 'Play clip' : 'Pause clip'}
      </button>
    </div>
  );
}

function Tag({ children }) {
  return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border-2 border-plum text-[11px] font-jakarta font-bold text-ink">{children}</span>;
}

const MODEL = { mobility: 'taxi', logistics: 'truck', grocery: 'basket', food: 'burger', shopping: 'parcel', services: 'wrench', health: 'heart', payments: 'coins', education: 'cap', business: 'laptop', travel: 'bed' };

export function ProductPage({ kind }) {
  const { slug } = useParams();
  const isWeb = kind === 'web';
  const product = isWeb ? softwareBySlug(slug) : appBySlug(slug);
  const clip = useClip(product?.steps.length || 4, isWeb ? 4600 : 3600);

  if (!product) return <NotFoundPage />;

  const catLabel = isWeb ? SOFTWARE_CATEGORIES.find((c) => c.id === product.category)?.label : categoryById(product.category)?.label;
  const pool = isWeb ? software : apps;
  const related = pool.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, isWeb ? 3 : 5);
  const fallback = related.length ? related : pool.filter((p) => p.slug !== product.slug).slice(0, isWeb ? 3 : 5);
  const ask = whatsappLink(`Hi ${founder.name.split(' ')[0]}, I saw ${product.name} on the Nexford portfolio. I want something similar for my business.`);
  const listPath = isWeb ? '/software' : '/apps';
  const tint = `color-mix(in srgb, ${product.g1} 16%, #FFF8EE)`;

  return (
    <>
      <Helmet>
        <title>{`${product.name}: ${product.tagline} | ${site.name}`}</title>
        <meta name="description" content={product.summary} />
      </Helmet>

      <section className="relative overflow-hidden border-b-2 border-plum" style={{ background: tint }}>
        <div className="dots absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <span className="bob-slow absolute -right-10 top-16 w-40 h-40 rounded-full border-2 border-plum opacity-90 pointer-events-none hidden md:block" style={{ background: product.g1 }} aria-hidden="true" />
        <span className="bob absolute left-[3%] bottom-10 w-12 h-12 rounded-[12px] border-2 border-plum bg-sun rotate-12 pointer-events-none hidden xl:block" aria-hidden="true" />
        <div className="shell relative pt-5 pb-10 sm:pb-12">
          <Link to={listPath} className="pop-btn pop-btn-white px-3 py-1.5 text-xs">
            <ArrowLeft className="w-3.5 h-3.5" /> All {isWeb ? 'software' : 'mobile apps'}
          </Link>

          <div className={cn('mt-6 grid gap-8 lg:gap-10 items-center', isWeb ? 'lg:grid-cols-1' : 'lg:grid-cols-12')}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className={cn('space-y-4', isWeb ? 'max-w-3xl' : 'lg:col-span-5')}>
              <div className="flex flex-wrap items-center gap-2">
                <Tag><span className="w-2 h-2 rounded-full border border-plum" style={{ background: product.g1 }} />{catLabel}</Tag>
                {isWeb ? (
                  <Tag><Monitor className="w-3 h-3" />Web · cloud</Tag>
                ) : (
                  <>
                    <Tag><Smartphone className="w-3 h-3" />Android</Tag>
                    <Tag><Apple className="w-3 h-3" />iOS</Tag>
                  </>
                )}
              </div>
              <h1 className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight leading-[1.08] text-ink">
                <Hl color="#FFFFFF" delay={0.35} className="whitespace-normal">{product.name}</Hl>
              </h1>
              <p className="text-lg sm:text-xl font-jakarta font-bold text-ink leading-snug">{product.tagline}</p>
              <p className="text-sm sm:text-base text-ink/70 leading-relaxed">{product.summary}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={ask} target="_blank" rel="noreferrer" className="pop-btn pop-btn-orange px-5 py-3 text-sm">
                  <MessageCircle className="w-4 h-4" /> Get {isWeb ? 'a system' : 'an app'} like this
                </a>
                <Link to="/contact" className="pop-btn pop-btn-white px-5 py-3 text-sm">
                  Request a quote <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <FounderChip />
            </motion.div>

            {isWeb ? (
              <div ref={clip.ref} className="grid lg:grid-cols-[1fr_260px] gap-8 items-start">
                <div className="rounded-[20px] border-2 border-plum bg-white p-2 sm:p-3 shadow-pop-lg turn-3d">
                  <WebDemo app={product} clip={clip} eager tone="light" captionClassName="px-1 pb-1" />
                </div>
                <div>
                  <Model3D key={product.slug} name="laptop" className="h-40 mb-3 hidden lg:block" />
                  <Chapters product={product} clip={clip} />
                </div>
              </div>
            ) : (
              <div ref={clip.ref} className="lg:col-span-7 grid sm:grid-cols-[minmax(0,270px)_1fr] gap-6 items-center">
                <div className="w-full max-w-[270px] mx-auto turn-3d"><PhoneDemo app={product} clip={clip} eager tone="light" frameClassName="drop-shadow-[7px_8px_0_rgba(28,20,36,0.9)]" captionClassName="rounded-[14px] bg-white border-2 border-plum px-3 py-2.5 shadow-pop-sm" /></div>
                <div>
                  <Model3D key={product.slug} name={MODEL[product.category] || 'phone'} className="h-44 mb-3 hidden sm:block" />
                  <Chapters product={product} clip={clip} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="pt-12 sm:pt-14 pb-20">
        <div className="shell grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <PopHead
              kicker="What you get"
              title={isWeb ? 'Who' : `${product.panels.length} connected`}
              accent={isWeb ? 'uses it' : 'panels'}
              body={
                isWeb
                  ? `${product.users}. Runs in the browser on desktop and tablet, with role-based access for each team.`
                  : 'Every app ships with the other sides of the business: the partner or staff app, and an admin panel to run operations, pricing and payouts.'
              }
            />
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {(isWeb ? product.users.split(', ') : product.panels).map((p, i) => {
              const I = PANEL_ICONS[i % PANEL_ICONS.length];
              return (
                <motion.div
                  key={p}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={cn('rounded-[16px] pop pop-hover p-4 flex items-center gap-4', PANEL_TINTS[i % PANEL_TINTS.length])}
                >
                  <span className="w-11 h-11 rounded-full border-2 border-plum flex items-center justify-center text-white shrink-0" style={{ background: product.g1 }}><I className="w-5 h-5" /></span>
                  <span className="font-jakarta font-extrabold text-ink">{p}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band-slant-r bg-plum text-white on-dark pb-14" style={{ '--slant': '36px' }}>
        <div className="dots-light absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="shell relative grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <PopHead dark kicker="Features" title="Built for" accent="daily use" body="The core features below come standard. Every build is adjusted to your business rules, pricing and language." />
            <div>
              <div className="text-[11px] font-jakarta font-extrabold uppercase tracking-wider text-sun mb-2">Typical stack</div>
              <div className="flex flex-wrap gap-1.5">
                {product.stack.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 border-2 border-white/30 text-xs font-mono text-white">{t}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {product.features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-[14px] bg-white border-2 border-white p-3.5 flex gap-3 shadow-[4px_4px_0_0_rgb(var(--sun-rgb))]"
              >
                <span className="w-6 h-6 shrink-0 rounded-full border-2 border-plum flex items-center justify-center" style={{ background: product.g1 }}>
                  <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                </span>
                <span className="text-sm font-semibold text-ink leading-snug">{f}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="shell">
          <div className="relative rounded-[22px] bg-sun pop-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6 overflow-hidden">
            <div className="dots absolute inset-0 opacity-50 pointer-events-none" aria-hidden="true" />
            <div className="relative"><FounderMonogram size={64} /></div>
            <div className="relative flex-1 space-y-1">
              <div className="font-display text-xl sm:text-2xl font-semibold text-ink">Scoped, built and delivered under {founder.name}</div>
              <p className="text-sm text-ink/75">{founder.title}, {site.name}. You talk to the person who designs and reviews the system, from the first call to launch.</p>
            </div>
            <a href={ask} target="_blank" rel="noreferrer" className="relative pop-btn pop-btn-ink px-5 py-3 text-sm shrink-0">
              <MessageCircle className="w-4 h-4" /> Talk to {founder.name.split(' ')[0]}
            </a>
          </div>
          <p className="mt-4 text-xs font-mono text-faint">Demo uses sample data. Client names and live data are not shown.</p>
        </div>
      </section>

      <section className="pb-14">
        <div className="shell space-y-8">
          <PopHead
            title="More"
            accent={isWeb ? 'software like this' : 'apps like this'}
            action={
              <Link to={listPath} className="pop-btn pop-btn-white px-4 py-2.5 text-sm self-start md:self-auto">
                See all <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className={cn('grid gap-3 sm:gap-4', isWeb ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5')}>
            {fallback.map((p, i) => (isWeb ? <SoftwareCard key={p.slug} item={p} index={i} /> : <AppCard key={p.slug} app={p} index={i} />))}
          </div>
        </div>
      </section>
    </>
  );
}
