import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Phone, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { apps } from '@/content/apps';
import { software } from '@/content/software';
import { Model3D } from '@/components/three/Model3D';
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
    <footer data-site-footer className="relative bg-plum text-white on-dark border-t-2 border-plum">
      <div className="dots-light absolute inset-0 opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="shell relative py-12 sm:py-14">
        {/* Call-to-action strip */}
        <div className="on-light rounded-[22px] bg-sun text-ink border-2 border-white shadow-[6px_6px_0_0_rgb(var(--accent-rgb))] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <Model3D name="rocket" className="hidden lg:block w-32 h-36 -my-10 shrink-0" />
          <div className="flex-1">
            <div className="font-display font-semibold text-2xl sm:text-3xl tracking-tight leading-tight">Got an app idea? Let’s build it.</div>
            <p className="text-sm text-ink/75 mt-1">Message {first} directly. You get a reply from the person who builds it.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="pop-btn pop-btn-green px-5 py-3 text-sm">
              <MessageCircle className="w-4 h-4" /> WhatsApp {first}
            </a>
            <Link to="/contact" className="pop-btn pop-btn-white px-5 py-3 text-sm">
              Project form <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-white/15">
          <div className="md:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-[12px] bg-accent text-white flex items-center justify-center font-display font-semibold text-lg border-2 border-white -rotate-3">N</div>
              <span className="font-jakarta font-extrabold text-lg">{site.name}</span>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">{site.positioning}</p>

            <Link to="/company" className="group inline-flex items-center gap-3 rounded-2xl border-2 border-white/25 bg-white/5 pr-4 pl-1.5 py-1.5 hover:border-sun transition-colors">
              <FounderMonogram size={40} />
              <span>
                <span className="block text-sm font-jakarta font-extrabold group-hover:text-sun transition-colors">{founder.name}</span>
                <span className="block text-[11px] text-white/60">{founder.title} · {founder.craft}</span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-white/25 hover:border-sun text-xs font-mono transition-colors">
                <Phone className="w-3.5 h-3.5 text-sun" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-white/25 hover:border-sun text-xs font-mono transition-colors">
                <Mail className="w-3.5 h-3.5 text-sun" /> {site.email}
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-white/55">
              <span className="w-2 h-2 rounded-full bg-mint animate-pulse-dot" />
              {site.location.city}, {site.location.country} · {time} {site.location.tzLabel} · {site.availability}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <h4 className="font-jakarta font-extrabold text-sun text-base mb-4">{col.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(([to, label]) => (
                  <li key={to}><Link to={to} className="text-white/75 hover:text-white hover:underline decoration-sun decoration-2 underline-offset-4 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} {site.name}. Founded and run by {founder.name}.
            <span className="block sm:inline sm:ml-2">Demo screens use sample data.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/company" className="inline-flex items-center gap-1.5 hover:text-white transition-colors"><ShieldCheck className="w-3.5 h-3.5" /> Legal & documents</Link>
            <button onClick={scrollToTop} className="pop-btn pop-btn-sun px-3 py-1.5 text-xs" title="Back to top" type="button">
              Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
