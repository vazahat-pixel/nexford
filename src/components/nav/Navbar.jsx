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
      className="fixed top-0 left-0 right-0 z-50 h-[var(--nav-h)] bg-bg/95 border-b-2 border-plum"
    >
      {/* Reading progress: a thin line along the bottom edge of the bar that fills as the page scrolls. */}
      <motion.div aria-hidden className="absolute left-0 right-0 -bottom-[2px] h-[4px] origin-left bg-accent" style={{ scaleX: progress }} />
      <div className="shell h-full flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          to="/"
          className="btn-tactile flex items-center gap-3 group focus:outline-none"
          aria-label={`${site.name} Home`}
        >
          <div className="relative wiggle">
            <div className="w-10 h-10 rounded-[12px] bg-accent text-white flex items-center justify-center font-display font-semibold text-lg pop-sm -rotate-3 group-hover:rotate-0 transition-transform">
              N
            </div>
            <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-mint border-2 border-plum" />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] font-jakarta font-extrabold tracking-tight text-ink group-hover:text-accent-text transition-colors leading-none flex items-center gap-1.5">
              {site.name}
            </span>
            <span className="text-[10px] font-mono text-faint tracking-wider uppercase mt-1 flex items-center gap-1">
              <span>by</span>
              <span className="text-accent-text font-semibold">{founder.name}</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links with Animated Active Indicator Pill */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'relative px-3.5 py-2 rounded-xl text-[13px] font-jakarta font-bold transition-colors z-10',
                  active
                    ? 'text-ink'
                    : 'text-ink/70 hover:text-ink hover:bg-plum/5',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    className="absolute inset-0 rounded-xl bg-sun pop-sm -z-10"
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
            className="pop-btn pop-btn-green hidden sm:inline-flex px-3.5 py-2 text-[13px]"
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
            className="pop-btn pop-btn-white px-2.5 py-2 text-[12px] !font-bold"
            title="Search apps, software and pages (Ctrl+K)"
            type="button"
          >
            <Command className="w-3.5 h-3.5 text-accent-text" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline px-1.5 py-0.5 rounded-md bg-surface-2 border border-plum/30 text-[10px] text-faint font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden pop-btn pop-btn-white p-2"
            aria-label="Toggle navigation menu"
            type="button"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-[var(--nav-h)] bg-bg border-b-2 border-plum p-5 shadow-[0_12px_0_0_rgb(var(--text-rgb)/0.08)]">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-4 py-2.5 rounded-xl text-sm font-jakarta font-bold transition-colors border-2',
                  isActive(item.to)
                    ? 'bg-sun text-ink border-plum shadow-pop-sm'
                    : 'text-ink/80 border-transparent hover:bg-surface-2',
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
                className="pop-btn pop-btn-green w-full py-2.5 text-sm"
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
