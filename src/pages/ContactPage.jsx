import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Copy, Check, Phone, MessageCircle, ArrowUpRight, Send } from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { copyText, cn } from '@/lib/utils';
import { FounderChip } from '@/components/brand/Founder';

const PROJECT_TYPES = ['Mobile app (Android / iOS)', 'Website', 'Business software (ERP, CRM, admin panel)', 'App + admin panel + website', 'Not sure yet'];
const BUDGETS = ['Not decided', 'Under ₹1 lakh', '₹1 – 3 lakh', '₹3 – 8 lakh', '₹8 lakh +', 'USD budget (international)'];

const first = founder.name.split(' ')[0];
const tel = `tel:${site.phone.replace(/[^0-9+]/g, '')}`;
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

const field = 'w-full px-3 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-shadow';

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
    { href: wa(`Hi ${first}, I would like to discuss a project with ${site.name}.`), external: true, icon: MessageCircle, tint: 'bg-[#128C4A]/10 text-[#128C4A]', title: 'WhatsApp', sub: site.phone, cta: 'Open chat' },
    { href: tel, icon: Phone, tint: 'bg-accent/10 text-accent-text', title: 'Call', sub: site.phone, cta: 'Call now' },
    { href: `mailto:${site.email}`, icon: Mail, tint: 'bg-sky-500/10 text-accent-2', title: 'Email', sub: site.email, cta: 'Write email' },
  ];

  return (
    <>
      <Helmet>
        <title>{`Contact ${founder.name} | ${site.name}`}</title>
        <meta name="description" content={`Talk to ${founder.name}, founder of ${site.name}, on WhatsApp, phone or email about your app, website or software project.`} />
      </Helmet>

      <div className="shell pt-8 sm:pt-10 pb-14 max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Talk to <span className="font-serif italic font-normal text-accent-text">{founder.name}</span> directly
            </h1>
            <p className="text-sm sm:text-base text-muted max-w-xl">No sales team in between. Message, call or email, or fill the short form below and it opens in WhatsApp ready to send.</p>
          </div>
          <FounderChip />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {cards.map(({ href, external, icon: I, tint, title, sub, cta }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="btn-tactile group rounded-2xl border border-line bg-surface-1 p-4 flex items-center gap-3 hover:border-line-strong hover:shadow-[0_14px_30px_-20px_rgba(18,17,16,0.4)]"
            >
              <span className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', tint)}><I className="w-5 h-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="block text-xs text-muted truncate">{sub}</span>
              </span>
              <span className="text-[11px] font-semibold text-faint group-hover:text-ink inline-flex items-center gap-0.5 shrink-0">{cta}<ArrowUpRight className="w-3.5 h-3.5" /></span>
            </a>
          ))}
        </div>

        <div className="rounded-2xl border border-line bg-surface-1 p-5 sm:p-6">
          {sentVia ? (
            <div className="py-8 text-center space-y-3 fade-in">
              <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto"><Check className="w-5 h-5" /></div>
              <h2 className="text-lg font-semibold text-ink">{sentVia === 'whatsapp' ? 'WhatsApp is open with your details' : 'Your email app is open with your details'}</h2>
              <p className="text-sm text-muted max-w-md mx-auto">Press <strong>Send</strong> there to deliver the message to {first}. If nothing opened, use the WhatsApp, call or email buttons above.</p>
              <button type="button" onClick={() => setSentVia(null)} className="btn-tactile px-4 py-2 rounded-lg bg-surface-2 border border-line text-xs font-semibold text-ink">Edit and send again</button>
            </div>
          ) : (
            <form onSubmit={send('whatsapp')} className="space-y-4">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h2 className="text-lg font-semibold text-ink">Tell {first} about your project</h2>
                <span className="text-[11px] text-faint">Takes about a minute</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 block">
                  <span className="text-xs text-faint">Your name</span>
                  <input required value={form.name} onChange={set('name')} placeholder="e.g. Rohit Sharma" className={field} autoComplete="name" />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-faint">Phone or email</span>
                  <input required value={form.reach} onChange={set('reach')} placeholder="So Vazahat can reply" className={field} autoComplete="email" />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-faint">What do you need?</span>
                  <select value={form.type} onChange={set('type')} className={field}>{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs text-faint">Budget (optional)</span>
                  <select value={form.budget} onChange={set('budget')} className={field}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
                </label>
              </div>
              <label className="space-y-1 block">
                <span className="text-xs text-faint">Project details</span>
                <textarea required rows={4} value={form.message} onChange={set('message')} placeholder="What should the app or software do? Who will use it? Any deadline?" className={cn(field, 'resize-none')} />
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button type="submit" className="btn-tactile btn-press btn-press-green flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#128C4A] text-white text-sm font-semibold">
                  <MessageCircle className="w-4 h-4" /> Send on WhatsApp
                </button>
                <button type="button" onClick={send('email')} className="btn-tactile inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-surface-2 border border-line text-ink text-sm font-semibold">
                  <Send className="w-4 h-4" /> Send by email
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-faint">
          <span>{site.location.city}, {site.location.country} · {site.location.tzLabel} · Clients across India and abroad</span>
          <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Email copied' : `Copy ${site.email}`}
          </button>
        </div>
      </div>
    </>
  );
}
