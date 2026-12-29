import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Code2, Server, Database, Cloud, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { Tag } from '@/components/ui/Tag';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function SkillsPage() {
  const domains = [
    {
      title: 'Frontend & UI Architecture',
      icon: Code2,
      accent: 'text-accent-text',
      skills: [
        { name: 'React 18 / 19', level: 'Expert', note: 'Component composition, custom hooks, ref management' },
        { name: 'Vite & Build Tooling', level: 'Advanced', note: 'Manual chunking, Rollup configs, fast HMR' },
        { name: 'Tailwind CSS (v3 / v4)', level: 'Expert', note: 'Design tokens, custom themes, dark-mode' },
        { name: 'GSAP & Lenis', level: 'Advanced', note: 'Ticker synchronization, ScrollTrigger, smooth scroll' },
        { name: 'Three.js & React Three Fiber', level: 'Intermediate', note: '3D viewport nodes, wireframe topologies' },
        { name: 'Accessibility (WCAG 2.x AA)', level: 'Advanced', note: 'Contrast ratios, keyboard traps, aria attributes' },
      ],
      projectSlug: 'billing-erp',
      projectName: 'Billing ERP UI',
    },
    {
      title: 'Backend & Server Systems',
      icon: Server,
      accent: 'text-accent-2',
      skills: [
        { name: 'Node.js (ESM)', level: 'Expert', note: 'Native module architecture, async pipelines' },
        { name: 'Express.js Framework', level: 'Expert', note: 'Middleware chains, error guards, rate limiting' },
        { name: 'REST API Design', level: 'Expert', note: 'Idempotency keys, standardized response shapes' },
        { name: 'Authentication & RBAC', level: 'Expert', note: 'JWT access/refresh, permission trees, roles' },
        { name: 'Real-Time WebSockets', level: 'Advanced', note: 'Socket.IO rooms, Redis adapter clustering' },
        { name: 'Webhook Pipelines', level: 'Expert', note: 'HMAC signature verification, replay guards' },
      ],
      projectSlug: 'nexford-super-app',
      projectName: 'Nexford Super-App Backend',
    },
    {
      title: 'Database & Data Modeling',
      icon: Database,
      accent: 'text-emerald-400',
      skills: [
        { name: 'MongoDB & Mongoose 8', level: 'Expert', note: 'Schema constraints, population, validation' },
        { name: 'Atomic Operations', level: 'Expert', note: '$inc, $set, $push, findOneAndUpdate concurrency' },
        { name: 'Indexing & Performance', level: 'Advanced', note: 'Compound, unique, sparse, TTL indexes' },
        { name: 'Geospatial Coordinates', level: 'Advanced', note: '2dsphere indexes, $nearSphere radius queries' },
        { name: 'Double-Entry Ledger Design', level: 'Expert', note: 'Financial transaction tables, balance reconciliation' },
      ],
      projectSlug: 'billing-erp',
      projectName: 'ERP Ledger Schema',
    },
    {
      title: 'Security, Cloud & Payments',
      icon: ShieldCheck,
      accent: 'text-amber-400',
      skills: [
        { name: 'Razorpay Gateway', level: 'Expert', note: 'Order creation, webhook reconciliation, refunds' },
        { name: 'Single-Device Session Binding', level: 'Advanced', note: 'Concurrent login invalidation, deviceId tokens' },
        { name: 'Time-Bound Media Tokens', level: 'Advanced', note: 'HMAC stream URLs expiring in <= 2h' },
        { name: 'FCM Push Notifications', level: 'Advanced', note: 'Firebase Admin HTTP v1 push notifications' },
        { name: 'Cloudinary Pipeline', level: 'Advanced', note: 'WebP transcoding, responsive image delivery' },
      ],
      projectSlug: 'nexford-super-app',
      projectName: 'Nexford Super-App Security',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Technical Skills Matrix | {site.name}</title>
        <meta
          name="description"
          content="Domain-wise technical capabilities, tools, and engineering frameworks demonstrated by Vazahat Qureshi."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12 max-w-5xl">
        <div className="relative sm:pr-56 space-y-3">
          <Model3D name="gears" className="h-40 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 sm:h-52 sm:w-52 !mt-0" />
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Skills & Domain Matrix
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Every capability backed by implementation in production software and verified through automated test suites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {domains.map((dom, idx) => {
            const Icon = dom.icon;
            return (
              <div key={idx} className="surface p-6 sm:p-7 rounded-2xl relative space-y-5 flex flex-col justify-between">
                <CrosshairGroup />

                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-line">
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-5 h-5 ${dom.accent}`} />
                      <h2 className="text-base sm:text-lg font-semibold text-ink">{dom.title}</h2>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {dom.skills.map((s, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-lg bg-surface-2 border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono"
                      >
                        <div className="space-y-0.5">
                          <span className="text-ink font-medium">{s.name}</span>
                          <p className="text-[11px] text-faint font-sans">{s.note}</p>
                        </div>
                        <span className="text-[10px] uppercase text-accent-2 px-1.5 py-0.5 rounded bg-surface-3 self-start sm:self-center border border-line">
                          {s.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-line/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-faint">Demonstrated in:</span>
                  <Link
                    to={`/projects/${dom.projectSlug}`}
                    className="text-accent-text hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>{dom.projectName}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

