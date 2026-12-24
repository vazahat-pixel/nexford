import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Mail, Copy, Check, Send, MapPin, Clock, MessageSquare, Sparkles, Building2, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site.config';
import { copyText } from '@/lib/utils';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Enterprise ERP / Billing',
    budget: '$5k - $15k / ₹4L - ₹12L',
    message: '',
  });

  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hi Nexford Digital team, I would like to schedule a call to discuss an enterprise engineering project.',
  )}`;

  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    if (subjectParam) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Nexford Digital team,\n\nI am requesting an architecture blueprint & commercial quotation for:\n${subjectParam}\n\nPlease share the technical scope, timeline, and proposal.`,
      }));
    }
  }, [searchParams]);

  const handleCopyEmail = async () => {
    const ok = await copyText(site.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Direct Contact & Architecture Scoping | {site.name}</title>
        <meta
          name="description"
          content={`Engage ${site.name} directly via WhatsApp, Phone, or Project Inquiry form for custom enterprise engineering.`}
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12 max-w-4xl">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>DIRECT CLIENT DESK // NEXFORD DIGITAL</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Connect With Our Engineering Team
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
            Choose the fastest way to connect. We provide initial technical discovery and high-level architectural proposals within 24–48 hours.
          </p>
        </div>

        {/* 1-Click Fast Contact Hero Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Card 1: WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile surface p-5 rounded-2xl border border-line hover:border-[#25D366] hover:shadow-lg transition-all flex flex-col justify-between space-y-3 group bg-surface-1"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center">
                <MessageCircle className="w-5 h-5 fill-current" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#25D366]/15 text-[#1b9a4a] font-bold">
                Fastest
              </span>
            </div>
            <div>
              <div className="text-sm font-semibold text-ink group-hover:text-[#25D366] transition-colors">
                Chat on WhatsApp
              </div>
              <p className="text-xs text-muted mt-1">Direct message our solutions lead. Average reply: &lt; 15 mins.</p>
            </div>
            <div className="text-xs font-mono font-medium text-[#1b9a4a] flex items-center gap-1 pt-1">
              <span>Open WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Card 2: Phone Call */}
          <a
            href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}
            className="btn-tactile surface p-5 rounded-2xl border border-line hover:border-accent hover:shadow-lg transition-all flex flex-col justify-between space-y-3 group bg-surface-1"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-2 text-faint font-medium">
                10 AM - 8 PM IST
              </span>
            </div>
            <div>
              <div className="text-sm font-semibold text-ink group-hover:text-accent-text transition-colors">
                Call Direct Desk
              </div>
              <p className="text-xs text-muted mt-1">{site.phone} • Direct line for founder & engineering lead.</p>
            </div>
            <div className="text-xs font-mono font-medium text-accent-text flex items-center gap-1 pt-1">
              <span>Dial Number</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Card 3: Direct Email */}
          <div className="surface p-5 rounded-2xl border border-line flex flex-col justify-between space-y-3 bg-surface-1">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-accent-2 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-2 text-faint font-medium">
                Formal RFPs
              </span>
            </div>
            <div>
              <div className="text-sm font-semibold text-ink">
                Send Scope Document
              </div>
              <p className="text-xs text-muted mt-1 font-mono truncate">{site.email}</p>
            </div>
            <button
              onClick={handleCopyEmail}
              className="btn-tactile text-xs font-mono font-medium text-accent-2 flex items-center gap-1 pt-1 hover:underline cursor-pointer"
              type="button"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success" />
                  <span className="text-success">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Agency Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Detailed Requirement Form */}
        <div className="surface p-6 sm:p-8 rounded-2xl relative bg-surface-1">
          <CrosshairGroup />

          {formSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in duration-200">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-ink">Inquiry Dispatched</h3>
              <p className="text-sm text-muted max-w-sm mx-auto">
                Thank you, {formData.name}. Our solutions architect will review your requirements and respond within 24 hours.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', projectType: 'Enterprise ERP / Billing', budget: '$5k - $15k / ₹4L - ₹12L', message: '' });
                }}
                className="btn-tactile px-4 py-2 rounded-lg bg-surface-2 border border-line text-xs font-mono text-ink hover:bg-surface-3 transition-colors cursor-pointer"
                type="button"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-line pb-3">
                <h3 className="text-lg font-semibold text-ink">Submit Technical Scope or RFP</h3>
                <p className="text-xs font-mono text-faint">Fill out your target specifications below for a formal blueprint & quotation.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-faint block">Contact Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Vikram Singhal"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-mono text-faint block">Work Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="vikram@enterprise.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-faint block">System Category</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink focus:outline-none focus:border-accent"
                  >
                    <option value="Enterprise ERP / Billing">Enterprise ERP & Billing</option>
                    <option value="Quick-Commerce / Marketplaces">Quick-Commerce & Marketplaces</option>
                    <option value="Mobility / Fleet Telemetry">Mobility, Cabs & Fleet</option>
                    <option value="Fintech / Escrow Ledgers">Fintech, Escrow & Wallets</option>
                    <option value="EdTech / LMS Streaming">EdTech, LMS & Video DRM</option>
                    <option value="Enterprise AI Workflows">Enterprise AI & Automation</option>
                    <option value="Custom Dedicated Team">Dedicated Engineering Squad</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-faint block">Estimated Budget Bracket</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink focus:outline-none focus:border-accent"
                  >
                    <option value="Under ₹3 Lakhs (< $4k)">Under ₹3 Lakhs (&lt; $4k)</option>
                    <option value="₹3L - ₹8L ($4k - $10k)">₹3L - ₹8L ($4k - $10k)</option>
                    <option value="₹8L - ₹20L ($10k - $25k)">₹8L - ₹20L ($10k - $25k)</option>
                    <option value="₹20L+ Enterprise ($25k+)">{'>'} ₹20L Enterprise ($25k+)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-faint block">Scope & System Requirements</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your workflows, expected volume, third-party integrations, and timeline..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-2 border border-line text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent resize-none font-mono text-xs leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="btn-tactile w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-mono text-xs font-semibold hover:bg-accent/90 shadow-md shadow-accent/20 cursor-pointer pt-3"
              >
                <span>Request Technical Blueprint & Commercial Quote</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
