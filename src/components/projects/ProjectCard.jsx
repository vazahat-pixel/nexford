import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Sparkles } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tag } from '@/components/ui/Tag';
import { CrosshairGroup } from '@/components/ui/Crosshair';
import { ProjectMockup } from '@/components/projects/ProjectMockup';
import { cn, pad } from '@/lib/utils';

export function ProjectCard({ project, featured = false, className }) {
  const hasMockup = Boolean(project.cover?.mockup || project.cover?.src);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
      className={cn(
        'group relative glass-card rounded-2xl transition-all duration-300 border border-line/80 hover:border-accent/40 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden',
        featured ? 'p-6 sm:p-7' : 'p-5 sm:p-6',
        className,
      )}
      data-cursor="INSPECT"
    >
      <CrosshairGroup />

      <div>
        {/* Header: Rank + Status + Link */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-accent-text bg-accent/10 px-2 py-0.5 rounded border border-accent/20">
              // {pad(project.rank)}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="w-9 h-9 rounded-full bg-surface-1 border border-line flex items-center justify-center text-muted group-hover:text-white group-hover:border-accent group-hover:bg-accent transition-all duration-300 shrink-0 shadow-xs"
            aria-label={`View ${project.name} case study`}
          >
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Visual Screenshot or Mockup Preview with Lightbox Inspector */}
        {hasMockup && (
          <div className="mb-5 overflow-hidden rounded-xl border border-line/60 shadow-md group-hover:border-accent/40 transition-colors">
            <ProjectMockup
              src={project.cover.src}
              mockup={project.cover.mockup}
              alt={project.name}
            />
          </div>
        )}

        {/* Title & Descriptor */}
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mb-1 group-hover:text-accent-text transition-colors">
          <Link to={`/projects/${project.slug}`} className="focus:outline-none">
            {project.name}
          </Link>
        </h3>

        {project.publicDescriptor && (
          <p className="text-xs sm:text-sm font-semibold text-accent-2 mb-3">
            {project.publicDescriptor}
          </p>
        )}

        <p className="text-sm text-muted line-clamp-3 mb-5 leading-relaxed">
          {project.summary}
        </p>

        {/* Verified Modules Snippet */}
        {project.modules && project.modules.length > 0 && (
          <div className="mb-4 pt-3 border-t border-line/60">
            <div className="text-[11px] font-mono text-faint mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-semibold text-ink">Core Verified Modules ({project.modules.length})</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.modules.slice(0, 4).map((mod, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-2 text-muted border border-line hover:text-ink hover:border-line-strong transition-colors"
                >
                  {mod.name}
                </span>
              ))}
              {project.modules.length > 4 && (
                <span className="px-1.5 py-0.5 text-[11px] font-mono text-faint">
                  +{project.modules.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer: Tech Stack Tags & Link */}
      <div className="pt-4 border-t border-line/80 flex flex-wrap gap-1.5 items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.stack?.map((tech, idx) => (
            <Tag key={idx} variant="subtle" className="text-[11px]">
              {tech}
            </Tag>
          ))}
        </div>
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-mono font-medium text-accent-text group-hover:translate-x-1 transition-transform"
        >
          <span>Architecture Specs</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </motion.article>
  );
}
