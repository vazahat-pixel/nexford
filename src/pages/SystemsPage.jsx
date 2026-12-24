import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  Database,
  Layers,
  Activity,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Lock,
  GitBranch,
  Sparkles,
} from 'lucide-react';
import { site } from '@/content/site.config';
import { FlowDiagram } from '@/components/diagrams/FlowDiagram';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function SystemsPage() {
  const [activeSystem, setActiveSystem] = useState(0);

  const systems = [
    {
      id: 'erp-ledger',
      title: 'Nexford GST ERP & Double-Entry Ledger Engine',
      category: 'Accounting & Trade Operations',
      icon: Database,
      accent: 'accent',
      description:
        'A full-lifecycle ERP managing company hierarchies, multi-branch operations, GST sales/purchase invoicing, inventory stock journals, and party ledgers with zero balance variance.',
      projectLink: '/projects/billing-erp',
      projectName: 'Nexford Billing ERP',
      highlights: [
        'HSN/SAC-wise GST split (CGST + SGST for intra-state, IGST for inter-state)',
        'Automatic dual-entry ledger posting on invoice creation / cancellation',
        'Party outstanding balance reporting with aging brackets (30/60/90 days)',
        'Job-work tracking with raw material issue and finished goods receipt',
      ],
      flow: {
        title: 'Transaction & Accounting Pipeline',
        nodes: ['Sales Order', 'Invoice Generation', 'GST Computation', 'Stock Journal Entry', 'Party Ledger Post', 'Outstanding Sync'],
        verified: true,
      },
    },
    {
      id: 'super-app',
      title: 'Nexford Super-App Multi-Vertical Architecture',
      category: 'Distributed Enterprise Platform',
      icon: Layers,
      accent: 'accent-2',
      description:
        'Architected a unified multi-vertical platform hosting Taxi, Food, Commerce, and Education with shared authentication, permissions, and wallet balance.',
      projectLink: '/projects/nexford-super-app',
      projectName: 'Nexford Super-App',
      highlights: [
        'Single user identity (FoodUser) and seller profile across all business verticals',
        'Centralized wallet with atomic debit/credit operations and refund fallback',
        'Webhook deduplication table with unique event ID guards against double-charges',
        'Role-Based Access Control (RBAC) across Admin, Franchise, Seller, and Customer',
      ],
      flow: {
        title: 'Unified Vertical Dispatch Flow',
        nodes: ['Shared Auth (JWT)', 'Module Router', 'Vertical Controller', 'Wallet & Razorpay', 'Socket Dispatch', 'Audit Log'],
        verified: true,
      },
    },
    {
      id: 'realtime-dispatch',
      title: 'Nexford Real-Time Dispatch & Telemetry Engine',
      category: 'Low-Latency Event Streaming',
      icon: Activity,
      accent: 'emerald',
      description:
        'High-concurrency geolocation tracking and driver allocation engine utilizing Socket.IO rooms, Redis adapters, and spatial MongoDB queries.',
      projectLink: '/projects/nexford-super-app',
      projectName: 'Nexford Mobility',
      highlights: [
        'Radius-based driver matching with fallback radius expansion ($nearSphere)',
        'Socket.IO room segregation: customer room, driver room, admin live dashboard',
        'Driver auto-timeout and re-assignment queue if ride is unaccepted within 30s',
        'Optimized telemetry packet ingestion with throttling to prevent DB bottleneck',
      ],
      flow: {
        title: 'Driver Allocation & Live Tracking',
        nodes: ['Ride Request', 'Spatial Geo-Lookup', 'Socket Push', 'Driver Accept', 'Live Telemetry', 'Trip Complete'],
        verified: true,
      },
    },
    {
      id: 'drm-media',
      title: 'Nexford Secure Media & Anti-Piracy Streaming',
      category: 'Content Protection & Security',
      icon: ShieldCheck,
      accent: 'amber',
      description:
        'Time-bound signed media streaming and client-side anti-piracy protection for proprietary educational video lectures and copyrighted PDFs.',
      projectLink: '/projects/nexford-edtech',
      projectName: 'Nexford EdTech LMS',
      highlights: [
        'HMAC-SHA256 signed tokens expiring in <= 2 hours to prevent direct link sharing',
        'Single active device session: logging in on device B terminates session on device A',
        'Dynamic non-interactive watermark oscillating with user masked phone and session ID',
        'HTTP Range video chunking with verified enrollment headers',
      ],
      flow: {
        title: 'Secure Playback Authentication',
        nodes: ['Token Request', 'Session Validation', 'Signed URL Minting', 'Chunk Stream', 'Dynamic Watermark', 'Progress Tracker'],
        verified: true,
      },
    },
  ];

  const current = systems[activeSystem];
  const Icon = current.icon;

  return (
    <>
      <Helmet>
        <title>Systems Architecture | {site.name}</title>
        <meta
          name="description"
          content="Interactive showroom of enterprise architectures: Indian Business ERP, Super-Apps, Real-Time Dispatch, and Secure Media Streaming."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent-2/10 border border-accent-2/25 text-xs font-mono text-accent-2">
            <span>SYSTEMS ARCHITECTURE SHOWROOM</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Enterprise Systems
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Detailed breakdown of production systems engineered for concurrency, financial precision, and scalable business workflows.
          </p>
        </div>

        {/* System Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {systems.map((sys, idx) => {
            const isSelected = idx === activeSystem;
            const ItemIcon = sys.icon;
            return (
              <button
                key={sys.id}
                onClick={() => setActiveSystem(idx)}
                className={`btn-tactile p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'bg-surface-1 border-accent shadow-md'
                    : 'surface hover:border-line-strong'
                }`}
                type="button"
              >
                <div className="flex items-center justify-between">
                  <ItemIcon
                    className={`w-5 h-5 ${
                      isSelected ? 'text-accent-text' : 'text-faint'
                    }`}
                  />
                  <span className="text-[10px] font-mono text-faint">
                    0{idx + 1}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-ink line-clamp-2">
                  {sys.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active System Showcase Panel */}
        <div className="surface p-6 sm:p-10 rounded-2xl relative space-y-8 bg-surface-1">
          <CrosshairGroup />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-line">
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase tracking-wider text-accent-text font-bold">
                {current.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
                {current.title}
              </h2>
            </div>

            <Link
              to={current.projectLink}
              className="btn-tactile inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink transition-colors self-start md:self-auto shadow-xs"
            >
              <span>View in {current.projectName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
            {current.description}
          </p>

          {/* Interactive Flow Diagram */}
          <FlowDiagram
            title={current.flow.title}
            nodes={current.flow.nodes}
            verified={current.flow.verified}
          />

          {/* Key Engineering Highlights */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-mono text-faint uppercase tracking-wider font-semibold">
              CRITICAL IMPLEMENTATION DETAILS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {current.highlights.map((h, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-surface-2 border border-line flex items-start gap-3 shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-ink leading-relaxed">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
