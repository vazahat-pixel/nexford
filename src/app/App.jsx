import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { scrollToTop } from '@/lib/lenis';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/nav/Footer';
import { CommandPalette } from '@/components/nav/CommandPalette';
import { QuickContactBar } from '@/components/nav/QuickContactBar';
import { ClickEffects, RouteProgress, PageFallback } from '@/components/ui/Feedback';
import { Tilt3D } from '@/components/three/Tilt3D';
import { HomePage } from '@/pages/HomePage';

// Every page except Home is split into its own chunk, so the first load stays
// small and heavy pages (3D lab, case studies) only download when opened.
const page = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const AppsPage = page(() => import('@/pages/AppsPage'), 'AppsPage');
const SoftwarePage = page(() => import('@/pages/SoftwarePage'), 'SoftwarePage');
const ProductPage = page(() => import('@/pages/ProductPage'), 'ProductPage');
const CompanyPage = page(() => import('@/pages/CompanyPage'), 'CompanyPage');
const ContactPage = page(() => import('@/pages/ContactPage'), 'ContactPage');
const ProjectsPage = page(() => import('@/pages/ProjectsPage'), 'ProjectsPage');
const ProjectDetailPage = page(() => import('@/pages/ProjectDetailPage'), 'ProjectDetailPage');
const AboutPage = page(() => import('@/pages/AboutPage'), 'AboutPage');
const SystemsPage = page(() => import('@/pages/SystemsPage'), 'SystemsPage');
const ExperiencePage = page(() => import('@/pages/ExperiencePage'), 'ExperiencePage');
const SkillsPage = page(() => import('@/pages/SkillsPage'), 'SkillsPage');
const ArchitecturePage = page(() => import('@/pages/ArchitecturePage'), 'ArchitecturePage');
const LabPage = page(() => import('@/pages/LabPage'), 'LabPage');
const ResumePage = page(() => import('@/pages/ResumePage'), 'ResumePage');
const NotFoundPage = page(() => import('@/pages/NotFoundPage'), 'NotFoundPage');

// Warm the chunks for the main nav once the browser is idle, so clicks feel instant.
function usePrefetchMainPages() {
  useEffect(() => {
    const warm = () => {
      import('@/pages/AppsPage');
      import('@/pages/SoftwarePage');
      import('@/pages/ProductPage');
      import('@/pages/CompanyPage');
      import('@/pages/ContactPage');
      import('@/pages/ProjectsPage');
    };
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
    const id = idle(warm);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();
  usePrefetchMainPages();

  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink relative selection:bg-accent/15 selection:text-ink">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <RouteProgress />
      <ClickEffects />
      <Tilt3D />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main-content" className="flex-1 pt-[var(--nav-h)] relative z-10">
        <Suspense fallback={<PageFallback />}>
          {/* Keyed so each page fades in; there is no exit animation to wait for. */}
          <div key={location.pathname} className="page-enter">
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/apps" element={<AppsPage />} />
              <Route path="/apps/:slug" element={<ProductPage kind="app" />} />
              <Route path="/software" element={<SoftwarePage />} />
              <Route path="/software/:slug" element={<ProductPage kind="web" />} />
              <Route path="/company" element={<CompanyPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/project/:slug" element={<ProjectDetailPage />} />
              <Route path="/systems" element={<SystemsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </Suspense>
      </main>

      <QuickContactBar />
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <Footer />
    </div>
  );
}
