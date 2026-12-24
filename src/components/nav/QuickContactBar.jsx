import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MessageCircle, ArrowUpRight, X } from 'lucide-react';
import { site, founder } from '@/content/site.config';
import { FounderMonogram } from '@/components/brand/Founder';

/** Floating contact dock. Starts collapsed so it never covers the page on load. */
export function QuickContactBar() {
  const [open, setOpen] = useState(false);
  const first = founder.name.split(' ')[0];
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${first}, I would like to discuss a project with Nexford Digital.`)}`;

  return (
    <aside aria-label="Contact Nexford Digital" className="fixed bottom-5 right-5 z-40 max-w-[calc(100vw-2.5rem)]">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="collapsed"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ delay: 1.2 }}
            onClick={() => setOpen(true)}
            className="btn-tactile flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#121110] text-white text-xs font-semibold shadow-2xl border border-white/10"
            type="button"
            aria-expanded="false"
          >
            <span className="relative">
              <FounderMonogram size={32} />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#121110]" />
            </span>
            <span>Talk to {first}</span>
            <MessageCircle className="w-4 h-4 text-emerald-400" />
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-80 rounded-2xl p-4 border border-line bg-surface-1/95 backdrop-blur-2xl shadow-2xl space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <FounderMonogram size={42} />
                <div>
                  <div className="text-sm font-semibold text-ink">{founder.name}</div>
                  <div className="text-[11px] text-faint">{founder.title}, {site.name}</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-1 rounded text-faint hover:text-ink transition-colors" aria-label="Close contact panel" type="button">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-muted leading-relaxed">
              You talk to {first} directly. Replies usually come the same day ({site.location.tzLabel}).
            </p>

            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-tactile flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#128C4A] text-white text-sm font-semibold">
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`} className="btn-tactile flex items-center justify-center gap-1.5 p-2 rounded-xl bg-surface-2 border border-line text-xs text-ink font-medium">
                <Phone className="w-3.5 h-3.5 text-accent-text" /> Call
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry - Nexford Digital')}`} className="btn-tactile flex items-center justify-center gap-1.5 p-2 rounded-xl bg-surface-2 border border-line text-xs text-ink font-medium">
                <Mail className="w-3.5 h-3.5 text-accent-2" /> Email
              </a>
            </div>
            <Link to="/contact" onClick={() => setOpen(false)} className="flex items-center justify-between px-1 text-xs text-muted hover:text-ink transition-colors">
              Send full project details <ArrowUpRight className="w-3.5 h-3.5 text-accent-text" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
