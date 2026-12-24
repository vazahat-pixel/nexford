import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, Database, GitBranch, Terminal, Award, CheckCircle2, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { site } from '@/content/site.config';

export function HomeWhyNexford() {
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Hi Nexford Digital team, I would like to schedule an engineering consultation for an upcoming enterprise project.',
  )}`;

  const pillars = [
    {
      icon: Zap,
      title: '5x Delivery Velocity',
      subtitle: 'Zero Bloat, High Velocity',
      desc: 'We combine seasoned system architects with custom autonomous coding agents to compress months of engineering into 2-4 week production-ready deployments.',
      accent: 'text-amber-600 bg-amber-500/10 border-amber-500/20',
    },
    {
      icon: ShieldCheck,
      title: 'Deterministic Type Safety',
      subtitle: 'Bank-Grade Architecture',
      desc: '100% strict type safety across database schemas, API contracts (OpenAPI / tRPC), and frontend states. Zero runtime surprises in production.',
      accent: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      icon: Cpu,
      title: 'Sub-50ms p99 Latency',
      subtitle: 'Real-Time Telemetry & Sockets',
      desc: 'Engineered for extreme concurrent throughput. Socket.IO clusters, Redis pub/sub backbones, and Postgres event logs designed for high-stress traffic.',
      accent: 'text-indigo-600 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      icon: Database,
      title: 'Complete IP Ownership',
      subtitle: 'Clean Repositories & Docs',
      desc: 'You own 100% of the source code, Docker configs, and database migrations. Delivered with comprehensive architecture diagrams and post-launch SLA.',
      accent: 'text-sky-600 bg-sky-500/10 border-sky-500/20',
    },
  ];

  return (
    <section className="py-24 border-b border-line bg-gradient-to-b from-surface-1/30 via-surface-2/40 to-surface-1/30 relative">
      <div className="shell space-y-16">
        <ScrollReveal className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text">
            <Award className="w-3.5 h-3.5 text-accent" />
            <span>NEXFORD CORE ENGINEERING GUARANTEES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink font-display">
            Built Like Mission-Critical Infrastructure
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Every software platform engineered at Nexford Digital adheres to rigorous architectural principles, automated test suites, and enterprise compliance.
          </p>
        </ScrollReveal>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-line/80 hover:border-accent/40 shadow-xs hover:shadow-xl transition-all"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.accent} shadow-xs`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-faint">
                      {item.subtitle}
                    </span>
                    <h3 className="text-lg font-bold text-ink mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-line/60 flex items-center gap-2 text-[11px] font-mono text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Audited & Verified</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Direct Engineer Callout Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-surface-1 via-surface-2 to-surface-1 border border-line shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <span className="text-xs font-mono font-semibold text-accent-text uppercase tracking-wider">
              ✦ Frictionless Discovery
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink">
              Speak Directly with our Lead Architects Today
            </h3>
            <p className="text-sm text-muted">
              No sales intermediaries. Connect directly with the system architects who will design and build your enterprise platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-tactile btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-mono font-semibold shadow-lg shadow-emerald-600/25 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Lead Engineer</span>
            </a>

            <a
              href={`tel:+${site.whatsapp}`}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-1 hover:bg-surface-2 border border-line text-xs sm:text-sm font-mono text-ink font-medium shadow-xs"
            >
              <span>Call: +91 91799 00000</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}