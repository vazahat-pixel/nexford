import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Terminal, Layers, Cpu, ShieldCheck, Database, CheckCircle2, Sparkles, MessageCircle, Phone, Zap } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { site } from '@/content/site.config';
import { projects } from '@/content/projects';
import { customSolutions } from '@/content/customSolutions';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { HeroScene } from '@/components/three/HeroScene';
import { AnimatedShowcaseMarquee } from '@/components/home/AnimatedShowcaseMarquee';
import { HomeCustomSystemsExplorer } from '@/components/home/HomeCustomSystemsExplorer';
import { HomeWhyNexford } from '@/components/home/HomeWhyNexford';
import { CrosshairGroup } from '@/components/ui/Crosshair';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/motion/ScrollReveal';

export function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  const whatsappUrl = `https://wa.me/919179900000?text=${encodeURIComponent(
    'Hi Nexford Digital team, I would like to discuss a custom enterprise engineering project.',
  )}`;

  return (
    <>
      <Helmet>
        <title>{site.name} | {site.tagline}</title>
        <meta name="description" content={site.positioning} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-20 sm:pb-28 border-b border-line overflow-hidden">
        <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 items-center relative z-10">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-7">
            {/* Live Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface-1 border border-line shadow-xs text-xs font-mono"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-ink font-semibold">{site.eyebrow}</span>
              <span className="text-faint">·</span>
              <span className="text-emerald-700 font-medium">Q4 Active Sprint</span>
            </motion.div>

            {/* Editorial Headline with Italic Serif Accent */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.1] font-display"
            >
              Architecting High-Throughput Systems for{' '}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-accent">
                Modern Enterprise
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg max-w-2xl text-muted leading-relaxed font-normal"
            >
              Nexford Digital is an enterprise software product studio. We engineer mission-critical billing ERPs, sub-second quick-commerce dispatch engines, real-time mobility fleets, and proprietary autonomous AI workflows with unmatched speed.
            </motion.p>

            {/* Direct Action CTAs with tactile click spring */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <Link
                to="/projects"
                className="btn-tactile btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent text-white font-mono text-xs sm:text-sm font-semibold shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all"
              >
                <span>Explore 52+ Systems</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-mono text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-600/25 hover:bg-emerald-500 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                to="/contact"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-1 hover:bg-surface-2 border border-line text-ink text-xs sm:text-sm font-mono font-medium shadow-xs"
              >
                <span>Request Blueprint</span>
              </Link>
            </motion.div>

            {/* Dynamic Numeric Metrics with Animated Counter */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-line/80 font-mono"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-accent-text tracking-tight">
                  <AnimatedCounter value={52} suffix="+" />
                </div>
                <div className="text-xs text-faint mt-1">Custom Systems</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">
                  <AnimatedCounter value={99} suffix=".99%" />
                </div>
                <div className="text-xs text-faint mt-1">Uptime SLA</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-accent-2 tracking-tight">
                  2-4 Wks
                </div>
                <div className="text-xs text-faint mt-1">Production MVP</div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 tracking-tight">
                  <AnimatedCounter value={120} suffix="+" />
                </div>
                <div className="text-xs text-faint mt-1">Microservices</div>
              </div>
            </motion.div>
          </div>

          {/* Hero 3D Interactive Topology Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 h-[380px] sm:h-[460px] relative glass-card rounded-3xl overflow-hidden flex items-center justify-center p-4 border border-line shadow-2xl"
          >
            <CrosshairGroup />
            
            {/* Top Engine Telemetry Bar */}
            <div className="absolute top-4 left-4 right-4 z-10 font-mono text-[11px] text-faint flex items-center justify-between bg-surface-1/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-line shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="font-semibold text-ink">NEXFORD_TOPOLOGY_CORE</span>
              </div>
              <span className="text-emerald-600 font-medium">LIVE // v2.4</span>
            </div>

            {/* Three.js Interactive Scene */}
            <HeroScene className="w-full h-full" />

            {/* Bottom Status Bar */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-[11px] font-mono text-faint border border-line px-3.5 py-2 rounded-xl bg-surface-1/90 backdrop-blur-md shadow-xs">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="text-ink font-medium">Agentic Orchestration</span>
              </div>
              <span className="text-accent-text font-bold">100% Deterministic</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ANIMATED MULTI-IMAGE PARALLAX STREAM */}
      <AnimatedShowcaseMarquee />

      {/* Featured Projects Section with Real UI Previews */}
      <section className="py-24 border-b border-line bg-surface-1/40">
        <div className="shell space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text">
                <Sparkles className="w-3 h-3 text-accent" />
                <span>CURATED FLAGSHIP DEPLOYMENTS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink font-display">
                Featured Engineering Platforms
              </h2>
              <p className="text-sm sm:text-base text-muted max-w-xl">
                Real-world enterprise systems deployed to production. Click any interface preview to inspect screen layouts, schemas, and live specs.
              </p>
            </div>

            <Link
              to="/projects"
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-1 hover:bg-surface-2 border border-line text-xs font-mono text-ink font-medium transition-colors shadow-xs"
            >
              <span>Explore all {customSolutions.length}+ systems</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent-text" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} featured={true} />
            ))}
          </div>
        </div>
      </section>

      {/* 52+ CUSTOM ENTERPRISE SYSTEMS INTERACTIVE EXPLORER */}
      <HomeCustomSystemsExplorer />

      {/* WHY GLOBAL CLIENTS CHOOSE NEXFORD */}
      <HomeWhyNexford />

      {/* Engineering Philosophy Banner */}
      <section className="py-20 bg-surface-1 border-b border-line">
        <div className="shell flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">
              NEXFORD ENGINEERING METHODOLOGY
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-ink leading-snug">
              "{site.workflowStatement}"
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              We leverage modern autonomous agent orchestration to accelerate development cycles by 5x, backed by rigorous manual architectural audits and end-to-end automated tests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/about"
              className="btn-tactile px-5 py-3 rounded-xl bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink transition-colors shadow-xs"
            >
              About Studio
            </Link>
            <Link
              to="/contact"
              className="btn-tactile btn-shimmer px-6 py-3 rounded-xl bg-accent text-white hover:bg-accent/90 text-xs font-mono font-semibold transition-colors shadow-lg shadow-accent/25"
            >
              Consult Nexford
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}