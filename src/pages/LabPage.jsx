import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Sparkles, Move, Eye, Layers, RefreshCw } from 'lucide-react';
import { site } from '@/content/site.config';
import { HeroScene } from '@/components/three/HeroScene';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function LabPage() {
  const [activeTab, setActiveTab] = useState('3d');

  return (
    <>
      <Helmet>
        <title>Lab & Experiments | {site.name}</title>
        <meta
          name="description"
          content="Experimental interactive showroom: Three.js node meshes, motion physics, and micro-interactions by Vazahat Qureshi."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12 max-w-5xl">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>EXPERIMENTAL SANDBOX</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Engineering Lab
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Exploring real-time 3D graphics, spring-physics motion, and tactile interface engineering.
          </p>
        </div>

        {/* Experiment 1: 3D Topology Mesh */}
        <section className="surface p-6 sm:p-8 rounded-2xl relative space-y-6">
          <CrosshairGroup />
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-xs font-mono text-accent-text uppercase">Experiment 01</span>
              <h2 className="text-xl font-semibold text-ink">Three.js Dynamic Topology Engine</h2>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
              Interactive 60FPS
            </span>
          </div>

          <p className="text-sm text-muted">
            Procedurally distributed floating vector nodes with ambient float physics and wireframe geometry rendered using WebGL / React Three Fiber.
          </p>

          <div className="h-[360px] rounded-xl border border-line bg-[#08080A] overflow-hidden relative">
            <HeroScene className="w-full h-full" />
            <div className="absolute bottom-3 left-3 text-[11px] font-mono text-faint bg-surface-1/80 px-2 py-1 rounded border border-line">
              Vector Nodes: 30 • Geometry: BoxWireframe • Delta Sync: Active
            </div>
          </div>
        </section>

        {/* Experiment 2: Spring Physics Cards */}
        <section className="surface p-6 sm:p-8 rounded-2xl relative space-y-6">
          <CrosshairGroup />
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-xs font-mono text-accent-2 uppercase">Experiment 02</span>
              <h2 className="text-xl font-semibold text-ink">Draggable Spring Dynamics</h2>
            </div>
            <span className="text-xs font-mono text-faint">Framer Motion</span>
          </div>

          <p className="text-sm text-muted">
            Drag the tactile surface cards below. They calculate inertia, bounce back with elastic damping, and react to pointer velocity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
            {['Order Pipeline', 'Ledger Node', 'Dispatch Worker'].map((label, idx) => (
              <motion.div
                key={idx}
                drag
                dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
                dragElastic={0.2}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="p-5 rounded-xl bg-surface-2 border border-line hover:border-accent/50 cursor-grab active:cursor-grabbing text-center space-y-2 select-none shadow-md"
              >
                <Move className="w-4 h-4 text-accent mx-auto" />
                <div className="text-sm font-semibold text-ink">{label}</div>
                <div className="text-[11px] font-mono text-faint">Drag me around</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experiment 3: Cursor Magnetism Test Pad */}
        <section className="surface p-6 sm:p-8 rounded-2xl relative space-y-4">
          <CrosshairGroup />
          <div className="border-b border-line pb-3">
            <span className="text-xs font-mono text-amber-400 uppercase">Experiment 03</span>
            <h2 className="text-xl font-semibold text-ink">Custom Cursor Follower Reactivity</h2>
          </div>
          <p className="text-sm text-muted">
            Hover over the interactive targets below to test custom cursor label expansion (`VIEW`, `DRAG`, `EXPLORE`):
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div
              data-cursor="EXPLORE"
              className="px-6 py-4 rounded-xl bg-surface-2 border border-line text-sm font-mono text-ink hover:border-accent/60 transition-colors"
            >
              Hover target // EXPLORE
            </div>
            <div
              data-cursor="AUDIT"
              className="px-6 py-4 rounded-xl bg-surface-2 border border-line text-sm font-mono text-ink hover:border-accent-2/60 transition-colors"
            >
              Hover target // AUDIT
            </div>
            <div
              data-cursor="INSPECT"
              className="px-6 py-4 rounded-xl bg-surface-2 border border-line text-sm font-mono text-ink hover:border-emerald-500/60 transition-colors"
            >
              Hover target // INSPECT
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

