import React, { useState, useEffect, useRef } from 'react';
import { Eye, Maximize2, Sparkles, X, ArrowUpRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/motion/ScrollReveal';

const showcaseScreens = [
  {
    title: 'Nexford Billing ERP',
    tag: 'GST & Accounting',
    image: '/assets/projects/nexford-billing-erp.jpg',
    slug: 'billing-erp',
    caption: 'Intra/Inter-State GST Invoicing, HSN computation & double-entry party ledger statements.',
    accent: 'from-indigo-500/20 to-purple-500/10',
  },
  {
    title: 'Nexford Quick Commerce',
    tag: '10-Min Delivery',
    image: '/assets/projects/nexford-quick-commerce.jpg',
    slug: 'quick-commerce',
    caption: 'Dark-store hyperlocal inventory sync, live rider route map & sub-second order dispatch.',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    title: 'Nexford Super-App & Mobility',
    tag: 'Fleet & Dispatch',
    image: '/assets/projects/nexford-mobility.jpg',
    slug: 'nexford-super-app',
    caption: 'Real-time GPS taxi matching radar, driver acceptance ringtone push & trip telemetry.',
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    title: 'Nexford EdTech LMS',
    tag: 'DRM Video Classroom',
    image: '/assets/projects/nexford-edtech.jpg',
    slug: 'nexford-edtech',
    caption: 'Interactive video player with dynamic anti-piracy watermarking & curriculum drawer.',
    accent: 'from-sky-500/20 to-blue-500/10',
  },
  {
    title: 'Nexford Fisheries ERP',
    tag: 'Supply Chain & IoT',
    image: '/assets/projects/nexford-fisheries-erp.jpg',
    slug: 'seafood-erp',
    caption: 'Blast chiller temperature telemetry, weighing scale readouts & export batch tracking.',
    accent: 'from-cyan-500/20 to-indigo-500/10',
  },
];

export function AnimatedShowcaseMarquee() {
  const [selectedScreen, setSelectedScreen] = useState(null);
  const [scrollSpeed, setScrollSpeed] = useState(1);
  const lastScrollY = useRef(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY.current);
      lastScrollY.current = currentScrollY;

      if (delta > 3) {
        setScrollSpeed(2.4);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
          setScrollSpeed(1);
        }, 350);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const marqueeItems = [...showcaseScreens, ...showcaseScreens, ...showcaseScreens];

  return (
    <section className="py-24 border-y border-line/60 bg-gradient-to-b from-transparent via-surface-2/30 to-transparent overflow-hidden relative">
      <div className="shell mb-12">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text shadow-xs">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>LIVE SYSTEM SCREENS // PARALLAX MULTI-STREAM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink font-display">
              Engineered Interfaces in Motion
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Real dark-mode dashboards built for enterprise operations. Speed accelerates dynamically with your scroll speed. Hover or click to zoom.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-1 border border-line text-xs font-mono text-faint shadow-xs">
              <Zap className={`w-3.5 h-3.5 ${scrollSpeed > 1 ? 'text-amber-500 fill-amber-500 animate-bounce' : 'text-faint'}`} />
              <span>{scrollSpeed > 1 ? 'Scroll Boost: 2.4x Active' : 'Scroll to accelerate track'}</span>
            </span>
          </div>
        </ScrollReveal>
      </div>

      {/* Marquee Container with edge fading masks */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        {/* Track 1: Normal Left */}
        <div
          className="animate-marquee flex gap-6 py-4"
          style={{ animationDuration: `${46 / scrollSpeed}s` }}
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`track1-${idx}`}
              onClick={() => setSelectedScreen(item)}
              className="btn-tactile group/card w-[360px] sm:w-[460px] shrink-0 rounded-2xl glass-card p-3.5 sm:p-4.5 border border-black/[0.08] hover:border-accent/60 shadow-[0_4px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(79,70,229,0.18)] transition-all duration-300 cursor-pointer relative bg-white/90"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-line/60 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
                  <span className="font-bold text-ink truncate text-xs sm:text-sm">{item.title}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-2 text-accent-text border border-line text-[11px] font-semibold">
                  {item.tag}
                </span>
              </div>

              {/* Card Screenshot Preview with Glow */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0A0C] shadow-inner group-hover/card:shadow-[0_0_30px_rgba(79,70,229,0.25)] transition-shadow duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="px-4 py-2 rounded-xl bg-surface-1 border border-line text-ink text-xs font-mono font-bold flex items-center gap-2 shadow-2xl transform translate-y-2 group-hover/card:translate-y-0 transition-transform">
                    <Maximize2 className="w-3.5 h-3.5 text-accent" />
                    Inspect UI Fullscreen
                  </span>
                </div>
              </div>

              {/* Caption */}
              <p className="text-xs text-muted line-clamp-2 mt-3 leading-relaxed font-sans">
                {item.caption}
              </p>
            </div>
          ))}
        </div>

        {/* Track 2: Reverse Right */}
        <div
          className="animate-marquee-reverse flex gap-6 py-2"
          style={{ animationDuration: `${52 / scrollSpeed}s` }}
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`track2-${idx}`}
              onClick={() => setSelectedScreen(item)}
              className="btn-tactile group/card w-[360px] sm:w-[460px] shrink-0 rounded-2xl glass-card p-3.5 sm:p-4.5 border border-black/[0.08] hover:border-accent/60 shadow-[0_4px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(79,70,229,0.18)] transition-all duration-300 cursor-pointer relative bg-white/90"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-line/60 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot" />
                  <span className="font-bold text-ink truncate text-xs sm:text-sm">{item.title}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                  Verified Interface
                </span>
              </div>

              {/* Card Screenshot Preview */}
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0A0C] shadow-inner group-hover/card:shadow-[0_0_30px_rgba(79,70,229,0.25)] transition-shadow duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="px-4 py-2 rounded-xl bg-surface-1 border border-line text-ink text-xs font-mono font-bold flex items-center gap-2 shadow-2xl transform translate-y-2 group-hover/card:translate-y-0 transition-transform">
                    <Maximize2 className="w-3.5 h-3.5 text-accent" />
                    Inspect UI Fullscreen
                  </span>
                </div>
              </div>

              {/* Caption */}
              <p className="text-xs text-muted line-clamp-2 mt-3 leading-relaxed font-sans">
                {item.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen UI Lightbox Modal */}
      {selectedScreen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-ink/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div
            className="fixed inset-0 -z-10"
            onClick={() => setSelectedScreen(null)}
            aria-hidden="true"
          />

          <div className="relative max-w-5xl w-full max-h-[92vh] rounded-3xl surface-raised border border-white/20 shadow-2xl overflow-hidden flex flex-col bg-surface-1 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-surface-2/80 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-accent" />
                <span className="font-bold text-ink text-base font-sans">{selectedScreen.title}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-surface-3 text-accent-text font-semibold">
                  {selectedScreen.tag}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to={`/projects/${selectedScreen.slug}`}
                  className="btn-tactile px-3.5 py-1.5 rounded-lg bg-accent text-white font-mono text-xs font-semibold flex items-center gap-1 shadow-md shadow-accent/20"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  onClick={() => setSelectedScreen(null)}
                  className="btn-tactile p-1.5 rounded-lg hover:bg-surface-3 text-faint hover:text-ink cursor-pointer"
                  type="button"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto p-4 sm:p-6 bg-[#0A0A0C]">
              <img
                src={selectedScreen.image}
                alt={selectedScreen.title}
                className="w-full h-auto rounded-2xl object-contain shadow-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
