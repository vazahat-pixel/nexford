import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { GraduationCap, Code2, Cpu, ShieldCheck, Terminal, ArrowUpRight, CheckCircle2, Building2, Sparkles } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
import { site, coreStack } from '@/content/site.config';
import { customSolutions } from '@/content/customSolutions';
import { Tag } from '@/components/ui/Tag';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Nexford Digital | {site.tagline}</title>
        <meta name="description" content={`About ${site.name} - ${site.positioning}`} />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-16 max-w-4xl">
        {/* Intro */}
        <section className="relative sm:pr-56 space-y-4">
          <Model3D name="rocket" className="h-40 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 sm:h-52 sm:w-52 !mt-0" />
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>AGENCY PROFILE // NEXFORD DIGITAL</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            About {site.name}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {site.positioning}
          </p>
        </section>

        {/* Agency Leadership & Background */}
        <section className="surface p-6 sm:p-8 rounded-2xl relative space-y-6">
          <CrosshairGroup />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-text">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-ink">Engineering Studio Overview</h2>
              <p className="text-xs font-mono text-faint">Founded by {site.founder} • Indore, MP (India)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-line font-mono text-xs">
            <div className="p-4 rounded-lg bg-surface-2 border border-line">
              <div className="text-faint uppercase text-[10px] mb-1">Architecture Leadership</div>
              <div className="text-ink font-medium text-sm">{site.founder}</div>
              <div className="text-muted mt-1">{site.education.degree} ({site.education.institution})</div>
            </div>
            <div className="p-4 rounded-lg bg-surface-2 border border-line">
              <div className="text-faint uppercase text-[10px] mb-1">What we build and how</div>
              <div className="text-ink font-medium text-sm">{customSolutions.length} solution types we build</div>
              <div className="text-muted mt-1">Written scope, fixed quote, milestone delivery</div>
            </div>
          </div>
        </section>

        {/* Engineering Methodology */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-accent-text uppercase">How We Deliver</div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              Our 4 Pillars of System Reliability
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="surface p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-accent-text font-mono text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>01 // Financial & Ledger Safety</span>
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Money, inventory, and commission balances must balance atomically. Every transaction is backed by double-entry ledgers, webhook replay guards, and idempotent execution.
              </p>
            </div>

            <div className="surface p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-accent-2 font-mono text-xs font-semibold">
                <Cpu className="w-4 h-4" />
                <span>02 // Zero-Fake Full-Stack Reality</span>
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                No simulated frontend state pretending to work. Every module is connected through real REST/WebSocket endpoints, MongoDB compound indexes, and validated inputs.
              </p>
            </div>

            <div className="surface p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold">
                <Terminal className="w-4 h-4" />
                <span>03 // AI Orchestration + Strict Human Audit</span>
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                "{site.workflowStatement}" We leverage autonomous agent swarms to rapidly scaffold code, while senior architects audit edge cases, database constraints, and user flows.
              </p>
            </div>

            <div className="surface p-5 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-semibold">
                <Code2 className="w-4 h-4" />
                <span>04 // High-Contrast, Tactile UX</span>
              </div>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Every design token meets strict WCAG 2.x AA contrast standards (4.5:1 ratio). Built with fluid typography, responsive layouts, and smooth progressive enhancements.
              </p>
            </div>
          </div>
        </section>

        {/* Core Stack Matrix */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              Agency Technology Stack
            </h2>
            <Link to="/skills" className="text-xs font-mono text-accent-text hover:underline">
              View full capabilities matrix →
            </Link>
          </div>
          <p className="text-xs sm:text-sm text-muted">
            The modern, battle-tested technologies we deploy in enterprise environments:
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {coreStack.map((tech, idx) => (
              <Tag key={idx} className="text-xs font-mono py-1.5 px-3">
                {tech}
              </Tag>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="surface p-8 rounded-2xl border border-line text-center space-y-4">
          <h3 className="text-xl font-semibold text-ink">Looking to build your next enterprise system?</h3>
          <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
            Schedule a technical discovery session with Nexford Digital's solutions team.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent text-white font-mono text-xs font-semibold hover:bg-accent/90 transition-colors shadow-lg shadow-accent/20"
            >
              <span>Schedule Architecture Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
