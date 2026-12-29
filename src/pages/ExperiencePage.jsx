import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Briefcase, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { Tag } from '@/components/ui/Tag';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function ExperiencePage() {
  const experiences = [
    {
      period: '2024 — Present',
      role: 'Full-Stack Software Engineer',
      organization: 'Independent Engineering & Client Platforms',
      location: 'Indore, MP (India)',
      summary:
        'Architecting and implementing mission-critical MERN backends, real-time dispatch systems, and transactional enterprise software for Indian business clients.',
      deliverables: [
        'Built full-stack GST Billing ERP with multi-branch company setup, HSN-wise tax computation, inventory ledgers, and party balance aging.',
        'Architected and integrated the multi-module Education vertical inside the Nexford Super-App (Course player, DRM watermark, AdMob SSV, teacher ledger).',
        'Implemented real-time geolocation matching and driver dispatch pipelines using Socket.IO and geospatial MongoDB indexing.',
        'Engineered webhook verification with replay protection to prevent double credits or missed transactions.',
      ],
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Redis', 'Razorpay', 'Tailwind CSS'],
    },
    {
      period: '2023 — 2024',
      role: 'Product & Web Developer',
      organization: 'Commercial & E-Commerce Projects',
      location: 'Indore, MP (India)',
      summary:
        'Developed tailored digital commerce, dealer inventory, and specialized enterprise systems including a multi-vendor marketplace and seafood procurement platforms.',
      deliverables: [
        'Engineered multi-vendor commerce catalogs with dynamic variant pricing, cart synchronizations, and secure checkout.',
        'Created responsive admin portals with role-based permission controls and live sales telemetry.',
        'Reduced query latency by designing proper compound indexes for search and transactional collections.',
      ],
      stack: ['React', 'Node.js', 'Express', 'Mongoose', 'REST APIs', 'Cloudinary'],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Experience & Track Record | {site.name}</title>
        <meta
          name="description"
          content="Engineering roles, deliverables, and production platforms delivered by Vazahat Qureshi."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12 max-w-4xl">
        <div className="relative sm:pr-56 space-y-3">
          <Model3D name="rocket" className="h-40 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 sm:h-52 sm:w-52 !mt-0" />
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>CAREER TIMELINE</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Engineering Experience
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Track record of shipping production-hardened web applications, transaction engines, and multi-tenant architectures.
          </p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-line">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10 space-y-4">
              <div className="absolute left-2 top-2 w-3.5 h-3.5 rounded-full bg-accent border-4 border-bg" />

              <div className="surface p-6 sm:p-8 rounded-2xl relative space-y-4">
                <CrosshairGroup />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-ink">{exp.role}</h2>
                    <div className="text-sm text-accent-text font-mono mt-0.5">{exp.organization}</div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-faint">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                    <span>•</span>
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {exp.summary}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-faint uppercase">Key Deliverables</div>
                  <ul className="space-y-2">
                    {exp.deliverables.map((d, dIdx) => (
                      <li key={dIdx} className="text-xs sm:text-sm text-muted flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-line/80 flex flex-wrap gap-1.5">
                  {exp.stack.map((t, tIdx) => (
                    <Tag key={tIdx} variant="subtle" className="text-[11px]">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

