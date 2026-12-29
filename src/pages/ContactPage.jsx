import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Copy, Check, Phone, MessageCircle, ArrowUpRight, Send } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
import { site, founder } from '@/content/site.config';
import { copyText, cn } from '@/lib/utils';
import { FounderChip } from '@/components/brand/Founder';
import { Hl } from '@/components/ui/Pop';

const PROJECT_TYPES = ['Mobile app (Android / iOS)', 'Website', 'Business software (ERP, CRM, admin panel)', 'App + admin panel + website', 'Not sure yet'];
const BUDGETS = ['Not decided', 'Under ₹1 lakh', '₹1 – 3 lakh', '₹3 – 8 lakh', '₹8 lakh +', 'USD budget (international)'];

const first = founder.name.split(' ')[0];
const tel = `tel:${site.phone.replace(/[^0-9+]/g, '')}`;
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

const field = 'w-full px-3 py-2.5 rounded-[12px] bg-white border-2 border-plum text-sm text-ink placeholder:text-faint focus:outline-none focus:shadow-[3px_3px_0_0_rgb(var(--accent-rgb))] transition-shadow';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [sentVia, setSentVia] = useState(null);
  const [form, setForm] = useState({ name: '', reach: '', type: PROJECT_TYPES[0], budget: BUDGETS[0], message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const subject = searchParams.get('subject');
    if (subject) setForm((f) => ({ ...f, message: `I am interested in: ${subject}\n\n` }));
  }, [searchParams]);

  const summary = () =>
    [
      `Hi ${first}, I found you on the ${site.name} website.`,
      '',
      `Name: ${form.name}`,
      `Contact: ${form.reach}`,
      `Project: ${form.type}`,
      `Budget: ${form.budget}`,
      '',
      form.message.trim(),
    ].join('\n');

  // No server is involved: the client's own WhatsApp or mail app opens with every detail filled in.
  const send = (via) => (e) => {
    e.preventDefault();
    const formEl = e.currentTarget.form || e.currentTarget;
    if (formEl.reportValidity && !formEl.reportValidity()) return;
    const url =
      via === 'whatsapp'
        ? wa(summary())
        : `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(summary())}`;
    if (via === 'whatsapp') window.open(url, '_blank', 'noopener');
    else window.location.href = url;
    setSentVia(via);
  };

  const copyEmail = async () => {
    if (await copyText(site.email)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const cards = [
    { href: wa(`Hi ${first}, I would like to discuss a project with ${site.name}.`), external: true, icon: MessageCircle, tint: 'bg-[#1FBF62]', card: 'bg-mint-soft', title: 'WhatsApp', sub: site.phone, cta: 'Open chat' },
    { href: tel, icon: Phone, tint: 'bg-accent', card: 'bg-peach', title: 'Call', sub: site.phone, cta: 'Call now' },
    { href: `mailto:${site.email}`, icon: Mail, tint: 'bg-grape', card: 'bg-lilac', title: 'Email', sub: site.email, cta: 'Write email' },
  ];

  return (
    <>
      <Helmet>
        <title>{`Contact ${founder.name} | ${site.name}`}</title>
        <meta name="description" content={`Talk to ${founder.name}, founder of ${site.name}, on WhatsApp, phone or email about your app, website or software project.`} />
      </Helmet>

      <section className="relative overflow-hidden bg-sun-soft border-b-2 border-plum">
        <div className="dots absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <span className="bob-slow absolute -right-8 -top-8 w-36 h-36 rounded-full bg-mint border-2 border-plum pointer-events-none hidden md:block" aria-hidden="true" />
        <div className="shell relative pt-8 sm:pt-10 pb-10 max-w-5xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="pop-kicker"><span className="w-2 h-2 rounded-full bg-mint border border-plum" />Direct line to the founder</div>
              <h1 className="font-display text-[2.1rem] sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
                Talk to <Hl delay={0.3}>{founder.name}</Hl> directly
              </h1>
              <p className="text-sm sm:text-base text-ink/70 max-w-xl">No sales team in between. Message, call or email, or fill the short form below and it opens in WhatsApp ready to send.</p>
            </div>
            <div className="flex sm:flex-col items-center gap-2 shrink-0">
              <Model3D name="chat" className="w-32 h-32 sm:w-56 sm:h-44" />
              <FounderChip />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map(({ href, external, icon: I, tint, card, title, sub, cta }) => (
              <a
                key={title}
                href={href}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={cn('group rounded-[16px] pop pop-hover p-4 flex items-center gap-3', card)}
              >
                <span className={cn('w-11 h-11 rounded-full border-2 border-plum flex items-center justify-center shrink-0 text-white', tint)}><I className="w-5 h-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-jakarta font-extrabold text-ink">{title}</span>
                  <span className="block text-xs text-ink/70 truncate">{sub}</span>
                </span>
                <span className="w-8 h-8 rounded-full bg-white border-2 border-plum flex items-center justify-center shrink-0" aria-label={cta}><ArrowUpRight className="w-4 h-4 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="shell pt-10 pb-14 max-w-5xl space-y-6">
        <div className="rounded-[20px] bg-white pop-lg p-5 sm:p-7">
          {sentVia ? (
            <div className="py-8 text-center space-y-3 fade-in">
              <div className="w-12 h-12 rounded-full bg-mint border-2 border-plum text-white flex items-center justify-center mx-auto shadow-pop-sm"><Check className="w-6 h-6" strokeWidth={3} /></div>
              <h2 className="text-lg font-jakarta font-extrabold text-ink">{sentVia === 'whatsapp' ? 'WhatsApp is open with your details' : 'Your email app is open with your details'}</h2>
              <p className="text-sm text-muted max-w-md mx-auto">Press <strong>Send</strong> there to deliver the message to {first}. If nothing opened, use the WhatsApp, call or email buttons above.</p>
              <button type="button" onClick={() => setSentVia(null)} className="pop-btn pop-btn-white px-4 py-2 text-xs">Edit and send again</button>
            </div>
          ) : (
            <form onSubmit={send('whatsapp')} className="space-y-4">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h2 className="font-display text-2xl font-semibold text-ink">Tell {first} about your <Hl color="rgb(var(--mint-soft-rgb))">project</Hl></h2>
                <span className="text-[11px] font-jakarta font-bold px-2.5 py-1 rounded-full bg-sun border-2 border-plum text-ink">Takes about a minute</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 block">
                  <span className="text-xs font-jakarta font-bold text-ink/75">Your name</span>
                  <input required value={form.name} onChange={set('name')} placeholder="e.g. Rohit Sharma" className={field} autoComplete="name" />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs font-jakarta font-bold text-ink/75">Phone or email</span>
                  <input required value={form.reach} onChange={set('reach')} placeholder="So Vazahat can reply" className={field} autoComplete="email" />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs font-jakarta font-bold text-ink/75">What do you need?</span>
                  <select value={form.type} onChange={set('type')} className={field}>{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs font-jakarta font-bold text-ink/75">Budget (optional)</span>
                  <select value={form.budget} onChange={set('budget')} className={field}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
                </label>
              </div>
              <label className="space-y-1 block">
                <span className="text-xs font-jakarta font-bold text-ink/75">Project details</span>
                <textarea required rows={4} value={form.message} onChange={set('message')} placeholder="What should the app or software do? Who will use it? Any deadline?" className={cn(field, 'resize-none')} />
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button type="submit" className="pop-btn pop-btn-green flex-1 px-5 py-3 text-sm">
                  <MessageCircle className="w-4 h-4" /> Send on WhatsApp
                </button>
                <button type="button" onClick={send('email')} className="pop-btn pop-btn-white px-5 py-3 text-sm">
                  <Send className="w-4 h-4" /> Send by email
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-faint">
          <span>{site.location.city}, {site.location.country} · {site.location.tzLabel} · Clients across India and abroad</span>
          <button type="button" onClick={copyEmail} className="pop-btn pop-btn-white px-3 py-1.5 text-xs">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Email copied' : `Copy ${site.email}`}
          </button>
        </div>
      </div>
    </>
  );
}
