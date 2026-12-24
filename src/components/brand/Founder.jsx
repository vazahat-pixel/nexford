import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MapPin, GraduationCap, MessageCircle } from 'lucide-react';
import { founder, site } from '@/content/site.config';
import { cn } from '@/lib/utils';

export const whatsappLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export function FounderMonogram({ size = 44, className }) {
  return (
    <span
      className={cn('relative inline-flex items-center justify-center rounded-full font-display font-semibold text-white shrink-0', className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: 'conic-gradient(from 210deg, #F97316, #0E6E86, #121110, #F97316)',
        boxShadow: '0 0 0 2px rgba(255,255,255,0.85), 0 8px 24px -8px rgba(234,88,12,0.55)',
      }}
      aria-hidden="true"
    >
      <span className="absolute inset-[3px] rounded-full bg-[#141210] flex items-center justify-center tracking-tight">{founder.initials}</span>
    </span>
  );
}

/** Compact "led by" chip used in hero, product pages and cards. */
export function FounderChip({ tone = 'light', className, showCraft = false }) {
  const dark = tone === 'dark';
  return (
    <Link
      to="/company"
      className={cn(
        'group inline-flex items-center gap-3 pl-1.5 pr-4 py-1.5 rounded-full border transition-colors',
        dark ? 'bg-white/5 border-white/15 hover:bg-white/10' : 'bg-surface-1 border-line hover:border-line-strong shadow-xs',
        className,
      )}
    >
      <FounderMonogram size={34} />
      <span className="leading-tight text-left">
        <span className={cn('block text-[13px] font-semibold', dark ? 'text-white' : 'text-ink')}>{founder.name}</span>
        <span className={cn('block text-[11px]', dark ? 'text-white/60' : 'text-faint')}>
          {founder.title}, {site.name}
          {showCraft && <span className="opacity-80"> · {founder.craft}</span>}
        </span>
      </span>
      <ArrowUpRight className={cn('w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5', dark ? 'text-white/50' : 'text-faint')} />
    </Link>
  );
}

/** Full founder section: the studio's face. */
export function FounderSection({ compact = false }) {
  return (
    <section className="py-20 sm:py-28 border-b border-line relative overflow-hidden">
      <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="stage rounded-[28px] p-8 sm:p-10 aspect-[4/5] max-w-[440px] mx-auto flex flex-col justify-between">
            <div className="stage-grid absolute inset-0 -z-[1]" />
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span>FOUNDER · {site.name.toUpperCase()}</span>
              <span>{site.location.city.toUpperCase()}, IN</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: 'linear' }} className="rounded-full p-[3px]" style={{ background: 'conic-gradient(from 0deg, #F97316, transparent 30%, #0EA5B7 60%, transparent 80%, #F97316)' }}>
                <div className="rounded-full bg-[#0B0C11] p-2">
                  <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}>
                    <FounderMonogram size={150} />
                  </motion.div>
                </div>
              </motion.div>
              <div className="mt-7 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">{founder.name}</div>
              <div className="mt-1.5 text-sm text-white/70">{founder.title}</div>
              <div className="mt-1 text-[11px] font-mono text-white/40 tracking-wide">{founder.craft}</div>
            </div>
            <div className="signature text-2xl text-[#F9B27C] text-center">— {founder.name.split(' ')[0]}</div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text">
            THE PERSON BEHIND NEXFORD
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink font-display leading-[1.08]">
            You work directly with <span className="font-serif italic font-normal text-accent-text">{founder.name}</span>.
          </h2>
          {founder.bio.map((p) => (
            <p key={p} className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">{p}</p>
          ))}
          {!compact && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl">
              {founder.handles.map((h, i) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-2.5 text-sm text-ink"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  {h}
                </motion.div>
              ))}
            </div>
          )}
          <blockquote className="border-l-2 border-accent pl-5 text-lg sm:text-xl font-serif italic text-ink max-w-2xl">
            “{founder.quote}”
          </blockquote>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-faint">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{founder.city}</span>
            <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" />{site.education.degree}</span>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={whatsappLink(`Hi ${founder.name.split(' ')[0]}, I would like to discuss a project with Nexford Digital.`)}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#128C4A] text-white text-sm font-semibold shadow-lg shadow-emerald-700/20"
            >
              <MessageCircle className="w-4 h-4" />
              Message {founder.name.split(' ')[0]} on WhatsApp
            </a>
            <Link to="/company" className="btn-tactile inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-1 border border-line text-sm font-semibold text-ink shadow-xs">
              Company & legal
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
