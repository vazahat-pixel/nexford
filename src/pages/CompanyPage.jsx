import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FileCheck2, FileClock, ShieldCheck, Landmark, ExternalLink, Globe2, MapPin, Building2 } from 'lucide-react';
import { site } from '@/content/site.config';
import { companyDetails, documents, engagementTerms, clientRegions, showPending } from '@/content/company';
import { FounderSection } from '@/components/brand/Founder';
import { cn } from '@/lib/utils';

const REGION_ICON = { local: MapPin, india: Building2, global: Globe2 };

function DocumentCard({ doc, i }) {
  const ready = Boolean(doc.file);
  const isImage = ready && /\.(png|jpe?g|webp)$/i.test(doc.file);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (i % 3) * 0.08, duration: 0.55 }}
      className={cn('rounded-[22px] overflow-hidden border bg-surface-1 flex flex-col', ready ? 'border-line shadow-xs' : 'border-dashed border-line-strong')}
    >
      <div className={cn('relative h-44 flex items-center justify-center', ready ? 'bg-surface-2' : 'bg-[repeating-linear-gradient(135deg,#F2EEE7_0_12px,#EDE8DF_12px_24px)]')}>
        {isImage ? (
          <img src={doc.file} alt={`${doc.title} issued to ${site.name}`} className="h-full w-full object-cover" loading="lazy" />
        ) : ready ? (
          <FileCheck2 className="w-12 h-12 text-success" />
        ) : (
          <div className="text-center px-6">
            <FileClock className="w-10 h-10 mx-auto text-faint" />
            <div className="mt-2 text-xs font-mono text-faint">Document will be published here</div>
          </div>
        )}
        <span className={cn('absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold', ready ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200')}>
          {ready ? 'On file' : 'Being added'}
        </span>
      </div>
      <div className="p-5 space-y-2 flex-1 flex flex-col">
        <h3 className="font-semibold text-ink leading-snug">{doc.title}</h3>
        <div className="text-xs text-faint flex items-start gap-1.5"><Landmark className="w-3.5 h-3.5 mt-0.5 shrink-0" />{doc.issuer}</div>
        <p className="text-sm text-muted leading-relaxed">{doc.plain}</p>
        <div className="mt-auto pt-3 flex items-center justify-between text-xs font-mono">
          <span className="text-faint">{doc.number ? `No. ${doc.number}` : 'Number: to be added'}</span>
          {ready && (
            <a href={doc.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent-text font-semibold">
              View <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function CompanyPage() {
  const docs = documents.filter((d) => d.file || showPending);

  return (
    <>
      <Helmet>
        <title>{`Company & Legal | ${site.name}`}</title>
        <meta name="description" content={`${site.name}: founder, registration details, government documents and how we work with clients in India and abroad.`} />
      </Helmet>

      <section className="stage border-b border-black/20">
        <div className="stage-grid absolute inset-0 -z-[1]" />
        <div className="shell pt-16 sm:pt-24 pb-14 max-w-4xl space-y-5">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/80">
            <ShieldCheck className="w-3.5 h-3.5 text-[#34D399]" /> Company, compliance and trust
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-white">
            The company behind
            <span className="block font-serif italic font-normal text-[#F9B27C]">every Nexford product.</span>
          </h1>
          <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
            Who runs {site.name}, how the business is registered in India, the documents behind it, and the terms we work on with every client.
          </p>
        </div>
      </section>

      <FounderSection />

      <section className="py-16 sm:py-20 border-b border-line">
        <div className="shell grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">Registration</div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">Company details</h2>
            <p className="text-sm text-muted leading-relaxed">Details shown exactly as they appear on our registration certificates.</p>
          </div>
          <div className="lg:col-span-8 rounded-[22px] border border-line bg-surface-1 overflow-hidden shadow-xs">
            {companyDetails.filter((r) => r.value || showPending).map((r, i) => (
              <div key={r.label} className={cn('grid sm:grid-cols-[220px_1fr] gap-1 px-5 py-4', i > 0 && 'border-t border-line')}>
                <div className="text-xs font-mono text-faint uppercase tracking-wide pt-0.5">{r.label}</div>
                <div className={cn('text-sm', r.value ? 'text-ink font-semibold' : 'text-faint italic')}>{r.value || 'To be added'}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {docs.length > 0 && (
        <section className="py-16 sm:py-20 border-b border-line bg-surface-2/50">
          <div className="shell space-y-10">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono text-faint uppercase tracking-wider">Government documents</div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">Registrations and certificates</h2>
              <p className="text-muted leading-relaxed">Copies of our registrations with Indian government bodies. Click any document to view it. Sensitive numbers may be partly masked.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {docs.map((d, i) => <DocumentCard key={d.id} doc={d} i={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20 border-b border-line">
        <div className="shell space-y-10">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">Working together</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">Clear terms, in plain language</h2>
            <p className="text-muted leading-relaxed">The full terms are in the agreement we sign. This is the short version.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {engagementTerms.map((t, i) => (
              <motion.div key={t.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.07 }} className="rounded-[20px] border border-line bg-surface-1 p-6 shadow-xs">
                <div className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="mt-2 font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{t.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="shell grid md:grid-cols-3 gap-5">
          {clientRegions.map((r, i) => {
            const I = REGION_ICON[r.id];
            return (
              <motion.div key={r.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="rounded-[22px] border border-line bg-surface-1 p-6 shadow-xs">
                <I className="w-6 h-6 text-accent" />
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">{r.title}</h3>
                <div className="text-xs font-mono text-faint">{r.where}</div>
                <ul className="mt-4 space-y-2">
                  {r.points.map((p) => <li key={p} className="text-sm text-muted flex gap-2"><span className="text-accent">•</span>{p}</li>)}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
