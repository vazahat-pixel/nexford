import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Eye, Sparkles } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Tag } from '@/components/ui/Tag';
import { ProjectMockup } from '@/components/projects/ProjectMockup';
import { cn, pad } from '@/lib/utils';

export function ProjectCard({ project, featured = false, className }) {
  const hasMockup = Boolean(project.cover?.mockup || project.cover?.src);

  return (
    <motion.article
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      className={cn(
        'group relative bg-white rounded-[18px] pop pop-hover flex flex-col justify-between overflow-hidden',
        featured ? 'p-6 sm:p-7' : 'p-5 sm:p-6',
        className,
      )}
      data-cursor="INSPECT"
    >
      
      <div>
        {/* Header: Rank + Status + Link */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-jakarta text-xs font-extrabold text-ink bg-sun px-2 py-0.5 rounded-full border-2 border-plum">
              // {pad(project.rank)}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="w-9 h-9 rounded-full bg-accent border-2 border-plum flex items-center justify-center text-white transition-transform duration-200 group-hover:rotate-12 shrink-0"
            aria-label={`View ${project.name} case study`}
          >
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Visual Screenshot or Mockup Preview with Lightbox Inspector */}
        {hasMockup && (
          <div className="mb-5 overflow-hidden rounded-[12px] border-2 border-plum">
            <ProjectMockup
              src={project.cover.src}
              mockup={project.cover.mockup}
              alt={project.name}
            />
          </div>
        )}

        {/* Title & Descriptor */}
        <h3 className="text-xl sm:text-2xl font-jakarta font-extrabold tracking-tight text-ink mb-1">
          <Link to={`/projects/${project.slug}`} className="focus:outline-none">
            {project.name}
          </Link>
        </h3>

        {project.publicDescriptor && (
          <p className="text-xs sm:text-sm font-semibold text-accent-text mb-3">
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
                  className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-lilac text-ink border border-plum/30"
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
