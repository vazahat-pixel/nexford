import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Phone, Mail, ShieldCheck } from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { apps } from '@/content/apps';
import { software } from '@/content/software';
import { FounderMonogram } from '@/components/brand/Founder';
import { scrollToTop } from '@/lib/lenis';

const COLUMNS = [
  {
    title: 'Work',
    links: [
      ['/apps', `Mobile apps (${apps.length})`],
      ['/software', `Websites & software (${software.length})`],
      ['/projects', 'Case studies'],
      ['/systems', 'Systems showroom'],
      ['/architecture', 'Architecture'],
    ],
  },
  {
    title: 'Studio',
    links: [
      ['/company', 'Company & legal'],
      ['/about', 'About'],
      ['/resume', 'Studio overview'],
      ['/lab', 'UI lab'],
      ['/contact', 'Contact'],
    ],
  },
];

export function Footer() {
  const [time, setTime] = useState('');
  const first = founder.name.split(' ')[0];
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${first}, I would like to discuss a project with Nexford Digital.`)}`;

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: site.location.timezone, hour: '2-digit', minute: '2-digit', hour12: true });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer data-site-footer className="border-t border-line bg-surface-2/70 relative">
      <div className="shell py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line">
          <div className="md:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#121110] text-white flex items-center justify-center font-display font-bold text-sm relative overflow-hidden">
                <span className="absolute inset-0 bg-gradient-to-br from-[#F97316]/70 via-transparent to-[#0E6E86]/60" />
                <span className="relative">N</span>
              </div>
              <span className="font-bold text-ink text-base">{site.name}</span>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">{site.positioning}</p>

            <Link to="/company" className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface-1 pr-4 pl-1.5 py-1.5 hover:border-line-strong transition-colors">
              <FounderMonogram size={40} />
              <span>
                <span className="block text-sm font-semibold text-ink group-hover:text-accent-text transition-colors">{founder.name}</span>
                <span className="block text-[11px] text-faint">{founder.title} · {founder.craft}</span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#128C4A] text-white text-xs font-semibold">
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp {first}
              </a>
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`} className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 border border-line text-xs font-mono text-ink">
                <Phone className="w-3.5 h-3.5 text-accent-text" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 border border-line text-xs font-mono text-ink">
                <Mail className="w-3.5 h-3.5 text-accent-2" /> {site.email}
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-faint">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse-dot" />
              {site.location.city}, {site.location.country} · {time} {site.location.tzLabel} · {site.availability}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4 font-bold">{col.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(([to, label]) => (
                  <li key={to}><Link to={to} className="text-muted hover:text-accent-text transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-faint">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {site.name}. Founded and run by {founder.name}.
            <span className="block sm:inline sm:ml-2">Demo screens use sample data.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/company" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"><ShieldCheck className="w-3.5 h-3.5" /> Legal & documents</Link>
            <button onClick={scrollToTop} className="btn-tactile flex items-center gap-1 text-muted hover:text-ink transition-colors" title="Back to top" type="button">
              Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
