import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FileCheck2, FileClock, ShieldCheck, Landmark, ExternalLink, Globe2, MapPin, Building2 } from 'lucide-react';
import { site } from '@/content/site.config';
import { companyDetails, documents, engagementTerms, clientRegions, showPending } from '@/content/company';
import { FounderSection } from '@/components/brand/Founder';
import { Hl, PopHead } from '@/components/ui/Pop';
import { Model3D } from '@/components/three/Model3D';
import { cn } from '@/lib/utils';

const REGION_ICON = { local: MapPin, india: Building2, global: Globe2 };
const REGION_TINT = { local: 'bg-sun-soft', india: 'bg-mint-soft', global: 'bg-lilac' };
const REGION_DOT = { local: 'bg-sun', india: 'bg-mint', global: 'bg-grape' };
const TERM_TINTS = ['bg-white', 'bg-peach', 'bg-white', 'bg-mint-soft', 'bg-white', 'bg-lilac'];

function DocumentCard({ doc, i }) {
  const ready = Boolean(doc.file);
  const isImage = ready && /\.(png|jpe?g|webp)$/i.test(doc.file);
  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (i % 3) * 0.08, duration: 0.45 }}
      className={cn('rounded-[18px] overflow-hidden bg-white flex flex-col', ready ? 'pop pop-hover' : 'border-2 border-dashed border-plum')}
    >
      <div className={cn('relative h-40 flex items-center justify-center border-b-2 border-plum', ready ? 'bg-mint-soft' : 'bg-[repeating-linear-gradient(135deg,#FFF1C2_0_12px,#FFF8EE_12px_24px)]', !ready && 'border-dashed')}>
        {isImage ? (
          <img src={doc.file} alt={`${doc.title} issued to ${site.name}`} className="h-full w-full object-cover" loading="lazy" />
        ) : ready ? (
          <FileCheck2 className="w-12 h-12 text-ink" />
        ) : (
          <div className="text-center px-6">
            <FileClock className="w-10 h-10 mx-auto text-ink/50" />
            <div className="mt-2 text-xs font-mono text-ink/60">Document will be published here</div>
          </div>
        )}
        <span className={cn('absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10.5px] font-jakarta font-extrabold border-2 border-plum text-ink', ready ? 'bg-mint' : 'bg-sun')}>
          {ready ? 'On file' : 'Being added'}
        </span>
      </div>
      <div className="p-4 space-y-2 flex-1 flex flex-col">
        <h3 className="font-jakarta font-extrabold text-ink leading-snug">{doc.title}</h3>
        <div className="text-xs text-ink/60 flex items-start gap-1.5"><Landmark className="w-3.5 h-3.5 mt-0.5 shrink-0" />{doc.issuer}</div>
        <p className="text-sm text-muted leading-relaxed">{doc.plain}</p>
        <div className="mt-auto pt-3 flex items-center justify-between text-xs font-mono">
          <span className="text-faint">{doc.number ? `No. ${doc.number}` : 'Number: to be added'}</span>
          {ready && (
            <a href={doc.file} target="_blank" rel="noreferrer" className="pop-btn pop-btn-white px-2.5 py-1 text-[11px]">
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

      <section className="relative overflow-hidden bg-mint-soft border-b-2 border-plum">
        <div className="dots absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <span className="bob-slow absolute -right-10 top-10 w-40 h-40 rounded-full bg-mint border-2 border-plum pointer-events-none hidden md:block" aria-hidden="true" />
        <span className="bob absolute right-[18%] bottom-6 w-14 h-14 rounded-[12px] bg-sun border-2 border-plum rotate-12 pointer-events-none hidden lg:block" aria-hidden="true" />
        <Model3D name="tower" className="absolute right-[4%] top-3 bottom-3 w-[300px] hidden xl:block" />
        <div className="shell relative pt-10 sm:pt-12 pb-10 max-w-4xl space-y-4">
          <span className="pop-kicker"><ShieldCheck className="w-3.5 h-3.5" /> Company, compliance and trust</span>
          <h1 className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight leading-[1.1] text-ink">
            The company behind <Hl delay={0.35} className="whitespace-normal">every Nexford product.</Hl>
          </h1>
          <p className="text-base sm:text-lg text-ink/70 leading-relaxed max-w-2xl">
            Who runs {site.name}, how the business is registered in India, the documents behind it, and the terms we work on with every client.
          </p>
        </div>
      </section>

      <FounderSection />

      <section className="pt-12 sm:pt-14 pb-20">
        <div className="shell grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <PopHead kicker="Registration" title="Company" accent="details" body="Details shown exactly as they appear on our registration certificates." />
          </div>
          <div className="lg:col-span-8 rounded-[18px] bg-white pop-lg overflow-hidden">
            {companyDetails.filter((r) => r.value || showPending).map((r, i) => (
              <div key={r.label} className={cn('grid sm:grid-cols-[220px_1fr] gap-1 px-5 py-3.5', i > 0 && 'border-t-2 border-plum/10', i % 2 === 1 && 'bg-sun-soft/50')}>
                <div className="text-xs font-jakarta font-extrabold text-ink/60 uppercase tracking-wide pt-0.5">{r.label}</div>
                <div className={cn('text-sm', r.value ? 'text-ink font-semibold' : 'text-faint italic')}>{r.value || 'To be added'}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {docs.length > 0 && (
        <section className="pt-12 sm:pt-14 pb-20 border-t-2 border-plum bg-sun-soft">
          <div className="shell space-y-10">
            <PopHead
              kicker="Government documents"
              title="Registrations and"
              accent="certificates"
              accentColor="#FFFFFF"
              body="Copies of our registrations with Indian government bodies. Click any document to view it. Sensitive numbers may be partly masked."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {docs.map((d, i) => <DocumentCard key={d.id} doc={d} i={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="band band-slant-r bg-plum text-white on-dark pb-14" style={{ '--slant': '36px' }}>
        <div className="dots-light absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="shell relative space-y-10">
          <PopHead dark kicker="Working together" title="Clear terms," accent="in plain language" body="The full terms are in the agreement we sign. This is the short version." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {engagementTerms.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.07 }}
                className={cn('on-light rounded-[16px] border-2 border-white p-5 shadow-[5px_5px_0_0_rgb(var(--sun-rgb))]', TERM_TINTS[i % TERM_TINTS.length])}
              >
                <span className="inline-flex w-8 h-8 rounded-full bg-sun border-2 border-plum items-center justify-center text-xs font-jakarta font-extrabold text-ink">{i + 1}</span>
                <h3 className="mt-3 font-jakarta font-extrabold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-sm text-ink/70 leading-relaxed">{t.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14">
        <div className="shell space-y-8">
          <PopHead kicker="Who we work with" title="Clients near and" accent="far" />
          <div className="grid md:grid-cols-3 gap-5">
            {clientRegions.map((r, i) => {
              const I = REGION_ICON[r.id];
              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn('rounded-[18px] pop pop-hover p-5', REGION_TINT[r.id] || 'bg-white')}
                >
                  <span className="w-11 h-11 rounded-full bg-white border-2 border-plum flex items-center justify-center"><I className="w-5 h-5 text-ink" /></span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{r.title}</h3>
                  <div className="text-xs font-mono text-ink/60">{r.where}</div>
                  <ul className="mt-4 space-y-2">
                    {r.points.map((p) => (
                      <li key={p} className="text-sm text-ink/80 flex gap-2">
                        <span className={cn('mt-1.5 w-2 h-2 shrink-0 rounded-full border border-plum', REGION_DOT[r.id] || 'bg-accent')} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
