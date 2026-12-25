import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, MessageCircle, Smartphone, Monitor, PhoneCall, FileText, Palette, Rocket, LifeBuoy, ShieldCheck, MapPin, Building2, Globe2, CheckCircle2, Sparkles, Play, Pause,
} from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { apps, appBySlug, APP_CATEGORIES } from '@/content/apps';
import { software } from '@/content/software';
import { clientRegions } from '@/content/company';
import { PhoneDemo, WebDemo, useClip, ClipCaption } from '@/components/demo/ProductDemo';
import { AppCard } from '@/components/products/ProductCards';
import { FounderChip, FounderSection, whatsappLink } from '@/components/brand/Founder';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1];

function FloatTag({ className, color, children, delay = 0, base = 0.9 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: base + delay, duration: 0.5, ease }}
      className={cn('absolute z-20 stage-card rounded-2xl px-3.5 py-2.5 text-white text-xs font-semibold flex items-center gap-2 shadow-2xl', className)}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-70" style={{ background: color }} />
        <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: color }} />
      </span>
      {children}
    </motion.div>
  );
}

// Hero stage: the chip row auto-plays through app categories. The active chip fills up
// like a timer, then the three phones rotate and the live notification pills change.
const HERO_SCENES = [
  { label: 'Taxi', slug: 'nexford-ride', pills: [['Driver assigned · OTP 4821', '#F97316'], ['Fare ₹112 · paid by UPI', '#22C55E']] },
  { label: 'Porter', slug: 'nexford-porter', pills: [['Mini truck booked · ₹410', '#38BDF8'], ['Driver reaching pickup · 6 min', '#F97316']] },
  { label: 'Grocery', slug: 'nexford-quick', pills: [['Order packed in 90 sec', '#22C55E'], ['Rider 1.2 km away', '#F97316']] },
  { label: 'Food', slug: 'nexford-food', pills: [['Restaurant accepted order', '#F97316'], ['Arriving in 24 min', '#22C55E']] },
  { label: 'Services', slug: 'nexford-home-services', pills: [['AC service booked · 11 AM', '#38BDF8'], ['Technician verified', '#22C55E']] },
];
const SCENE_MS = 6000;

function HeroStage() {
  const reduce = useReducedMotion();
  const auto = !reduce;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const n = HERO_SCENES.length;
  const scene = HERO_SCENES[i];
  const center = appBySlug(scene.slug);
  const left = appBySlug(HERO_SCENES[(i + 1) % n].slug);
  const right = appBySlug(HERO_SCENES[(i + 2) % n].slug);
  const swap = { initial: { opacity: 0, scale: 0.94 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.45, ease } };
  const go = (k) => { setTouched(true); setI(k); };

  return (
    <div className="lg:col-span-6 relative h-[358px] sm:h-[460px] lg:h-[470px]">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.35),transparent_65%)] blur-2xl" />
      {/* Positioning, entrance motion, idle float and the per-scene swap live on separate layers so their transforms never overwrite each other. */}
      <div className="absolute left-[2%] sm:left-[6%] top-[23%] w-[120px] sm:w-[160px]">
        <motion.div initial={{ opacity: 0, x: -40, rotate: -14 }} animate={{ opacity: 1, x: 0, rotate: -9 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
          <div className="animate-float-slow drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]">
            <motion.div key={left.slug} {...swap}><PhoneDemo app={left} caption={false} initial={1} ms={2400} eager /></motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute right-[2%] sm:right-[6%] top-[23%] w-[120px] sm:w-[160px]">
        <motion.div initial={{ opacity: 0, x: 40, rotate: 14 }} animate={{ opacity: 1, x: 0, rotate: 9 }} transition={{ duration: 0.9, delay: 0.3, ease }}>
          <div className="animate-float-slow drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" style={{ animationDelay: '-4s' }}>
            <motion.div key={right.slug} {...swap}><PhoneDemo app={right} caption={false} initial={2} ms={2600} eager /></motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 top-[52px] w-[160px] sm:w-[200px] z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
          <div className="animate-float drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]">
            <motion.div key={center.slug} {...swap}>
              <Link to={`/apps/${center.slug}`} aria-label={`Open ${center.name}`} className="block">
                <PhoneDemo app={center} caption={false} ms={1900} eager />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <React.Fragment key={`pills-${i}`}>
        <FloatTag base={touched || i > 0 ? 0.25 : 0.9} className="left-0 sm:left-[1%] top-[52%]" color={scene.pills[0][1]}>{scene.pills[0][0]}</FloatTag>
        <FloatTag base={touched || i > 0 ? 0.25 : 0.9} delay={0.35} className="right-0 sm:right-[2%] top-[72%]" color={scene.pills[1][1]}>{scene.pills[1][0]}</FloatTag>
      </React.Fragment>

      <div className="absolute inset-x-0 top-0 z-30 flex justify-center px-1">
        <div className="flex items-center gap-1 p-1 rounded-full bg-black/45 border border-white/10 backdrop-blur-md max-w-full overflow-x-auto no-scrollbar" role="group" aria-label="App categories">
          {HERO_SCENES.map((s, k) => {
            const on = k === i;
            return (
              <button key={s.slug} type="button" onClick={() => go(k)} aria-pressed={on} className={cn('relative overflow-hidden shrink-0 h-8 px-2.5 sm:px-3.5 rounded-full text-[11.5px] sm:text-xs font-semibold transition-colors', on ? 'text-white' : 'text-white/60 hover:text-white hover:bg-white/5')}>
                {on && <span className="absolute inset-0 rounded-full bg-white/10" />}
                {on && (
                  <span
                    key={`fill-${i}`}
                    className={cn('absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] to-[#DC2626]', auto && 'hero-chip-fill')}
                    style={auto ? { animationDuration: `${SCENE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
                    onAnimationEnd={auto ? () => setI((v) => (v + 1) % n) : undefined}
                  />
                )}
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
          {auto && (
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play app tour' : 'Pause app tour'} className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5">
              {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="stage border-b border-black/30">
      <div className="stage-grid absolute inset-0 -z-[1]" />
      <div className="shell pt-8 sm:pt-10 pb-8 sm:pb-12 grid lg:grid-cols-12 gap-6 lg:gap-6 items-center">
        <div className="lg:col-span-6 space-y-5 relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/80">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" /></span>
            {site.eyebrow}
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease }} className="font-display text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-white">
            Apps and software
            <span className="block">that run <span className="font-serif italic font-normal bg-gradient-to-r from-[#FDBA74] via-[#F97316] to-[#5EEAD4] bg-clip-text text-transparent">real businesses.</span></span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease }} className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
            {site.name} designs, builds and launches Android and iOS apps, websites and business software for local shops, pan-India brands and
            international clients. Taxi, porter, 10-minute grocery, food, billing ERPs, CRMs and admin panels, all from one accountable team.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease }} className="flex flex-wrap gap-3">
            <Link to="/apps" className="btn-tactile btn-press btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F97316] to-[#DC2626] text-white text-sm font-semibold">
              <Smartphone className="w-4 h-4" /> See {apps.length} mobile apps
            </Link>
            <Link to="/software" className="btn-tactile inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold">
              <Monitor className="w-4 h-4" /> Websites & software
            </Link>
            <a href={whatsappLink(`Hi ${founder.name.split(' ')[0]}, I want to discuss an app / software project.`)} target="_blank" rel="noreferrer" className="btn-tactile inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-white/85 hover:text-white text-sm font-semibold">
              <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <FounderChip tone="dark" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.34, ease }} className="grid grid-cols-4 gap-4 pt-4 border-t border-white/10 max-w-xl">
            {[
              [<AnimatedCounter key="a" value={apps.length} />, 'mobile apps'],
              [<AnimatedCounter key="s" value={software.length} />, 'web systems'],
              ['2', 'Android + iOS'],
              ['3', 'markets served'],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="font-display text-2xl font-semibold text-white tabular-nums">{v}</div>
                <div className="text-[11px] font-mono text-white/50 mt-0.5">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}

function NameMarquee() {
  const items = [...apps, ...software];
  return (
    <div className="border-b border-line bg-surface-1 overflow-hidden py-4" aria-hidden="true">
      <div className="animate-marquee gap-3">
        {[...items, ...items].map((p, i) => (
          <span key={`${p.slug}-${i}`} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-bg text-xs font-semibold text-ink whitespace-nowrap">
            <span className="w-2 h-2 rounded-full" style={{ background: `linear-gradient(135deg, ${p.g1}, ${p.g2})` }} />
            {p.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ kicker, title, accent, body, action }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="space-y-3 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text">
          <Sparkles className="w-3 h-3" /> {kicker}
        </div>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ink leading-[1.1]">
          {title}{' '}
          {accent && (
            <span className="relative inline-block font-serif italic font-normal text-accent-text">
              {/* Marker swipe behind the accent words, drawn once when the heading scrolls into view. */}
              <motion.span aria-hidden className="absolute -inset-x-1 bottom-[0.06em] h-[0.42em] rounded-[3px] bg-accent/20 -rotate-1 origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.15, ease }} />
              <span className="relative">{accent}</span>
            </span>
          )}
        </h2>
        {body && <p className="text-base text-muted leading-relaxed">{body}</p>}
      </div>
      {action}
    </div>
  );
}

function AppsShowcase() {
  const [cat, setCat] = useState('mobility');
  const list = apps.filter((a) => a.category === cat).slice(0, 5);
  return (
    <section className="py-12 sm:py-14 border-b border-line">
      <div className="shell space-y-6">
        <SectionHead
          kicker={`${apps.length} ANDROID + iOS APPS`}
          title="Mobile apps for every"
          accent="kind of business."
          body="Pick an industry. Each phone is a live clip of the real flow, from booking to payment, using sample data."
          action={
            <Link to="/apps" className="btn-tactile shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-white text-sm font-semibold">
              All {apps.length} apps <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="flex gap-2 overflow-x-auto scrollbar-none -mx-1 px-1 pb-1">
          {APP_CATEGORIES.map((c) => {
            const on = c.id === cat;
            return (
              <button key={c.id} type="button" onClick={() => setCat(c.id)} className={cn('relative shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors', on ? 'text-white border-transparent' : 'text-muted border-line bg-surface-1 hover:text-ink')}>
                {on && <motion.span layoutId="home-cat" className="absolute inset-0 rounded-full" style={{ background: `linear-gradient(120deg, ${c.g1}, ${c.g2})` }} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={cat} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {list.map((a, i) => <AppCard key={a.slug} app={a} index={i} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SoftwareShowcase() {
  const featured = software.filter((s) => s.featured);
  const [active, setActive] = useState(0);
  const item = featured[active];
  const clip = useClip(item.steps.length, 4200);
  return (
    <section className="py-12 sm:py-14 border-b border-line bg-surface-2/50">
      <div className="shell space-y-6">
        <SectionHead
          kicker={`${software.length} WEB SYSTEMS`}
          title="Websites and software"
          accent="for the back office."
          body="ERPs, CRMs, dispatch consoles, online stores, LMS and HRMS. Click a system to watch it work."
          action={
            <Link to="/software" className="btn-tactile shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-white text-sm font-semibold">
              All {software.length} systems <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {featured.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => { setActive(i); clip.setStep(0); }}
                  className={cn('w-full text-left rounded-2xl p-4 border transition-all', on ? 'bg-surface-1 border-line-strong shadow-[0_20px_40px_-24px_rgba(18,17,16,0.35)]' : 'border-transparent hover:bg-surface-1/60')}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: `linear-gradient(135deg, ${s.g1}, ${s.g2})` }}><Monitor className="w-4 h-4" /></span>
                    <div className="min-w-0">
                      <div className="font-semibold text-ink truncate">{s.name}</div>
                      <div className="text-xs text-muted truncate">{s.tagline}</div>
                    </div>
                  </div>
                  {on && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-sm text-muted leading-relaxed mt-3">{s.summary}</motion.p>}
                </button>
              );
            })}
          </div>
          <div ref={clip.ref} className="lg:col-span-8 stage rounded-[22px] p-3 sm:p-5" style={{ '--g1': item.g1, '--g2': item.g2 }}>
            <div className="grade-glow absolute inset-0 -z-[1] opacity-70" />
            <AnimatePresence mode="wait">
              <motion.div key={item.slug} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.4 }}>
                <WebDemo app={item} clip={clip} caption={false} />
              </motion.div>
            </AnimatePresence>
            <div className="mt-5"><ClipCaption product={item} clip={clip} /></div>
            <Link to={`/software/${item.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">Open {item.name} <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const REGION_ICON = { local: MapPin, india: Building2, global: Globe2 };

function Markets() {
  return (
    <section className="py-12 sm:py-14 border-b border-line">
      <div className="shell space-y-7">
        <SectionHead kicker="WHO WE BUILD FOR" title="Local shop or global brand," accent="same standard." body="We work with businesses in Indore, across India and abroad. The process adapts to you: in person, remote, your language, your currency." />
        <div className="grid md:grid-cols-3 gap-5">
          {clientRegions.map((r, i) => {
            const I = REGION_ICON[r.id];
            return (
              <motion.div key={r.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.1, duration: 0.6, ease }} className="group relative rounded-[20px] border border-line bg-surface-1 p-5 overflow-hidden hover:shadow-[0_30px_60px_-30px_rgba(18,17,16,0.35)] transition-shadow">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors" />
                <I className="w-7 h-7 text-accent" />
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{r.title}</h3>
                <div className="text-xs font-mono text-faint">{r.where}</div>
                <ul className="mt-4 space-y-2">
                  {r.points.map((p) => <li key={p} className="text-sm text-muted flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />{p}</li>)}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PROCESS = [
  [PhoneCall, 'Discovery call', 'A 30-minute call with Vazahat to understand the business, users and must-haves.'],
  [FileText, 'Scope and fixed quote', 'A written scope, screen list, timeline and fixed price. NDA signed first if you need one.'],
  [Palette, 'Design and weekly demos', 'Clickable designs first, then working builds every week. You see progress, not reports.'],
  [Rocket, 'Launch', 'Play Store and App Store submission, server setup, domain, payments and analytics.'],
  [LifeBuoy, 'Support and scale', 'Bug-fix support after launch, then monthly plans for new features and growth.'],
];

function Process() {
  return (
    <section className="py-12 sm:py-14 border-b border-line stage">
      <div className="stage-grid absolute inset-0 -z-[1]" />
      <div className="shell space-y-8">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-mono text-[#F9B27C] tracking-wider">HOW A PROJECT RUNS</div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-[1.1]">
            Five steps. <span className="font-serif italic font-normal text-[#F9B27C]">No surprises.</span>
          </h2>
        </div>
        <div className="relative grid md:grid-cols-5 gap-6">
          <div className="hidden md:block absolute top-6 left-6 right-6 h-px bg-white/10" />
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} className="hidden md:block absolute top-6 left-6 right-6 h-px origin-left bg-gradient-to-r from-[#F97316] via-[#FBBF24] to-[#2DD4BF]" />
          {PROCESS.map(([I, t, b], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease }} className="relative space-y-3">
              <span className="relative z-10 w-12 h-12 rounded-2xl bg-[#14161D] border border-white/15 flex items-center justify-center text-[#F9B27C] shadow-lg"><I className="w-5 h-5" /></span>
              <div className="text-[11px] font-mono text-white/40">STEP {String(i + 1).padStart(2, '0')}</div>
              <h3 className="font-semibold text-white">{t}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{b}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  return (
    <section className="py-10 border-b border-line">
      <div className="shell">
        <div className="rounded-[20px] border border-line bg-surface-1 p-5 sm:p-6 grid md:grid-cols-[auto_1fr_auto] items-center gap-6 shadow-sm">
          <span className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center"><ShieldCheck className="w-7 h-7 text-emerald-700" /></span>
          <div>
            <div className="font-display text-xl sm:text-2xl font-semibold text-ink">Business registration & legal documents</div>
            <p className="text-sm text-muted mt-1">Company details, government registrations and our engagement terms (NDA, code ownership, milestone payments) are listed on the Company page.</p>
          </div>
          <Link to="/company" className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-white text-sm font-semibold shrink-0">
            Company & legal <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="stage">
      <div className="stage-grid absolute inset-0 -z-[1]" />
      <div className="shell py-12 sm:py-16 text-center space-y-5">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.08] max-w-3xl mx-auto">
          Have an app or software idea?
          <span className="block font-serif italic font-normal text-[#F9B27C]">Let’s build it properly.</span>
        </h2>
        <p className="text-white/65 max-w-xl mx-auto">Send a short note on WhatsApp. {founder.name} replies personally, usually the same day (IST).</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(`Hi ${founder.name.split(' ')[0]}, I have a project idea for Nexford Digital.`)} target="_blank" rel="noreferrer" className="btn-tactile btn-press btn-press-green btn-shimmer inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#128C4A] text-white font-semibold">
            <MessageCircle className="w-5 h-5" /> WhatsApp {founder.name.split(' ')[0]}
          </a>
          <Link to="/contact" className="btn-tactile inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white/10 border border-white/15 text-white font-semibold">
            Send project details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>{`${site.name} | ${site.tagline} · founded by ${founder.name}`}</title>
        <meta name="description" content={site.positioning} />
      </Helmet>
      <Hero />
      <NameMarquee />
      <AppsShowcase />
      <SoftwareShowcase />
      <Markets />
      <Process />
      <FounderSection compact />
      <TrustBand />
      <FinalCta />
    </>
  );
}
