import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Command, MessageCircle, Phone, ArrowUpRight, Sparkles } from 'lucide-react';
import { site, navLinks, founder } from '@/content/site.config';
import { cn } from '@/lib/utils';

export function Navbar({ onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${founder.name.split(' ')[0]}, I would like to discuss an app / software project with Nexford Digital.`,
  )}`;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  const isActive = (to) => location.pathname === to || (to !== '/' && location.pathname.startsWith(`${to}/`));

  return (
    <header
      data-site-nav
      className="fixed top-0 left-0 right-0 z-50 h-[var(--nav-h)] bg-bg/80 backdrop-blur-xl border-b border-line/70 transition-all shadow-xs"
    >
      {/* Reading progress: a thin line along the bottom edge of the bar that fills as the page scrolls. */}
      <motion.div aria-hidden className="absolute left-0 right-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#2DD4BF]" style={{ scaleX: progress }} />
      <div className="shell h-full flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          to="/"
          className="btn-tactile flex items-center gap-3 group focus:outline-none"
          aria-label={`${site.name} Home`}
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-[#121110] text-white flex items-center justify-center font-display font-bold text-sm shadow-md shadow-orange-600/20 border border-white/10 group-hover:scale-105 transition-transform overflow-hidden relative">
              <span className="absolute inset-0 bg-gradient-to-br from-[#F97316]/70 via-transparent to-[#0E6E86]/60" />
              <span className="relative">N</span>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-emerald-400/40 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-ink group-hover:text-accent-text transition-colors leading-none flex items-center gap-1.5">
              {site.name}
            </span>
            <span className="text-[10px] font-mono text-faint tracking-wider uppercase mt-1 flex items-center gap-1">
              <span>by</span>
              <span className="text-accent-text font-semibold">{founder.name}</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links with Animated Active Indicator Pill */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1 rounded-xl bg-surface-1/60 border border-line/60 backdrop-blur-md" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'relative px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors z-10',
                  active
                    ? 'text-ink font-semibold'
                    : 'text-muted hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 rounded-lg bg-surface-1 border border-line shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Direct WhatsApp + Command Palette Trigger + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Direct WhatsApp Pill with Pulsing Ring */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-tactile btn-shimmer hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold shadow-md shadow-emerald-600/20 transition-all"
            title={`Chat on WhatsApp with ${founder.name}`}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>WhatsApp</span>
          </a>

          {/* Command Palette Trigger */}
          <button
            onClick={onOpenPalette}
            className="btn-tactile flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-surface-1 hover:bg-surface-2 border border-line hover:border-line-strong text-muted hover:text-ink text-xs font-mono transition-all shadow-xs"
            title="Search apps, software and pages (Ctrl+K)"
            type="button"
          >
            <Command className="w-3.5 h-3.5 text-accent-text" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline px-1.5 py-0.5 rounded bg-surface-2 border border-line text-[10px] text-faint">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl bg-surface-1 border border-line text-muted hover:text-ink transition-colors cursor-pointer shadow-xs"
            aria-label="Toggle navigation menu"
            type="button"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[var(--nav-h)] bg-surface-1/98 backdrop-blur-xl border-b border-line p-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-4 py-2.5 rounded-lg text-sm font-mono transition-colors',
                  isActive(item.to)
                    ? 'bg-accent/10 text-accent-text font-semibold border border-accent/20'
                    : 'text-muted hover:text-ink hover:bg-surface-2',
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-4 mt-2 border-t border-line flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-tactile flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-mono font-semibold"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
              <div className="flex items-center justify-between text-xs font-mono text-faint px-1 pt-1">
                <span>Led by {founder.name}</span>
                <span className="text-emerald-600 font-medium">● {site.availability}</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
