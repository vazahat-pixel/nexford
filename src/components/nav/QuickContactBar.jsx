import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MessageCircle, ArrowUpRight, X, Sparkles } from 'lucide-react';
import { site } from '@/content/site.config';

export function QuickContactBar() {
  const [collapsed, setCollapsed] = useState(false);

  const whatsappUrl = `https://wa.me/919179900000?text=${encodeURIComponent(
    'Hi Nexford Digital team, I would like to discuss a custom software engineering project.',
  )}`;

  return (
    <aside
      aria-label="Direct Client Contact"
      className="fixed bottom-5 right-5 z-40 max-w-sm"
    >
      <AnimatePresence mode="wait">
        {collapsed ? (
          <motion.button
            key="collapsed"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setCollapsed(false)}
            className="btn-tactile btn-shimmer flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-semibold shadow-xl border border-white/20"
            type="button"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Chat Online</span>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-2xl p-4 border border-line bg-surface-1/95 backdrop-blur-2xl shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-xs font-mono font-bold text-ink">Nexford Client Desk</span>
              </div>
              <button
                onClick={() => setCollapsed(true)}
                className="p-1 rounded text-faint hover:text-ink transition-colors cursor-pointer"
                aria-label="Minimize contact dock"
                type="button"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[11px] text-muted leading-tight">
              Connect directly with our solutions engineering team:
            </p>

            <div className="flex flex-col gap-2">
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile btn-shimmer flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold shadow-md shadow-emerald-600/20"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </div>
                <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded-full font-mono">Instant Reply</span>
              </a>

              {/* Direct Call & Email Grid */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}
                  className="btn-tactile flex items-center justify-center gap-1.5 p-2 rounded-xl bg-surface-2 hover:bg-surface-3 border border-line text-[11px] font-mono text-ink font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-accent-text" />
                  <span>Call Desk</span>
                </a>

                <a
                  href={`mailto:${site.email}?subject=Project%20Inquiry%20-%20Nexford%20Digital`}
                  className="btn-tactile flex items-center justify-center gap-1.5 p-2 rounded-xl bg-surface-2 hover:bg-surface-3 border border-line text-[11px] font-mono text-ink font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-accent-2" />
                  <span>Send Email</span>
                </a>
              </div>

              {/* Request Blueprint CTA */}
              <Link
                to="/contact"
                className="btn-tactile flex items-center justify-between p-2 rounded-xl bg-surface-2/60 hover:bg-surface-3 border border-line/60 text-[11px] font-mono text-muted hover:text-ink transition-colors"
              >
                <span>Submit Custom Requirements</span>
                <ArrowUpRight className="w-3 h-3 text-accent-text" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}

