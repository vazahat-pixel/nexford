import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Search, Filter, FolderGit2, CheckCircle2, Layers, Cpu, ArrowRight, Sparkles, Clock, ShieldCheck, MessageCircle } from 'lucide-react';
import { projects } from '@/content/projects';
import { customSolutions, solutionCategories } from '@/content/customSolutions';
import { site } from '@/content/site.config';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Tag } from '@/components/ui/Tag';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('flagship'); // 'flagship' | 'catalog50'
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Filter flagship projects
  const filteredFlagship = useMemo(() => {
    const q = search.toLowerCase().trim();
    return projects.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.publicDescriptor?.toLowerCase().includes(q) ||
        p.stack?.some((s) => s.toLowerCase().includes(q)) ||
        p.modules?.some((m) => m.name.toLowerCase().includes(q));

      const matchCategory =
        selectedCategory === 'All' || p.category?.includes(selectedCategory);

      const matchStatus =
        selectedStatus === 'All' || p.status === selectedStatus;

      return matchSearch && matchCategory && matchStatus;
    });
  }, [search, selectedCategory, selectedStatus]);

  // Filter 50+ custom solutions
  const filteredCustom = useMemo(() => {
    const q = search.toLowerCase().trim();
    return customSolutions.filter((s) => {
      const matchSearch =
        !q ||
        s.code.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.stack.some((st) => st.toLowerCase().includes(q));

      const matchCategory =
        selectedCategory === 'All' || s.category === selectedCategory;

      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory]);

  return (
    <>
      <Helmet>
        <title>Projects & 50+ Custom Enterprise Systems | {site.name}</title>
        <meta
          name="description"
          content="Explore Nexford Digital's flagship case studies and comprehensive directory of 50+ custom enterprise systems engineered for scale."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-10">
        {/* Header */}
        <div className="space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>NEXFORD DIGITAL // SYSTEMS PORTFOLIO</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Flagship Platforms & 50+ Custom Systems
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Curated flagship case studies with full architectural documentation, alongside an interactive directory of 50+ custom enterprise platforms engineered across ERP, Mobility, Commerce, Fintech, EdTech, and AI.
          </p>
        </div>

        {/* Tab Switcher: Flagship vs 50+ Catalog */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-surface-1 border border-line w-full sm:w-fit">
          <button
            onClick={() => {
              setActiveTab('flagship');
              setSelectedCategory('All');
              setSearch('');
            }}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'flagship'
                ? 'bg-accent text-white shadow-md'
                : 'text-muted hover:text-ink'
            }`}
            type="button"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Curated Flagship Systems ({projects.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('catalog50');
              setSelectedCategory('All');
              setSearch('');
            }}
            className={`flex-1 sm:flex-initial px-5 py-2 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center justify-center gap-2 ${
              activeTab === 'catalog50'
                ? 'bg-accent text-white shadow-md'
                : 'text-muted hover:text-ink'
            }`}
            type="button"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-2" />
            <span>50+ Custom Solutions Directory ({customSolutions.length})</span>
          </button>
        </div>

        {/* TAB 1: CURATED FLAGSHIP SYSTEMS */}
        {activeTab === 'flagship' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Filter Bar */}
            <div className="p-4 sm:p-5 rounded-xl border border-line bg-surface-1/90 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search flagship systems by name, module, tech stack..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface-2 border border-line text-xs sm:text-sm font-mono text-ink placeholder:text-faint focus:outline-none focus:border-accent/60 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-faint px-1">
              <span>Showing {filteredFlagship.length} flagship case studies</span>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="text-accent-text hover:underline cursor-pointer"
                  type="button"
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFlagship.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: 50+ CUSTOM SOLUTIONS DIRECTORY */}
        {activeTab === 'catalog50' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Filter & Search Bar */}
            <div className="p-4 sm:p-5 rounded-xl border border-line bg-surface-1/90 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-faint absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search 50+ solutions by system code (e.g. NX-ERP-01), domain, or capability..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface-2 border border-line text-xs sm:text-sm font-mono text-ink placeholder:text-faint focus:outline-none focus:border-accent/60 transition-colors"
                  />
                </div>
              </div>

              {/* Category Chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-line/60">
                <span className="text-[11px] font-mono text-faint mr-1">Domain:</span>
                {solutionCategories.map((cat) => (
                  <Tag
                    key={cat}
                    active={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="text-[11px]"
                  >
                    {cat}
                  </Tag>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-faint px-1">
              <span>
                Showing {filteredCustom.length} of {customSolutions.length} custom enterprise systems
              </span>
              {(search || selectedCategory !== 'All') && (
                <button
                  onClick={() => {
                    setSearch('');
                    setSelectedCategory('All');
                  }}
                  className="text-accent-text hover:underline cursor-pointer"
                  type="button"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Custom Solutions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCustom.map((sol) => (
                <div
                  key={sol.code}
                  className="surface p-6 rounded-xl relative space-y-4 flex flex-col justify-between hover:border-accent/40 transition-all group"
                >
                  <CrosshairGroup />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-accent/10 text-accent-text border border-accent/25">
                        {sol.code}
                      </span>
                      <span className="text-[11px] font-mono text-faint flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {sol.timeline}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-ink group-hover:text-accent-text transition-colors">
                      {sol.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {sol.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-line/70">
                    <div className="flex flex-wrap gap-1.5">
                      {sol.stack.map((st, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-2 text-faint border border-line"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Inquiry for ${sol.code}: ${sol.title}`)}`}
                        className="btn-tactile inline-flex items-center justify-between flex-1 p-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink group/btn transition-colors"
                      >
                        <span className="text-accent-text font-medium">Architecture Specs</span>
                        <ArrowRight className="w-3.5 h-3.5 text-faint group-hover/btn:translate-x-1 group-hover/btn:text-ink transition-all" />
                      </Link>

                      <a
                        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Nexford Digital team, I'd like a quote & timeline for ${sol.code}: ${sol.title}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-tactile p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-xs"
                        title="Inquire directly on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Engineering Callout Banner */}
        <section className="p-8 sm:p-10 rounded-2xl surface border border-accent/30 bg-gradient-to-r from-surface-1 to-surface-2 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <CrosshairGroup />
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent-text uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Need a specialized proprietary system?</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-ink">
              We engineer custom software for any complex business workflow.
            </h3>
            <p className="text-xs sm:text-sm text-muted">
              Whether you need automated GST compliance, custom hardware IoT telemetry, or a multi-tenant SaaS engine, Nexford Digital delivers end-to-end within weeks.
            </p>
          </div>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-xl bg-accent text-white font-mono text-xs font-semibold hover:bg-accent/90 transition-colors shadow-lg shadow-accent/25 shrink-0"
          >
            Consult Engineering Team
          </Link>
        </section>
      </div>
    </>
  );
}
