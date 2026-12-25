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
            className="pop-btn pop-btn-orange !rounded-full pl-1.5 pr-2 py-1.5 text-[13px] gap-2 sm:gap-2.5" aria-label={`Talk to ${first}`}
            type="button"
            aria-expanded="false"
          >
            <span className="relative">
              <FounderMonogram size={32} />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-mint border-2 border-plum" />
            </span>
            <span className="hidden sm:inline">Talk to {first}</span>
            <span className="w-6 h-6 rounded-full bg-[#1FBF62] border-2 border-white flex items-center justify-center"><MessageCircle className="w-3.5 h-3.5 text-white" /></span>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-80 rounded-[20px] p-4 bg-white pop-lg space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <FounderMonogram size={42} />
                <div>
                  <div className="text-sm font-jakarta font-extrabold text-ink">{founder.name}</div>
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

            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="pop-btn pop-btn-green w-full px-3.5 py-2.5 text-sm">
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`} className="pop-btn pop-btn-sun p-2 text-xs">
                <Phone className="w-3.5 h-3.5" /> Call
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry - Nexford Digital')}`} className="pop-btn pop-btn-white p-2 text-xs">
                <Mail className="w-3.5 h-3.5 text-grape" /> Email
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
