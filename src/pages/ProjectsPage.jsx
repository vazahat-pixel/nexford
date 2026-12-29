import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Search, Filter, FolderGit2, CheckCircle2, Layers, Cpu, ArrowRight, Sparkles, Clock, ShieldCheck, MessageCircle } from 'lucide-react';
import { projects } from '@/content/projects';
import { customSolutions, solutionCategories } from '@/content/customSolutions';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Hl } from '@/components/ui/Pop';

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
        <title>Case studies | {site.name}</title>
        <meta
          name="description"
          content="Nexford Digital case studies with architecture notes, plus a searchable directory of the custom systems we build."
        />
      </Helmet>

      <section className="relative overflow-hidden bg-peach border-b-2 border-plum">
        <div className="dots absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
        <span className="bob-slow absolute -right-8 top-8 w-36 h-36 rounded-full bg-accent border-2 border-plum pointer-events-none hidden md:block" aria-hidden="true" />
        <span className="spin-slow absolute right-[20%] bottom-6 w-12 h-12 rounded-[10px] bg-grape border-2 border-plum pointer-events-none hidden lg:block" aria-hidden="true" />
        <Model3D name="stack" className="absolute right-[4%] top-4 bottom-4 w-[300px] hidden lg:block" />
        <div className="shell relative pt-10 sm:pt-12 pb-10 space-y-4 max-w-3xl">
          <div className="pop-kicker">Systems portfolio</div>
          <h1 className="font-display text-[2.3rem] sm:text-5xl lg:text-[3.3rem] font-semibold tracking-tight leading-[1.08] text-ink">
            Case <Hl delay={0.3}>studies</Hl>
          </h1>
          <p className="text-sm sm:text-base text-ink/70 leading-relaxed">
            Detailed case studies with architecture notes, plus a searchable directory of the custom systems we build across ERP, mobility, commerce, fintech, education and AI.
          </p>
        </div>
      </section>

      <div className="shell pt-8 sm:pt-10 pb-20 space-y-8">
        {/* Tab switcher: case studies vs solutions directory */}
        <div className="flex flex-wrap items-center gap-2.5" role="tablist">
          <button
            onClick={() => {
              setActiveTab('flagship');
              setSelectedCategory('All');
              setSearch('');
            }}
            role="tab"
            aria-selected={activeTab === 'flagship'}
            className={`pop-chip px-4 py-2 text-xs ${activeTab === 'flagship' ? 'is-on' : ''}`}
            type="button"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Case studies ({projects.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('catalog50');
              setSelectedCategory('All');
              setSearch('');
            }}
            role="tab"
            aria-selected={activeTab === 'catalog50'}
            className={`pop-chip px-4 py-2 text-xs ${activeTab === 'catalog50' ? 'is-on' : ''}`}
            type="button"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Custom solutions directory ({customSolutions.length})</span>
          </button>
        </div>

        {/* TAB 1: CURATED FLAGSHIP SYSTEMS */}
        {activeTab === 'flagship' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Filter Bar */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-ink absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search case studies by name, module or tech stack"
                    className="w-full pl-10 pr-4 py-2.5 rounded-[12px] bg-white border-2 border-plum text-xs sm:text-sm text-ink placeholder:text-faint focus:outline-none focus:shadow-[3px_3px_0_0_rgb(var(--accent-rgb))] transition-shadow"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-faint px-1">
              <span>Showing {filteredFlagship.length} case studies</span>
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
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-ink absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search solutions by system code (e.g. NX-ERP-01), domain or capability..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-[12px] bg-white border-2 border-plum text-xs sm:text-sm text-ink placeholder:text-faint focus:outline-none focus:shadow-[3px_3px_0_0_rgb(var(--accent-rgb))] transition-shadow"
                  />
                </div>
              </div>

              {/* Category Chips */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-jakarta font-extrabold text-ink/60 mr-1">Domain</span>
                {solutionCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`pop-chip px-3 py-1 text-[11px] ${selectedCategory === cat ? 'is-on' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-faint px-1">
              <span>
                Showing {filteredCustom.length} of {customSolutions.length} solution types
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
                  className="bg-white rounded-[18px] pop pop-hover p-5 relative space-y-4 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold bg-sun text-ink border-2 border-plum">
                        {sol.code}
                      </span>
                      <span className="text-[11px] font-mono text-faint flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {sol.timeline}
                      </span>
                    </div>

                    <h3 className="text-lg font-jakarta font-extrabold text-ink">
                      {sol.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {sol.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t-2 border-dashed border-plum/20">
                    <div className="flex flex-wrap gap-1.5">
                      {sol.stack.map((st, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-mint-soft text-ink border border-plum/30"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Inquiry for ${sol.code}: ${sol.title}`)}`}
                        className="pop-btn pop-btn-white flex-1 !justify-between px-3 py-2 text-xs group/btn"
                      >
                        <span>Ask about this system</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </Link>

                      <a
                        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Nexford Digital team, I'd like a quote & timeline for ${sol.code}: ${sol.title}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="pop-btn pop-btn-green p-2.5"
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
        <section className="relative overflow-hidden rounded-[22px] bg-sun pop-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="dots absolute inset-0 opacity-50 pointer-events-none" aria-hidden="true" />
          <div className="relative space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-jakarta font-extrabold text-ink uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Need a specialized proprietary system?</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              We engineer custom software for any complex business workflow.
            </h3>
            <p className="text-xs sm:text-sm text-ink/75">
              Whether you need automated GST compliance, IoT telemetry or a multi-tenant SaaS engine, we scope it in writing, quote it and build it in milestones you can see.
            </p>
          </div>

          <Link
            to="/contact"
            className="relative pop-btn pop-btn-ink px-6 py-3 text-sm shrink-0"
          >
            Discuss your system
          </Link>
        </section>
      </div>
    </>
  );
}
