import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ArrowRight, MessageCircle, Clock, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { customSolutions, solutionCategories } from '@/content/customSolutions';
import { Tag } from '@/components/ui/Tag';
import { site } from '@/content/site.config';

export function HomeCustomSystemsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredSystems = useMemo(() => {
    const q = search.toLowerCase().trim();
    return customSolutions.filter((item) => {
      const matchSearch =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q));

      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;

      return matchSearch && matchCat;
    });
  }, [selectedCategory, search]);

  const displayedSystems = filteredSystems.slice(0, 6);

  return (
    <section className="py-24 border-b border-line bg-surface-1/40 relative">
      <div className="shell space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-xs font-mono font-medium text-accent-text">
              <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
              <span>CUSTOM ENTERPRISE SYSTEM DIRECTORY // 52+ ARCHITECTURES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink font-display">
              Tailored Systems for Any Business Vertical
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              We do not build generic landing pages. We engineer production-grade custom business operating systems, real-time dispatch radars, accounting engines, and proprietary AI agents.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 52+ systems (e.g. GST, Fleet, Rider)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-1 border border-line focus:border-accent text-xs font-mono text-ink placeholder:text-faint focus:outline-none shadow-xs transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-faint hover:text-ink"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {solutionCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'text-white bg-accent shadow-md shadow-accent/25'
                    : 'text-muted hover:text-ink bg-surface-1 hover:bg-surface-2 border border-line'
                }`}
                type="button"
              >
                <span>{cat}</span>
                {cat === 'All' && (
                  <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white">
                    {customSolutions.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Grid of Custom Systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedSystems.map((item) => {
              const whatsappQuoteUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                `Hi Nexford Digital team, I want to inquire about engineering ${item.code}: ${item.title}. Can you share architecture blueprints and timelines?`,
              )}`;

              return (
                <motion.div
                  key={item.code}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-line/80 hover:border-accent/40 hover:shadow-xl transition-all group"
                >
                  <div className="space-y-4">
                    {/* Top bar: System Code + Category Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-accent-text bg-accent/10 px-2.5 py-1 rounded-md border border-accent/20">
                        {item.code}
                      </span>
                      <span className="text-[11px] font-mono text-faint flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span>{item.timeline}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-ink group-hover:text-accent-text transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>

                    {/* Tech Stack */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {item.stack.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-2 text-muted border border-line"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-5 mt-4 border-t border-line/70 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{item.deliverable}</span>
                    </span>

                    <a
                      href={whatsappQuoteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-1 hover:bg-accent hover:text-white border border-line hover:border-accent text-xs font-mono text-ink transition-all shadow-xs group/btn"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600 group-hover/btn:text-white" />
                      <span>Inquire Blueprint</span>
                      <ArrowRight className="w-3 h-3 text-faint group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View All Systems CTA Button */}
        <div className="text-center pt-4">
          <a
            href="/projects"
            className="btn-tactile btn-shimmer inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-accent text-white text-sm font-mono font-semibold shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all"
          >
            <Layers className="w-4 h-4" />
            <span>Explore All 52+ Systems in Full Interactive Directory</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
