import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Layers, Database, ShieldCheck, Activity, Terminal, CheckCircle2, Eye, Maximize2, X } from 'lucide-react';

export function ProjectMockup({ mockup, src, alt, className }) {
  const [modalOpen, setModalOpen] = useState(false);

  // If a real generated UI screenshot image exists, render it with lightbox support
  if (src) {
    return (
      <>
        <div className={cn('group/mockup relative rounded-xl border border-line bg-[#0E0E12] overflow-hidden shadow-2xl transition-all hover:border-accent/50', className)}>
          {/* Top Window Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-surface-2/90 border-b border-line text-xs font-mono text-muted">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-ink font-semibold ml-2 truncate">{alt || 'Nexford Enterprise UI System'}</span>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-3 hover:bg-accent/20 hover:text-accent-text border border-line text-[11px] text-faint transition-colors cursor-pointer"
              type="button"
            >
              <Maximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">Inspect UI</span>
            </button>
          </div>

          {/* Screenshot image container */}
          <div className="relative aspect-[16/10] overflow-hidden bg-surface-1">
            <img
              src={src}
              alt={alt || 'Nexford UI Screen'}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/mockup:scale-[1.02]"
              loading="lazy"
            />
            <div
              onClick={() => setModalOpen(true)}
              className="absolute inset-0 bg-bg/40 opacity-0 group-hover/mockup:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-[2px]"
            >
              <div className="px-4 py-2 rounded-lg bg-surface-1/90 border border-line shadow-xl text-ink text-xs font-mono flex items-center gap-2">
                <Eye className="w-4 h-4 text-accent-text" />
                <span>Click to View Full Screen</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Screen Lightbox Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-bg/90 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="fixed inset-0 -z-10"
              onClick={() => setModalOpen(false)}
              aria-hidden="true"
            />
            <div className="relative max-w-6xl w-full max-h-[92vh] rounded-2xl border border-line bg-surface-1 shadow-2xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-surface-2 text-xs font-mono text-muted">
                <span className="font-semibold text-ink flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {alt || 'Nexford System UI Inspection'}
                </span>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded hover:bg-surface-3 text-faint hover:text-ink transition-colors cursor-pointer"
                  type="button"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-auto p-2 bg-[#08080A]">
                <img
                  src={src}
                  alt={alt || 'Full UI'}
                  className="w-full h-auto rounded-lg object-contain shadow-inner"
                />
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Fallback to the interactive simulated interfaces
  if (mockup === 'erp-invoice') {
    return (
      <div className={cn('rounded-xl border border-line bg-[#0E0E12] p-4 sm:p-6 font-mono text-xs text-muted shadow-2xl relative overflow-hidden', className)}>
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="text-ink font-semibold ml-2">NEXFORD GST INVOICE #INV-2026-084</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px]">POSTED</span>
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-b border-line text-[11px]">
          <div>
            <div className="text-faint uppercase tracking-wider mb-1">Billed To</div>
            <div className="text-ink font-sans font-medium">Laxmi Textiles Pvt Ltd</div>
            <div className="text-faint">GSTIN: 23AABCL1234F1Z8 • Indore, MP</div>
          </div>
          <div className="text-right">
            <div className="text-faint uppercase tracking-wider mb-1">Invoice Date & Place</div>
            <div className="text-ink">14-Nov-2026 • Code 23 (MP)</div>
            <div className="text-faint">Place of Supply: Intra-State</div>
          </div>
        </div>

        <div className="py-3">
          <table className="w-full text-left">
            <thead>
              <tr className="text-faint border-b border-line/60 pb-2 text-[10px]">
                <th className="py-1">ITEM</th>
                <th className="py-1">HSN</th>
                <th className="py-1 text-right">QTY</th>
                <th className="py-1 text-right">RATE</th>
                <th className="py-1 text-right">TAXABLE</th>
                <th className="py-1 text-right">GST (18%)</th>
                <th className="py-1 text-right">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/40 text-ink text-[11px]">
              <tr>
                <td className="py-2 font-medium">Cotton Fabric 60s Premium</td>
                <td className="py-2 text-faint">5208</td>
                <td className="py-2 text-right">1,200 m</td>
                <td className="py-2 text-right">₹145.00</td>
                <td className="py-2 text-right">₹1,74,000</td>
                <td className="py-2 text-right text-accent-text">₹31,320</td>
                <td className="py-2 text-right font-medium">₹2,05,320</td>
              </tr>
              <tr>
                <td className="py-2 font-medium">Silk Warp Yarn Dyed</td>
                <td className="py-2 text-faint">5007</td>
                <td className="py-2 text-right">350 kg</td>
                <td className="py-2 text-right">₹480.00</td>
                <td className="py-2 text-right">₹1,68,000</td>
                <td className="py-2 text-right text-accent-text">₹30,240</td>
                <td className="py-2 text-right font-medium">₹1,98,240</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ledgers & Stock automatically adjusted</span>
          </div>
          <div className="text-right">
            <span className="text-faint mr-3">Net Payable:</span>
            <span className="text-ink font-bold text-sm sm:text-base">₹4,03,560.00</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl border border-line bg-surface-1 p-6 relative overflow-hidden', className)}>
      <div className="flex items-center justify-between pb-4 border-b border-line">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono font-medium text-ink">NEXFORD SYSTEM ARCHITECTURE</span>
        </div>
        <span className="text-[11px] font-mono text-faint">HIGH-THROUGHPUT</span>
      </div>
      <div className="grid grid-cols-3 gap-3 my-4">
        <div className="p-3 rounded-lg bg-surface-2 border border-line">
          <Database className="w-4 h-4 text-sky-400 mb-1" />
          <div className="text-[11px] font-mono text-faint">Storage</div>
          <div className="text-xs font-semibold text-ink">Atomic MongoDB</div>
        </div>
        <div className="p-3 rounded-lg bg-surface-2 border border-line">
          <Activity className="w-4 h-4 text-emerald-400 mb-1" />
          <div className="text-[11px] font-mono text-faint">Dispatch</div>
          <div className="text-xs font-semibold text-ink">Socket & Redis</div>
        </div>
        <div className="p-3 rounded-lg bg-surface-2 border border-line">
          <ShieldCheck className="w-4 h-4 text-accent mb-1" />
          <div className="text-[11px] font-mono text-faint">Security</div>
          <div className="text-xs font-semibold text-ink">HMAC Webhooks</div>
        </div>
      </div>
      <p className="text-xs font-mono text-faint">{alt || 'Production-grade enterprise system architecture'}</p>
    </div>
  );
}
