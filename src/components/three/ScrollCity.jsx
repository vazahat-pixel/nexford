import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Check, Smartphone, Monitor, MessageCircle, SkipForward } from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { apps, appBySlug } from '@/content/apps';
import { software } from '@/content/software';
import { PhoneDemo } from '@/components/demo/ProductDemo';
import { FounderChip, whatsappLink } from '@/components/brand/Founder';
import { Hl, WordsReveal } from '@/components/ui/Pop';
import { cn } from '@/lib/utils';

const first = founder.name.split(' ')[0];
// Same order as STOPS in src/three/city.js. side is where the 3D shop stands, so the card takes the other side.
const TOUR = [
  { slug: 'nexford-ride', label: 'Taxi', line: 'Book a cab, track the driver, pay by UPI.', side: 1 },
  { slug: 'nexford-food', label: 'Food', line: 'Restaurant accepts, rider picks up, customer watches it move.', side: -1 },
  { slug: 'nexford-quick', label: 'Grocery', line: 'Dark store packs the order and the rider is out in minutes.', side: 1 },
  { slug: 'nexford-porter', label: 'Porter', line: 'Mini trucks and tempos, booked with a clear fare.', side: -1 },
  { slug: 'nexford-home-services', label: 'Services', line: 'AC, plumbing, cleaning. Pick a slot, get a verified pro.', side: 1 },
  { slug: 'nexford-stays', label: 'Hotel', line: 'Search, see the room, book the stay.', side: -1 },
].map((t) => ({ ...t, app: appBySlug(t.slug) }));
const N = TOUR.length;
const SCREENS = 7.6 * 0.92; // scroll length in viewport heights

function StopCard({ stop, i, show }) {
  const { app } = stop;
  return (
    <div
      className={cn(
        'absolute z-20 inset-x-3 bottom-[76px] sm:inset-x-6 sm:bottom-20 lg:inset-x-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:w-[min(44vw,590px)] city-card',
        stop.side === 1 ? 'lg:left-[5vw] city-card-l' : 'lg:right-[5vw] city-card-r',
      )}
      data-show={show}
      inert={show ? undefined : ''}
    >
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="shrink-0 w-[92px] sm:w-[150px] lg:w-[208px] city-phone">
          <PhoneDemo app={app} caption={false} ms={1900} />
        </div>
        <div className="min-w-0 flex-1 rounded-[20px] bg-white pop-lg p-3.5 sm:p-5 space-y-2 sm:space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-jakarta font-extrabold text-ink">
            <span className="px-2.5 py-1 rounded-full border-2 border-plum text-white" style={{ background: app.g1 }}>Stop {i + 1} of {N}</span>
            <span className="text-faint">{stop.label}</span>
          </div>
          <h2 className="font-display font-semibold text-xl sm:text-[1.9rem] leading-[1.1] tracking-tight text-ink">{app.name}</h2>
          <p className="text-[13px] sm:text-[15px] text-muted leading-snug">{stop.line}</p>
          <ul className="hidden sm:block space-y-1.5">
            {app.features.slice(0, 3).map((f) => <li key={f} className="flex gap-2 text-[13px] text-ink/80"><Check className="w-4 h-4 shrink-0 text-success" strokeWidth={3} />{f}</li>)}
          </ul>
          <Link to={`/apps/${app.slug}`} className="pop-btn pop-btn-orange px-3.5 sm:px-4 py-2 sm:py-2.5 text-[12.5px] sm:text-sm">Open live demo <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  );
}

/** Home hero: a 3D city you drive through by scrolling. Every stop is one real app demo. */
export function ScrollCity({ onFail }) {
  const wrap = useRef(null);
  const stage = useRef(null);
  const canvas = useRef(null);
  const api = useRef(null);
  const bar = useRef(null);
  const [stop, setStop] = useState(-1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dead = false; let visible = true;
    const el = stage.current;
    const progress = () => {
      const r = wrap.current.getBoundingClientRect();
      return Math.min(1, Math.max(0, (el.getBoundingClientRect().top - r.top) / Math.max(1, r.height - el.clientHeight)));
    };
    const onScroll = () => {
      if (!wrap.current) return; // the section can unmount before this listener is removed
      const p = progress();
      api.current?.setProgress(p);
      if (bar.current) bar.current.style.transform = `scaleY(${p})`;
    };
    const onMove = (e) => api.current?.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    const sync = () => { if (!api.current) return; if (visible && !document.hidden) api.current.start(); else api.current.stop(); };
    const ro = new ResizeObserver(() => { api.current?.resize(el.clientWidth, el.clientHeight); onScroll(); });
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); });

    (async () => {
      try {
        const [{ createCity }] = await Promise.all([
          import('@/three/city'),
          Promise.race([document.fonts?.load?.('800 40px "Plus Jakarta Sans"'), new Promise((r) => { setTimeout(r, 1200); })]),
        ]);
        if (dead) return;
        const city = createCity(canvas.current, { mobile: window.matchMedia('(max-width: 900px), (pointer: coarse)').matches, onStop: (s) => setStop(s) });
        api.current = city;
        city.resize(el.clientWidth, el.clientHeight);
        city.setProgress(progress(), true);
        city.renderOnce();
        if (import.meta.env.DEV) window.__city = city;
        ro.observe(el); io.observe(el);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('visibilitychange', sync);
        canvas.current.addEventListener('webglcontextlost', () => { if (!dead) onFail?.(); });
        sync(); onScroll(); setReady(true);
      } catch (err) {
        console.error('3D city could not start', err);
        if (!dead) onFail?.();
      }
    })();
    return () => {
      dead = true; ro.disconnect(); io.disconnect();
      window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', sync);
      api.current?.dispose(); api.current = null;
    };
  }, [onFail]);

  const goTo = useCallback((i) => {
    const p = api.current ? api.current.progressOf(i) : 0;
    const r = wrap.current.getBoundingClientRect();
    const nav = document.querySelector('[data-site-nav]')?.offsetHeight || 0;
    window.scrollTo({ top: window.scrollY + r.top - nav + p * (r.height - stage.current.clientHeight), behavior: 'smooth' });
  }, []);
  const skip = () => { const b = wrap.current.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + b.bottom - 60, behavior: 'smooth' }); };

  return (
    <section ref={wrap} className="relative border-b-2 border-plum" style={{ height: `calc(${(SCREENS * 100).toFixed(0)}vh + 100vh)` }} aria-label="3D tour of Nexford apps">
      <div ref={stage} className="sticky top-[var(--nav-h)] h-[calc(100svh-var(--nav-h))] overflow-hidden bg-[#FFE9C9]">
        <canvas ref={canvas} className={cn('absolute inset-0 w-full h-full transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')} aria-hidden="true" />

        {/* Opening */}
        <div className="absolute inset-0 z-10 city-intro pointer-events-none" data-show={stop === -1} inert={stop === -1 ? undefined : ''}>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,240,216,0.96)_0%,rgba(255,240,216,0.9)_46%,rgba(255,240,216,0)_66%)] lg:bg-[linear-gradient(90deg,rgba(255,240,216,0.97)_0%,rgba(255,240,216,0.9)_36%,rgba(255,240,216,0)_58%)]" aria-hidden="true" />
          <div className="shell relative h-full flex items-start lg:items-center pt-14 lg:pt-0">
            <div className="pointer-events-auto max-w-[600px] space-y-4 sm:space-y-5">
              <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-plum shadow-pop-sm text-[12px] font-jakarta font-bold text-ink">
                <span className="w-2.5 h-2.5 rounded-full bg-mint border border-plum" />{site.eyebrow}
              </div>
              <h1 className="font-display text-[2.3rem] leading-[1.05] sm:text-[3.2rem] lg:text-[3.9rem] font-semibold tracking-tight text-ink">
                <WordsReveal text="Apps and software" className="block" />
                <span className="block"><WordsReveal text="that run" delay={0.15} /> <Hl delay={0.6}>real businesses.</Hl></span>
              </h1>
              <p className="text-[14.5px] sm:text-base text-ink/80 leading-relaxed max-w-lg">
                {site.name} builds Android and iOS apps, websites and business software. Scroll to drive through the city and see each app at work.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/apps" className="pop-btn pop-btn-orange px-4 sm:px-6 py-2.5 sm:py-3.5 text-[13px] sm:text-sm"><Smartphone className="w-4 h-4" /> See {apps.length} mobile apps</Link>
                <Link to="/software" className="pop-btn pop-btn-white px-4 sm:px-6 py-2.5 sm:py-3.5 text-[13px] sm:text-sm"><Monitor className="w-4 h-4" /> Websites & software</Link>
              </div>
              <div className="hidden sm:block"><FounderChip /></div>
            </div>
          </div>
        </div>

        {TOUR.map((t, i) => <StopCard key={t.slug} stop={t} i={i} show={stop === i} />)}

        {/* Finale */}
        <div className="absolute z-20 inset-x-3 bottom-[76px] lg:bottom-8 flex justify-center city-card city-card-up" data-show={stop === N} inert={stop === N ? undefined : ''}>
          <div className="rounded-[22px] bg-sun pop-lg p-5 sm:p-6 max-w-3xl w-full flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-ink leading-tight">One city. Next stop: your app.</h2>
              <p className="text-sm text-ink/75 mt-1">{apps.length} apps and {software.length} web systems to explore. Tell {first} which one you need.</p>
            </div>
            <a href={whatsappLink(`Hi ${first}, I saw the 3D city on your website. I want to discuss an app.`)} target="_blank" rel="noreferrer" className="pop-btn pop-btn-green px-5 py-3 text-sm shrink-0"><MessageCircle className="w-4 h-4" /> WhatsApp {first}</a>
          </div>
        </div>

        {/* Route rail */}
        <nav className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 rounded-full bg-white pop-sm py-3 px-2" aria-label="Tour stops">
          <span className="absolute top-5 bottom-5 w-1 rounded-full bg-plum/15 overflow-hidden"><span ref={bar} className="block w-full h-full bg-accent origin-top" style={{ transform: 'scaleY(0)' }} /></span>
          {[{ label: 'Start' }, ...TOUR, { label: 'Nexford' }].map((t, k) => (
            <button key={t.label} type="button" onClick={() => goTo(k - 1)} aria-label={`Go to ${t.label}`} aria-current={stop === k - 1} className="group relative w-4 h-4 rounded-full border-2 border-plum bg-white aria-[current=true]:bg-accent aria-[current=true]:scale-125 transition-transform">
              <span className="absolute right-7 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-plum text-white text-[11px] font-jakarta font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-events-none">{t.label}</span>
            </button>
          ))}
        </nav>

        <div className={cn('absolute z-20 left-1/2 -translate-x-1/2 bottom-4 sm:bottom-6 transition-opacity duration-300', stop === -1 ? 'opacity-100' : 'opacity-0 pointer-events-none')}>
          <button type="button" onClick={() => goTo(0)} className="pop-btn pop-btn-ink px-4 py-2.5 text-[13px]"><ChevronDown className="w-4 h-4 animate-bounce" /> Scroll to drive</button>
        </div>
        <button type="button" onClick={skip} className={cn('absolute z-30 top-3 right-3 sm:top-4 sm:right-4 pop-btn pop-btn-white px-3 py-1.5 text-[12px] transition-opacity', stop === N ? 'opacity-0 pointer-events-none' : 'opacity-100')}><SkipForward className="w-3.5 h-3.5" /> Skip tour</button>
      </div>
    </section>
  );
}
