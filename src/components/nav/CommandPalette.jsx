import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FolderGit2, Compass, CornerDownLeft, X, Sparkles, Smartphone, Monitor } from 'lucide-react';
import { projects } from '@/content/projects';
import { customSolutions } from '@/content/customSolutions';
import { apps, categoryById } from '@/content/apps';
import { software } from '@/content/software';
import { routes, site } from '@/content/site.config';
import { lockScroll } from '@/lib/lenis';
import { cn } from '@/lib/utils';

export function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      lockScroll(true);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      lockScroll(false);
      setQuery('');
      setSelectedIndex(0);
    }
    return () => lockScroll(false);
  }, [isOpen]);

  const q = query.toLowerCase().trim();

  const filteredPages = routes.filter(
    (r) => r.title.toLowerCase().includes(q) || r.description?.toLowerCase().includes(q),
  );

  const matchProduct = (p) =>
    p.name.toLowerCase().includes(q) ||
    p.tagline?.toLowerCase().includes(q) ||
    p.summary?.toLowerCase().includes(q) ||
    p.category?.toLowerCase().includes(q);
  const filteredApps = apps.filter(matchProduct);
  const filteredSoftware = software.filter(matchProduct);

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category?.some((c) => c.toLowerCase().includes(q)) ||
      p.summary?.toLowerCase().includes(q) ||
      p.stack?.some((s) => s.toLowerCase().includes(q)),
  );

  const filteredSolutions = customSolutions.filter(
    (s) =>
      s.code.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q),
  );

  const allItems = [
    ...filteredPages.map((p) => ({
      type: 'page',
      id: `page-${p.path}`,
      title: p.title,
      subtitle: p.description,
      action: () => {
        navigate(p.path);
        onClose();
      },
    })),
    ...filteredApps.slice(0, q ? 12 : 6).map((a) => ({
      type: 'app',
      id: `app-${a.slug}`,
      title: a.name,
      subtitle: a.tagline,
      badge: categoryById(a.category)?.label || 'App',
      action: () => {
        navigate(`/apps/${a.slug}`);
        onClose();
      },
    })),
    ...filteredSoftware.slice(0, q ? 10 : 4).map((w) => ({
      type: 'web',
      id: `web-${w.slug}`,
      title: w.name,
      subtitle: w.tagline,
      badge: 'Software',
      action: () => {
        navigate(`/software/${w.slug}`);
        onClose();
      },
    })),
    ...filteredProjects.map((p) => ({
      type: 'flagship',
      id: `project-${p.slug}`,
      title: p.name,
      subtitle: p.summary,
      badge: p.status,
      action: () => {
        navigate(`/projects/${p.slug}`);
        onClose();
      },
    })),
    ...filteredSolutions.slice(0, 15).map((s) => ({
      type: 'customSolution',
      id: `solution-${s.code}`,
      title: `${s.code}: ${s.title}`,
      subtitle: s.summary,
      badge: s.category,
      action: () => {
        navigate(`/contact?subject=${encodeURIComponent(`Inquiry for ${s.code}: ${s.title}`)}`);
        onClose();
      },
    })),
  ];

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (allItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (allItems.length || 1)) % (allItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (allItems[selectedIndex]) {
          allItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, allItems, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-bg/80 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="fixed inset-0 -z-10"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="w-full max-w-xl rounded-2xl border border-line bg-surface-1 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
        {/* Search header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-line bg-surface-2/60">
          <Search className="w-4 h-4 text-accent-text shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, software, case studies and pages..."
            className="w-full bg-transparent text-sm font-mono text-ink placeholder:text-faint focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-faint hover:text-ink transition-colors cursor-pointer"
              type="button"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="px-1.5 py-0.5 rounded bg-surface-3 border border-line text-[10px] font-mono text-faint">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 divide-y divide-line/30">
          {allItems.length === 0 ? (
            <div className="p-8 text-center text-xs font-mono text-faint">
              Nothing found for "{query}". Try taxi, grocery, ERP or CRM.
            </div>
          ) : (
            allItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    'w-full text-left flex items-center justify-between gap-3 p-3 rounded-lg transition-colors cursor-pointer',
                    isSelected ? 'bg-surface-2 border border-line' : 'hover:bg-surface-2/40',
                  )}
                  type="button"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div
                      className={cn(
                        'w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-xs',
                        item.type === 'flagship' || item.type === 'app'
                          ? 'bg-accent/10 text-accent-text'
                          : item.type === 'web'
                          ? 'bg-teal-500/10 text-accent-2'
                          : item.type === 'customSolution'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-sky-500/10 text-accent-2',
                      )}
                    >
                      {item.type === 'app' ? (
                        <Smartphone className="w-3.5 h-3.5" />
                      ) : item.type === 'web' ? (
                        <Monitor className="w-3.5 h-3.5" />
                      ) : item.type === 'flagship' ? (
                        <FolderGit2 className="w-3.5 h-3.5" />
                      ) : item.type === 'customSolution' ? (
                        <Sparkles className="w-3.5 h-3.5" />
                      ) : (
                        <Compass className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="truncate">
                      <div className="text-sm font-medium text-ink truncate">{item.title}</div>
                      {item.subtitle && (
                        <div className="text-xs text-muted truncate">{item.subtitle}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-3 border border-line text-faint">
                        {item.badge}
                      </span>
                    )}
                    {isSelected && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-accent-text" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-line bg-surface-2/40 flex items-center justify-between text-[11px] font-mono text-faint">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
          <span>{site.name} · {apps.length} apps · {software.length} systems</span>
        </div>
      </div>
    </div>
  );
}
