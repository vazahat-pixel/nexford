import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Download, Printer, ArrowLeft, Mail, MapPin, GraduationCap, CheckCircle2, Building2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site, coreStack } from '@/content/site.config';
import { projects } from '@/content/projects';
import { customSolutions } from '@/content/customSolutions';

export function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Helmet>
        <title>Agency Capability Overview & Track Record | {site.name}</title>
        <meta name="description" content={`Engineering track record and capabilities of ${site.name} - ${site.role}`} />
      </Helmet>

      <div className="shell pt-10 pb-24 max-w-4xl space-y-8">
        {/* Top Action Bar (hidden on print) */}
        <div className="no-print flex items-center justify-between border-b border-line pb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink transition-colors cursor-pointer"
              type="button"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save Capability Deck (PDF)</span>
            </button>
          </div>
        </div>

        {/* Agency Deck Printable Container */}
        <div className="surface p-8 sm:p-12 rounded-2xl relative space-y-10 print-plain bg-[#0E0E12]">
          {/* Header */}
          <header className="border-b border-line pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-ink">{site.name}</h1>
                <p className="text-base text-accent-text font-medium mt-0.5">{site.tagline}</p>
              </div>

              <div className="text-xs font-mono text-faint sm:text-right space-y-1">
                <div>Founded by {site.founder}</div>
                <div>Headquarters: Indore, MP (India)</div>
                <div>{site.email}</div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed pt-2">
              {site.positioning}
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-faint">
              <span className="text-accent-2 font-medium">⚡ {customSolutions.length}+ Custom Systems Built</span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">🛡️ 100% Production-Grade Architecture</span>
              <span>•</span>
              <span>🚀 2-4 Weeks MVP Delivery SLA</span>
            </div>
          </header>

          {/* Core Technical Stack */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
              Core Architecture & Tech Stack
            </h2>
            <div className="p-4 rounded-xl bg-surface-2/60 border border-line text-xs font-mono text-muted leading-relaxed">
              <span className="text-ink font-semibold">Technologies: </span>
              {coreStack.join(' • ')}
            </div>
          </section>

          {/* Flagship Production Platforms */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
              Flagship Enterprise Platforms Delivered
            </h2>

            <div className="space-y-6">
              {featured.map((p) => (
                <div key={p.slug} className="space-y-2 border-l-2 border-line pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-base font-semibold text-ink">
                      {p.name}
                      {p.publicDescriptor && (
                        <span className="text-xs font-normal text-muted ml-2">
                          — {p.publicDescriptor}
                        </span>
                      )}
                    </h3>
                    <span className="text-[11px] font-mono text-accent-2 uppercase">
                      {p.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {p.summary}
                  </p>

                  {p.modules && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {p.modules.slice(0, 6).map((m, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-2 text-faint border border-line"
                        >
                          {m.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="text-[11px] font-mono text-faint pt-1">
                    Stack: {p.stack?.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 50+ Custom Solutions Summary */}
          <section className="space-y-3 border-t border-line pt-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
              50+ Custom Enterprise Solutions Capabilities
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Nexford Digital delivers custom proprietary software across 7 core domains: ERP & GST Invoicing, Hyperlocal Commerce & 10-Min Dark Stores, Mobility & Dispatch Radars, Fintech Wallets & Escrow Ledgers, DRM Video LMS, Healthcare Portals, and Enterprise AI Agents.
            </p>
          </section>

          {/* Leadership & Credentials */}
          <section className="space-y-3 border-t border-line pt-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-accent-text font-semibold">
              Principal Engineering Leadership
            </h2>
            <div className="flex items-start justify-between text-xs sm:text-sm">
              <div>
                <div className="font-semibold text-ink">{site.founder} — Lead Systems Architect</div>
                <div className="text-muted">{site.education.degree}, {site.education.institution} ({site.education.city})</div>
              </div>
              <div className="font-mono text-xs text-faint">
                Class of {site.education.completed}
              </div>
            </div>
          </section>

          {/* Verification & Truth Statement */}
          <footer className="border-t border-line pt-4 text-[11px] font-mono text-faint flex items-center justify-between">
            <span>Verified enterprise software delivery track record</span>
            <span>{site.name}</span>
          </footer>
        </div>
      </div>
    </>
  );
}
