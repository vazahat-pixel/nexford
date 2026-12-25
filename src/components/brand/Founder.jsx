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
        background: 'conic-gradient(from 210deg, #FF5A1F, #FFC93C, #6A4BFF, #FF5A1F)',
        boxShadow: '0 0 0 2px #1C1424',
      }}
      aria-hidden="true"
    >
      <span className="absolute inset-[3px] rounded-full bg-[#1C1424] flex items-center justify-center tracking-tight">{founder.initials}</span>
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
        'group inline-flex items-center gap-3 pl-1.5 pr-4 py-1.5 rounded-full border-2 transition-[transform,box-shadow,border-color] hover:-translate-y-0.5',
        dark ? 'bg-white/5 border-white/25 hover:border-sun' : 'bg-white border-plum shadow-pop-sm hover:shadow-pop',
        className,
      )}
    >
      <FounderMonogram size={34} />
      <span className="leading-tight text-left">
        <span className={cn('block text-[13px] font-jakarta font-extrabold', dark ? 'text-white' : 'text-ink')}>{founder.name}</span>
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
    <section className="py-12 sm:py-14 border-b border-line relative overflow-hidden">
      <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative isolate overflow-hidden rounded-[22px] bg-grape text-white pop-lg p-6 sm:p-7 aspect-[4/5] max-w-[320px] mx-auto flex flex-col justify-between rotate-[-1.5deg] hover:rotate-0 transition-transform duration-300">
            <div className="dots-light absolute inset-0 -z-[1]" />
            <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-sun border-2 border-plum -z-[1]" aria-hidden="true" />
            <div className="absolute -left-8 -bottom-8 w-28 h-28 rounded-full bg-accent border-2 border-plum -z-[1]" aria-hidden="true" />
            <div className="flex items-center justify-between text-[11px] font-mono text-white/70">
              <span>FOUNDER · {site.name.toUpperCase()}</span>
              <span>{site.location.city.toUpperCase()}, IN</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 40, ease: 'linear' }} className="rounded-full p-[3px]" style={{ background: 'conic-gradient(from 0deg, #FFC93C, transparent 30%, #FF5A1F 60%, transparent 80%, #FFC93C)' }}>
                <div className="rounded-full bg-plum p-2">
                  <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}>
                    <FounderMonogram size={104} />
                  </motion.div>
                </div>
              </motion.div>
              <div className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">{founder.name}</div>
              <div className="mt-1.5 text-sm text-white/70">{founder.title}</div>
              <div className="mt-1 text-[11px] font-mono text-white/60 tracking-wide">{founder.craft}</div>
            </div>
            <div className="signature text-2xl text-sun text-center">— {founder.name.split(' ')[0]}</div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 space-y-4">
          <div className="pop-kicker">THE PERSON BEHIND NEXFORD</div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ink font-display leading-[1.1]">
            You work directly with <span className="hl hl-in">{founder.name}</span>
          </h2>
          {founder.bio.map((p) => (
            <p key={p} className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">{p}</p>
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
          <blockquote className="border-l-4 border-accent pl-5 text-lg sm:text-xl font-serif italic text-ink max-w-2xl">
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
              className="pop-btn pop-btn-green px-5 py-3 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Message {founder.name.split(' ')[0]} on WhatsApp
            </a>
            <Link to="/company" className="pop-btn pop-btn-white px-5 py-3 text-sm">
              Company & legal
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
