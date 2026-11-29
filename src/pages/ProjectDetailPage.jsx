import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Cpu,
  Database,
} from 'lucide-react';
import { projects } from '@/content/projects';
import { site } from '@/content/site.config';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tag } from '@/components/ui/Tag';
import { FlowDiagram } from '@/components/diagrams/FlowDiagram';
import { ProjectMockup } from '@/components/projects/ProjectMockup';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { CrosshairGroup } from '@/components/ui/Crosshair';
import { pad } from '@/lib/utils';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex];

  if (!project) {
    return (
      <div className="shell py-24 text-center space-y-4">
        <h1 className="text-2xl font-bold text-ink">Project Not Found</h1>
        <p className="text-sm font-mono text-faint">
          The project slug "{slug}" does not exist in the engineering catalog.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 border border-line text-xs font-mono text-ink hover:border-line-strong transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <>
      <Helmet>
        <title>{project.name} Case Study | {site.name}</title>
        <meta name="description" content={project.summary} />
      </Helmet>

      <article className="shell pt-10 sm:pt-14 pb-24 space-y-12 max-w-5xl">
        {/* Back Link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-ink transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Header Section */}
        <header className="space-y-6 pb-8 border-b border-line">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-xs text-accent-text font-medium">
              PROJECT // {pad(project.rank)}
            </span>
            <StatusBadge status={project.status} />
            {project.category?.map((c, i) => (
              <Tag key={i} variant="subtle" className="text-[11px]">
                {c}
              </Tag>
            ))}
          </div>

          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            {project.name}
          </h1>

          {project.publicDescriptor && (
            <p className="text-base sm:text-lg font-medium text-accent-2/90">
              {project.publicDescriptor}
            </p>
          )}

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {/* Links Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-text text-bg text-xs font-mono font-medium hover:opacity-90 transition-opacity"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.links?.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repository</span>
              </a>
            )}
            <div className="text-xs font-mono text-faint ml-auto">
              Visibility: <span className="text-ink uppercase">{project.repoVisibility || 'Private Enterprise'}</span>
            </div>
          </div>
        </header>

        {/* Mockup Preview Showcase */}
        {project.cover?.mockup && (
          <section className="space-y-3">
            <div className="text-xs font-mono text-faint uppercase tracking-wider">
              SYSTEM INTERFACE PREVIEW
            </div>
            <ProjectMockup mockup={project.cover.mockup} alt={project.cover.alt} />
          </section>
        )}

        {/* Architecture & Flow Diagrams */}
        {project.diagrams && project.diagrams.length > 0 && (
          <section className="space-y-4">
            <div className="text-xs font-mono text-accent-text uppercase tracking-wider">
              FLOW ARCHITECTURE
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.diagrams.map((diag, idx) => (
                <FlowDiagram
                  key={idx}
                  title={diag.title}
                  nodes={diag.nodes}
                  verified={diag.verified}
                />
              ))}
            </div>
          </section>
        )}

        {/* Detailed Sections Breakdown */}
        {project.sections && (
          <div className="space-y-12 pt-6">
            {Object.entries(project.sections).map(([key, sec]) => {
              if (!sec) return null;
              const titleMap = {
                overview: 'System Overview',
                problem: 'Problem Statement & Requirements',
                architecture: 'Technical Architecture & Data Flow',
                security: 'Security, Concurrency & Data Integrity',
                scaling: 'Scaling & Production Considerations',
                lessons: 'Engineering Insights & Trade-offs',
              };
              const title = titleMap[key] || key.charAt(0).toUpperCase() + key.slice(1);

              return (
                <section key={key} className="space-y-4 border-t border-line/80 pt-8">
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <span>{title}</span>
                  </h2>

                  {sec.body && (
                    <div className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
                      {sec.body.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="space-y-2 pt-2">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="text-xs sm:text-sm text-muted flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-accent-text shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.code && (
                    <div className="pt-3">
                      <CodeBlock
                        title={sec.code.title}
                        lang={sec.code.lang}
                        content={sec.code.content}
                      />
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {/* Implemented Modules List */}
        {project.modules && project.modules.length > 0 && (
          <section className="space-y-4 border-t border-line pt-8">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              System Modules Breakdown
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {project.modules.map((m, idx) => (
                <div
                  key={idx}
                  className="surface p-3.5 rounded-lg border border-line flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink">{m.name}</span>
                    <StatusBadge status={m.status} className="text-[10px] px-1.5 py-0" />
                  </div>
                  {m.note && (
                    <p className="text-[11px] font-mono text-faint">{m.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack Matrix */}
        {project.stack && project.stack.length > 0 && (
          <section className="space-y-3 border-t border-line pt-8">
            <h3 className="text-sm font-mono text-faint uppercase tracking-wider">
              TECHNOLOGY MATRIX
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech, i) => (
                <Tag key={i} className="text-xs font-mono py-1 px-3">
                  {tech}
                </Tag>
              ))}
            </div>
          </section>
        )}

        {/* Pagination: Next & Previous Project Navigation */}
        <div className="border-t border-line pt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="surface p-4 rounded-xl hover:border-accent/40 transition-colors group flex flex-col items-start"
            >
              <span className="text-[11px] font-mono text-faint flex items-center gap-1.5 mb-1">
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                Previous Project
              </span>
              <span className="text-sm font-semibold text-ink group-hover:text-accent-text transition-colors">
                {prevProject.name}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="surface p-4 rounded-xl hover:border-accent/40 transition-colors group flex flex-col items-end text-right"
            >
              <span className="text-[11px] font-mono text-faint flex items-center gap-1.5 mb-1">
                Next Project
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-sm font-semibold text-ink group-hover:text-accent-text transition-colors">
                {nextProject.name}
              </span>
            </Link>
          )}
        </div>
      </article>
    </>
  );
}

