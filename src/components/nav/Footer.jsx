import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Terminal, ShieldCheck, MessageCircle, Phone, Mail } from 'lucide-react';
import { site, routes } from '@/content/site.config';
import { customSolutions } from '@/content/customSolutions';
import { scrollToTop } from '@/lib/lenis';

export function Footer() {
  const [time, setTime] = useState('');

  const whatsappUrl = `https://wa.me/919179900000?text=${encodeURIComponent(
    'Hi Nexford Digital team, I would like to discuss a custom software engineering project.',
  )}`;

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: site.location.timezone || 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime('');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer data-site-footer className="border-t border-line bg-surface-2/70 relative mt-24">
      <div className="shell py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-line">
          {/* Col 1: Bio / Positioning */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-surface-1 border border-line flex items-center justify-center font-mono font-bold text-accent-text text-xs shadow-xs">
                NX
              </div>
              <span className="font-bold text-ink text-base">{site.name}</span>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              {site.positioning}
            </p>

            {/* Fast Contact Action Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-mono font-semibold shadow-xs hover:brightness-105"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-line text-xs font-mono text-ink shadow-xs"
              >
                <Phone className="w-3.5 h-3.5 text-accent-text" />
                <span>{site.phone}</span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-surface-3 border border-line text-xs font-mono text-ink shadow-xs"
              >
                <Mail className="w-3.5 h-3.5 text-accent-2" />
                <span>{site.email}</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-faint pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse-dot" />
                <span>Indore, IN (IST): {time || '18:15:00'}</span>
              </span>
              <span>•</span>
              <span>{customSolutions.length}+ Systems Cataloged</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4 font-bold">
              Index
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {routes.slice(0, 5).map((r) => (
                <li key={r.path}>
                  <Link
                    to={r.path}
                    className="text-muted hover:text-accent-text transition-colors"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Architecture & Extras */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-ink mb-4 font-bold">
              Explore Systems
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              {routes.slice(5).map((r) => (
                <li key={r.path}>
                  <Link
                    to={r.path}
                    className="text-muted hover:text-accent-text transition-colors"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-faint">
          <div>
            © {new Date().getFullYear()} {site.name}. All enterprise software architectures engineered for production scale.
          </div>

          <div className="flex items-center gap-4">
            <span>React 18 · Vite · GSAP · Lenis · Three.js</span>
            <button
              onClick={scrollToTop}
              className="btn-tactile flex items-center gap-1 text-muted hover:text-ink transition-colors cursor-pointer"
              title="Back to top"
              type="button"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
