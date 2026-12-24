import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { startLenis, stopLenis, scrollToTop } from '@/lib/lenis';
import { Navbar } from '@/components/nav/Navbar';
import { Footer } from '@/components/nav/Footer';
import { CommandPalette } from '@/components/nav/CommandPalette';
import { CursorFollower } from '@/components/ui/CursorFollower';
import { QuickContactBar } from '@/components/nav/QuickContactBar';
import { AmbientOrbs } from '@/components/ui/AmbientOrbs';

// Pages
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { SystemsPage } from '@/pages/SystemsPage';
import { ExperiencePage } from '@/pages/ExperiencePage';
import { SkillsPage } from '@/pages/SkillsPage';
import { ArchitecturePage } from '@/pages/ArchitecturePage';
import { LabPage } from '@/pages/LabPage';
import { ResumePage } from '@/pages/ResumePage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { AppsPage } from '@/pages/AppsPage';
import { SoftwarePage } from '@/pages/SoftwarePage';
import { ProductPage } from '@/pages/ProductPage';
import { CompanyPage } from '@/pages/CompanyPage';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = startLenis();
    return () => {
      stopLenis();
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  // Global keyboard shortcut for Command Palette (Cmd+K / Ctrl+K)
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
      {/* Skip to Content for screen-readers and keyboard users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Subtle Warm Film Grain Texture */}
      <div className="grain" aria-hidden="true" />

      {/* Floating Radiant Ambient Orbs */}
      <AmbientOrbs />

      {/* Custom Desktop Cursor Dot */}
      <CursorFollower />

      {/* Fixed Navigation Header */}
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      {/* Main Content Viewport with Smooth Page Transitions */}
      <main id="main-content" className="flex-1 pt-[var(--nav-h)] relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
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
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Direct Floating Quick Contact Dock (WhatsApp, Phone, Email) */}
      <QuickContactBar />

      {/* Global Command Palette */}
      <CommandPalette isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
