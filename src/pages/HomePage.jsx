import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, MessageCircle, Smartphone, Monitor, PhoneCall, FileText, Palette, Rocket, LifeBuoy, ShieldCheck, MapPin, Building2, Globe2,
  CheckCircle2, Play, Pause, Plus, Star, Layers,
} from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { apps, appBySlug, APP_CATEGORIES } from '@/content/apps';
import { software } from '@/content/software';
import { clientRegions } from '@/content/company';
import { PhoneDemo, WebDemo, useClip, ClipCaption } from '@/components/demo/ProductDemo';
import { AppCard } from '@/components/products/ProductCards';
import { FounderChip, FounderSection, whatsappLink } from '@/components/brand/Founder';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { Hl, WordsReveal, Confetti, PopHead } from '@/components/ui/Pop';
import { ScrollCity } from '@/components/three/ScrollCity';
import { detectWebGL, isLowPowerDevice } from '@/hooks/useWebGLSupport';
import { cn } from '@/lib/utils';

const ease = [0.16, 1, 0.3, 1];
const first = founder.name.split(' ')[0];

/* ================================ HERO ================================ */

function FloatTag({ className, color, children, delay = 0, base = 0.9 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: base + delay, type: 'spring', stiffness: 420, damping: 18 }}
      className={cn('absolute z-20 stage-card rounded-2xl px-3 py-2 text-ink text-[11.5px] sm:text-xs font-jakarta font-extrabold flex items-center gap-2 whitespace-nowrap', className)}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-70" style={{ background: color }} />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 border border-plum" style={{ background: color }} />
      </span>
      {children}
    </motion.div>
  );
}

// Hero stage: the chip row auto-plays through app categories. The active chip fills up
// like a timer, then the three phones rotate and the live notification pills change.
const HERO_SCENES = [
  { label: 'Taxi', slug: 'nexford-ride', pills: [['Driver assigned · OTP 4821', '#FF5A1F'], ['Fare ₹112 · paid by UPI', '#16C08C']] },
  { label: 'Porter', slug: 'nexford-porter', pills: [['Mini truck booked · ₹410', '#3B8CFF'], ['Driver reaching pickup · 6 min', '#FF5A1F']] },
  { label: 'Grocery', slug: 'nexford-quick', pills: [['Order packed in 90 sec', '#16C08C'], ['Rider 1.2 km away', '#FF5A1F']] },
  { label: 'Food', slug: 'nexford-food', pills: [['Restaurant accepted order', '#FF5A1F'], ['Arriving in 24 min', '#16C08C']] },
  { label: 'Services', slug: 'nexford-home-services', pills: [['AC service booked · 11 AM', '#6A4BFF'], ['Technician verified', '#16C08C']] },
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
  const phoneShadow = 'drop-shadow-[5px_6px_0_rgba(28,20,36,0.9)]';

  return (
    <div className="lg:col-span-6 relative h-[372px] sm:h-[470px] lg:h-[480px]">
      {/* Orange sticker stage behind the phones */}
      <div className="absolute left-[3%] right-[3%] top-[62px] bottom-[4px] rounded-[30px] bg-accent pop-lg overflow-hidden" aria-hidden="true">
        <div className="dots-light absolute inset-0" />
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-sun border-2 border-plum bob-slow" />
        <div className="absolute left-5 bottom-5 w-10 h-10 rounded-[10px] bg-grape border-2 border-plum rotate-12 bob" />
        <svg className="absolute right-[12%] bottom-[10%] w-9 h-9 text-white spin-slow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.4 8.2L22 6l-5.6 6L22 18l-7.6-2.2L12 24l-2.4-8.2L2 18l5.6-6L2 6l7.6 2.2z" /></svg>
      </div>

      {/* Positioning, entrance motion, idle float and the per-scene swap live on separate layers so their transforms never overwrite each other. */}
      <div className="absolute left-[2%] sm:left-[7%] top-[25%] w-[116px] sm:w-[156px]">
        <motion.div initial={{ opacity: 0, x: -40, rotate: -14 }} animate={{ opacity: 1, x: 0, rotate: -8 }} transition={{ duration: 0.9, delay: 0.2, ease }}>
          <div className={cn('animate-float-slow', phoneShadow)}>
            <motion.div key={left.slug} {...swap}><PhoneDemo app={left} caption={false} initial={1} ms={2400} eager /></motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute right-[2%] sm:right-[7%] top-[25%] w-[116px] sm:w-[156px]">
        <motion.div initial={{ opacity: 0, x: 40, rotate: 14 }} animate={{ opacity: 1, x: 0, rotate: 8 }} transition={{ duration: 0.9, delay: 0.3, ease }}>
          <div className={cn('animate-float-slow', phoneShadow)} style={{ animationDelay: '-4s' }}>
            <motion.div key={right.slug} {...swap}><PhoneDemo app={right} caption={false} initial={2} ms={2600} eager /></motion.div>
          </div>
        </motion.div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 top-[50px] w-[160px] sm:w-[200px] z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}>
          <div className={cn('animate-float', phoneShadow)}>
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
        <FloatTag base={touched || i > 0 ? 0.25 : 0.9} delay={0.35} className="right-0 sm:right-[1%] top-[73%]" color={scene.pills[1][1]}>{scene.pills[1][0]}</FloatTag>
      </React.Fragment>

      <div className="absolute inset-x-0 top-0 z-30 flex justify-center px-1">
        <div className="flex items-center gap-1 p-1 rounded-full bg-white pop-sm max-w-full overflow-x-auto no-scrollbar" role="group" aria-label="App categories">
          {HERO_SCENES.map((s, k) => {
            const on = k === i;
            return (
              <button key={s.slug} type="button" onClick={() => go(k)} aria-pressed={on} className={cn('relative overflow-hidden shrink-0 h-8 px-2.5 sm:px-3.5 rounded-full text-[11.5px] sm:text-[12.5px] font-jakarta font-extrabold transition-colors', on ? 'text-white' : 'text-ink/70 hover:text-ink hover:bg-plum/5')}>
                {on && <span className="absolute inset-0 rounded-full bg-plum" />}
                {on && (
                  <span
                    key={`fill-${i}`}
                    className={cn('absolute inset-0 rounded-full bg-accent', auto && 'hero-chip-fill')}
                    style={auto ? { animationDuration: `${SCENE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
                    onAnimationEnd={auto ? () => setI((v) => (v + 1) % n) : undefined}
                  />
                )}
                <span className="relative">{s.label}</span>
              </button>
            );
          })}
          {auto && (
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play app tour' : 'Pause app tour'} className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-ink/70 hover:text-ink hover:bg-plum/5">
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
    <section className="relative overflow-hidden border-b-2 border-plum">
      <div className="dots absolute inset-0 opacity-50 -z-[1]" aria-hidden="true" />
      <div className="shell pt-8 sm:pt-10 pb-10 sm:pb-12 grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        <div className="lg:col-span-6 space-y-5 relative z-10">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-plum shadow-pop-sm text-[12px] font-jakarta font-bold text-ink">
            <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-mint opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-mint border border-plum" /></span>
            {site.eyebrow}
          </motion.div>

          <h1 className="font-display text-[2.35rem] leading-[1.06] sm:text-[3.1rem] lg:text-[3.4rem] font-semibold tracking-tight text-ink">
            <WordsReveal text="Apps and software" className="block" />
            <span className="block">
              <WordsReveal text="that run" delay={0.15} /> <Hl delay={0.6}>real businesses.</Hl>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease }} className="text-[15px] sm:text-base text-muted leading-relaxed max-w-xl">
            {site.name} designs, builds and launches Android and iOS apps, websites and business software for local shops, pan-India brands and
            international clients. Taxi, porter, 10-minute grocery, food, billing ERPs, CRMs and admin panels, all from one accountable team.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4, ease }} className="flex flex-wrap gap-3">
            <Link to="/apps" className="pop-btn pop-btn-orange px-5 sm:px-6 py-3 sm:py-3.5 text-sm">
              <Smartphone className="w-4 h-4" /> See {apps.length} mobile apps
            </Link>
            <Link to="/software" className="pop-btn pop-btn-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm">
              <Monitor className="w-4 h-4" /> Websites & software
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
            <FounderChip />
          </motion.div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}

/* ============================== STATS BAND ============================== */

const STATS = [
  { v: () => <AnimatedCounter value={apps.length} />, l: 'Mobile apps to explore', I: Smartphone, cls: 'bg-sun' },
  { v: () => <AnimatedCounter value={software.length} />, l: 'Websites & software', I: Monitor, cls: 'bg-white' },
  { v: () => '2', l: 'Platforms: Android & iOS', I: Layers, cls: 'bg-mint-soft', raised: true },
  { v: () => '3', l: 'Markets: Indore, India, abroad', I: Globe2, cls: 'bg-lilac' },
  { v: () => '1:1', l: 'You talk to the founder', I: MessageCircle, cls: 'bg-peach' },
];

function StatsBand() {
  return (
    <section className="py-8 sm:py-10">
      <div className="shell grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        {STATS.map(({ v, l, I, cls, raised }, k) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, rotateY: -80, transformPerspective: 700 }}
            whileInView={{ opacity: 1, rotateY: 0, transformPerspective: 700 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ type: 'spring', stiffness: 380, damping: 20, delay: k * 0.07 }}
            className={cn('relative', k === STATS.length - 1 && 'col-span-2 md:col-span-1')}
          >
            <div data-tilt className={cn('relative rounded-[18px] pop p-4 text-center', cls, raised && 'md:-rotate-2 md:shadow-pop-lg')}>
              <Confetti count={10} spread={95} />
              <span className="mx-auto w-11 h-11 rounded-full bg-white border-2 border-plum flex items-center justify-center"><I className="w-5 h-5 text-ink" /></span>
              <div className="mt-2 font-jakarta font-extrabold text-[1.9rem] leading-none text-ink tabular-nums">{v()}</div>
              <div className="mt-1.5 text-[12px] font-semibold text-ink/75 leading-snug">{l}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ================================ RIBBONS ================================ */

function Ribbons() {
  const a = apps.map((p) => p.name);
  const b = software.map((s) => s.name);
  return (
    <div className="relative h-[150px] overflow-hidden" aria-hidden="true">
      <div className="absolute -left-[5%] -right-[5%] top-[26px] -rotate-[2.5deg] bg-accent border-y-2 border-plum py-2.5">
        <div className="animate-marquee gap-6">
          {[...a, ...a].map((n, k) => (
            <span key={k} className="inline-flex items-center gap-2 text-white font-jakarta font-extrabold text-[15px] whitespace-nowrap">
              <Star className="w-3.5 h-3.5 fill-sun text-sun" />{n}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute -left-[5%] -right-[5%] top-[70px] rotate-[1.5deg] bg-plum border-y-2 border-plum py-2.5">
        <div className="animate-marquee-reverse gap-6">
          {[...b, ...b].map((n, k) => (
            <span key={k} className="inline-flex items-center gap-2 text-sun font-jakarta font-extrabold text-[15px] whitespace-nowrap">
              <Star className="w-3.5 h-3.5 fill-white text-white" />{n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================= APPS SHOWCASE ============================= */

function AppsShowcase() {
  const [cat, setCat] = useState('mobility');
  const list = apps.filter((a) => a.category === cat).slice(0, 5);
  return (
    <section className="band band-slant-r bg-sun-soft pb-16 border-b-2 border-plum" style={{ '--slant': '44px' }}>
      <div className="dots absolute inset-0 opacity-40 -z-[1]" aria-hidden="true" />
      <div className="shell space-y-6">
        <PopHead
          kicker={`${apps.length} Android + iOS apps`}
          title="Mobile apps for every"
          accent="kind of business."
          body="Pick an industry. Each phone is a live clip of the real flow, from booking to payment, using sample data."
          action={
            <Link to="/apps" className="pop-btn pop-btn-ink shrink-0 px-5 py-3 text-sm">
              All {apps.length} apps <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 py-1">
          {APP_CATEGORIES.map((c) => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={c.id === cat} className="pop-chip shrink-0 px-4 py-2 text-sm">
              <span className="w-2.5 h-2.5 rounded-full border border-plum" style={{ background: c.g1 }} />
              {c.label}
            </button>
          ))}
        </div>
        <div key={cat} className="fade-in grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {list.map((a, k) => <AppCard key={a.slug} app={a} index={k} />)}
        </div>
      </div>
    </section>
  );
}

/* =========================== SOFTWARE SHOWCASE =========================== */

function SoftwareShowcase() {
  const featured = software.filter((s) => s.featured);
  const [active, setActive] = useState(0);
  const item = featured[active];
  const clip = useClip(item.steps.length, 4200);
  return (
    <section className="band band-slant bg-plum text-white on-dark pb-16" style={{ '--slant': '44px' }}>
      <div className="dots-light absolute inset-0 -z-[1]" aria-hidden="true" />
      <div className="shell space-y-7">
        <PopHead
          dark
          kicker={`${software.length} web systems`}
          title="Websites and software"
          accent="for the back office."
          body="ERPs, CRMs, dispatch consoles, online stores, LMS and HRMS. Click a system to watch it work."
          action={
            <Link to="/software" className="pop-btn pop-btn-white shrink-0 px-5 py-3 text-sm">
              All {software.length} systems <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            {featured.map((s, k) => {
              const on = k === active;
              return (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => { setActive(k); clip.setStep(0); }}
                  className={cn(
                    'w-full text-left rounded-2xl p-3.5 border-2 transition-[background-color,box-shadow,transform] duration-200',
                    on ? 'bg-white text-ink border-white shadow-[4px_4px_0_0_rgb(var(--sun-rgb))]' : 'border-white/15 hover:border-white/40 hover:bg-white/5',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 border-2 border-plum" style={{ background: s.g1 }}><Monitor className="w-4 h-4" /></span>
                    <div className="min-w-0">
                      <div className={cn('font-jakarta font-extrabold truncate', on ? 'text-ink' : 'text-white')}>{s.name}</div>
                      <div className={cn('text-xs truncate', on ? 'text-muted' : 'text-white/60')}>{s.tagline}</div>
                    </div>
                  </div>
                  {on && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-sm text-muted leading-relaxed mt-3">{s.summary}</motion.p>}
                </button>
              );
            })}
          </div>
          <div ref={clip.ref} data-rise data-tilt className="lg:col-span-8 relative rounded-[22px] border-2 border-white bg-white/[0.06] p-3 sm:p-5 shadow-[6px_6px_0_0_rgb(var(--sun-rgb))]">
            <motion.div key={item.slug} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
              <WebDemo app={item} clip={clip} caption={false} />
            </motion.div>
            <div className="mt-5"><ClipCaption product={item} clip={clip} /></div>
            <Link to={`/software/${item.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-jakarta font-extrabold text-sun hover:underline underline-offset-4">Open {item.name} <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================ PROCESS ================================ */

const PROCESS = [
  [PhoneCall, 'Discovery call', `A 30-minute call with ${first} to understand the business, users and must-haves.`],
  [FileText, 'Scope and fixed quote', 'A written scope, screen list, timeline and fixed price. NDA signed first if you need one.'],
  [Palette, 'Design and weekly demos', 'Clickable designs first, then working builds every week. You see progress, not reports.'],
  [Rocket, 'Launch', 'Play Store and App Store submission, server setup, domain, payments and analytics.'],
  [LifeBuoy, 'Support and scale', 'Bug-fix support after launch, then monthly plans for new features and growth.'],
];

function Process() {
  return (
    <section className="band band-slant-r bg-accent on-dark pb-16" style={{ '--slant': '44px' }}>
      <div className="dots-light absolute inset-0 -z-[1]" aria-hidden="true" />
      <div className="shell space-y-9">
        <PopHead dark kicker="How a project runs" title="Five steps." accent="No surprises." />
        <div className="relative grid sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
          <div className="hidden md:block absolute top-[38px] left-[6%] right-[6%] border-t-[3px] border-dashed border-white/80" aria-hidden="true" />
          {PROCESS.map(([I, t, b], k) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 40, rotateX: -75, rotate: k % 2 ? 4 : -4, transformPerspective: 800 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotate: k % 2 ? 1.2 : -1.2, transformPerspective: 800 }}
              whileHover={{ rotateY: 14, rotateX: 8, scale: 1.04 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 + k * 0.1 }}
              className="relative rounded-[18px] bg-white text-ink pop p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-full bg-sun border-2 border-plum flex items-center justify-center font-jakarta font-extrabold text-lg">{k + 1}</span>
                <I className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-jakarta font-extrabold text-[15px]">{t}</h3>
              <p className="text-[13px] text-muted leading-relaxed">{b}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================ MARKETS ================================ */

const REGION_ICON = { local: MapPin, india: Building2, global: Globe2 };
const REGION_BG = { local: 'bg-sun-soft', india: 'bg-mint-soft', global: 'bg-lilac' };

function Markets() {
  return (
    <section className="band band-slant bg-bg pb-14" style={{ '--slant': '44px' }}>
      <div className="shell space-y-7">
        <PopHead kicker="Who we build for" title="Local shop or global brand," accent="same standard." body="We work with businesses in Indore, across India and abroad. The process adapts to you: in person, remote, your language, your currency." />
        <div className="grid md:grid-cols-3 gap-5">
          {clientRegions.map((r, k) => {
            const I = REGION_ICON[r.id];
            return (
              <motion.div key={r.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: k * 0.1, duration: 0.5 }} className={cn('relative rounded-[20px] pop pop-hover p-5', REGION_BG[r.id])}>
                <span className="w-12 h-12 rounded-full bg-white border-2 border-plum flex items-center justify-center wiggle"><I className="w-6 h-6 text-accent" /></span>
                <h3 className="mt-3 font-jakarta font-extrabold text-xl text-ink">{r.title}</h3>
                <div className="text-xs font-mono text-faint">{r.where}</div>
                <ul className="mt-4 space-y-2">
                  {r.points.map((p) => <li key={p} className="text-sm text-ink/80 flex gap-2.5"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />{p}</li>)}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================== FAQ ================================== */

const FAQS = [
  ['What can you build?', `Android and iOS apps, websites and web software: ERPs, CRMs, admin panels, online stores, LMS and HRMS. The ${apps.length} app and ${software.length} software demos on this site show the kind of flows we build.`],
  ['Will I talk to the person building it?', `Yes. You work directly with ${founder.name} on WhatsApp, calls and weekly demos. No sales layer in between.`],
  ['How does pricing work?', 'After a short discovery call you get a written scope, a screen list, a timeline and a fixed quote. Payments are split by milestones.'],
  ['Can you publish the app on Play Store and App Store?', 'Yes. Launch includes store submission, server setup, domain, payments and analytics.'],
  ['Are the demo apps real?', 'The clips use sample data to show real flows. Your app is built for your business, with your brand, your features and your data.'],
  ['Where are you based?', `${site.location.city}, India. We meet local clients in person and work remotely with clients across India and abroad.`],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-12 sm:py-14 border-t-2 border-plum bg-surface-2/60">
      <div className="shell grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <PopHead kicker="FAQ" title="Questions clients" accent="ask first." />
          <div className="rounded-[20px] bg-white pop p-5 space-y-3 max-w-md">
            <div className="font-jakarta font-extrabold text-ink">Still have a question?</div>
            <p className="text-sm text-muted">Ask {first} directly. Replies usually come the same day ({site.location.tzLabel}).</p>
            <div className="flex flex-wrap gap-2.5">
              <a href={whatsappLink(`Hi ${first}, I have a question about a project.`)} target="_blank" rel="noreferrer" className="pop-btn pop-btn-green px-4 py-2.5 text-sm"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
              <Link to="/contact" className="pop-btn pop-btn-white px-4 py-2.5 text-sm">Contact page <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-3">
          {FAQS.map(([q, a], k) => {
            const on = open === k;
            return (
              <div key={q} className={cn('rounded-[16px] bg-white pop-sm transition-shadow', on && 'shadow-pop')}>
                <button type="button" onClick={() => setOpen(on ? -1 : k)} aria-expanded={on} className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left">
                  <span className="font-jakarta font-extrabold text-[15px] text-ink">{q}</span>
                  <span className={cn('shrink-0 w-8 h-8 rounded-full border-2 border-plum flex items-center justify-center transition-[transform,background-color] duration-300', on ? 'bg-sun rotate-45' : 'bg-white')}>
                    <Plus className="w-4 h-4 text-ink" strokeWidth={3} />
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="px-4 sm:px-5 pb-4 text-sm text-muted leading-relaxed">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================== TRUST BAND ============================== */

function TrustBand() {
  return (
    <section className="pb-12 sm:pb-14 pt-2 bg-surface-2/60">
      <div className="shell">
        <div className="rounded-[20px] bg-mint-soft pop p-5 sm:p-6 grid md:grid-cols-[auto_1fr_auto] items-center gap-5">
          <span className="w-14 h-14 rounded-full bg-white border-2 border-plum flex items-center justify-center"><ShieldCheck className="w-7 h-7 text-success" /></span>
          <div>
            <div className="font-jakarta font-extrabold text-lg sm:text-xl text-ink">Business registration & legal documents</div>
            <p className="text-sm text-ink/75 mt-1">Company details, government registrations and our engagement terms (NDA, code ownership, milestone payments) are listed on the Company page.</p>
          </div>
          <Link to="/company" className="pop-btn pop-btn-ink px-5 py-3 text-sm shrink-0">
            Company & legal <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const reduce = useReducedMotion();
  // The flat hero stays as the fallback for devices that cannot run the 3D city.
  const [can3d, setCan3d] = useState(() => !isLowPowerDevice() && detectWebGL());
  const fail3d = useCallback(() => setCan3d(false), []);
  return (
    <>
      <Helmet>
        <title>{`${site.name} | ${site.tagline} · founded by ${founder.name}`}</title>
        <meta name="description" content={site.positioning} />
      </Helmet>
      {can3d && !reduce ? <ScrollCity onFail={fail3d} /> : <Hero />}
      <StatsBand />
      <Ribbons />
      <AppsShowcase />
      <SoftwareShowcase />
      <Process />
      <Markets />
      <FounderSection compact />
      <Faq />
      <TrustBand />
    </>
  );
}
