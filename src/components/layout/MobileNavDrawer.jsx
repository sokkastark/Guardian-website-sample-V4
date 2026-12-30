import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import {
  navigationConfig,
  getMobileChildren,
  isParentActive,
  isMobileChildActive,
} from '../../config/navigation';
import { totalFeaturesCount } from '../../data/productFeatures';
import { handleInPageLinkClick } from '../../utils/scroll';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileNavDrawer({
  isOpen,
  isSearchOpen = false,
  onClose,
  onOpenSearch,
  triggerRef,
  pathname,
  hash,
}) {
  const [drilldownItem, setDrilldownItem] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(null);
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const backBtnRef = useRef(null);
  const platformTriggerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const currentPath = pathname + hash;

  // Reset panel state on open: auto-open active accordion (except drilldown items)
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setDrilldownItem(null);
      const activeGroup = navigationConfig.find(
        (item) =>
          item.children &&
          item.mobileMode !== 'drilldown' &&
          isParentActive(currentPath, item)
      );
      setOpenAccordion(activeGroup ? activeGroup.label : null);

      const timer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      wasOpenRef.current = true;
      return () => clearTimeout(timer);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, currentPath, triggerRef]);

  // Escape dismissal & Tab focus trap inside drawer (paused while QuickSearchModal is on top)
  useEffect(() => {
    if (!isOpen || isSearchOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSearchOpen, onClose]);

  const handleOpenDrilldown = (item) => {
    setDrilldownItem(item);
    setTimeout(() => backBtnRef.current?.focus(), 60);
  };

  const handleBackFromDrilldown = () => {
    setDrilldownItem(null);
    setTimeout(() => platformTriggerRef.current?.focus(), 60);
  };

  const handleNavigate = (e, targetPath) => {
    onClose();
    handleInPageLinkClick(e, pathname, hash, targetPath, { delay: 60 });
  };

  const toggleAccordion = (label) => {
    setOpenAccordion((prev) => (prev === label ? null : label));
  };

  const drilldownChildren = drilldownItem ? getMobileChildren(drilldownItem) : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          id="mobile-navigation-drawer"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-guardian-dark/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Full-Height 100dvh Slide-Over Panel */}
          <motion.aside
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-[420px] h-[100dvh] bg-white shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Pinned Drawer Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-guardian-border shrink-0">
              <Link
                to="/"
                onClick={(e) => handleNavigate(e, '/')}
                className="flex items-center min-h-11 px-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
                aria-label="Guardian Health Service Home"
              >
                <img
                  src="/logos/Logo.webp"
                  alt="Guardian Health Service"
                  width={712}
                  height={192}
                  decoding="async"
                  className="h-7 w-auto object-contain"
                />
              </Link>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={(e) => onOpenSearch(e.currentTarget)}
                  aria-label="Open Quick Search"
                  className="min-w-11 min-h-11 flex items-center justify-center rounded-xl text-guardian-dark hover:text-guardian-purple hover:bg-guardian-purple-soft transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
                >
                  <Search className="w-5 h-5" />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Navigation Menu"
                  className="min-w-11 min-h-11 flex items-center justify-center rounded-xl text-guardian-dark hover:text-guardian-purple hover:bg-guardian-purple-soft transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Quick Search Entry Point */}
            <div className="px-4 py-3 border-b border-guardian-border-soft bg-guardian-surface shrink-0">
              <button
                type="button"
                onClick={(e) => onOpenSearch(e.currentTarget)}
                className="w-full min-h-11 px-3.5 py-2.5 rounded-xl bg-white border border-guardian-border hover:border-guardian-purple/50 text-left flex items-center gap-2.5 text-sm text-guardian-muted transition-colors cursor-pointer shadow-2xs focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
              >
                <Search className="w-4 h-4 text-guardian-purple shrink-0" />
                <span className="truncate">Search pages &amp; {totalFeaturesCount} features…</span>
              </button>
            </div>

            {/* Scrollable Navigation Body */}
            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto overscroll-contain relative"
            >
              <AnimatePresence mode="wait" initial={false}>
                {drilldownItem ? (
                  /* Platform Drill-Down View */
                  <motion.div
                    key={`drilldown-${drilldownItem.label}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="p-4 flex flex-col gap-1.5"
                  >
                    <button
                      ref={backBtnRef}
                      type="button"
                      onClick={handleBackFromDrilldown}
                      className="min-h-11 -ml-1 px-2.5 rounded-xl inline-flex items-center gap-1.5 text-sm font-semibold text-guardian-purple hover:bg-guardian-purple-soft transition-colors self-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to Menu</span>
                    </button>

                    <div className="pt-2 pb-2 px-1 border-b border-guardian-border-soft mb-1">
                      <h2 className="text-lg font-bold text-guardian-dark">
                        {drilldownItem.label}
                      </h2>
                      <p className="text-xs text-guardian-muted">
                        Explore the overview and all 11 connected modules
                      </p>
                    </div>

                    {drilldownChildren.map((child) => {
                      const active = isMobileChildActive(
                        currentPath,
                        child.path,
                        drilldownItem.path
                      );
                      const isOverview = child.path === drilldownItem.path;

                      return (
                        <Link
                          key={child.path + child.label}
                          to={child.path}
                          aria-current={active ? 'page' : undefined}
                          onClick={(e) => handleNavigate(e, child.path)}
                          className={`min-h-11 px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
                            active
                              ? 'bg-guardian-purple-soft text-guardian-purple font-semibold'
                              : isOverview
                              ? 'bg-guardian-bg-soft text-guardian-dark font-semibold border border-guardian-border-soft hover:border-guardian-purple/30 mb-1'
                              : 'text-guardian-body hover:bg-guardian-bg-soft hover:text-guardian-purple font-medium'
                          }`}
                        >
                          <span>{child.label}</span>
                          {isOverview && (
                            <span className="text-[11px] uppercase font-mono tracking-wider text-guardian-purple bg-white px-2 py-0.5 rounded-md border border-guardian-border-soft">
                              Overview
                            </span>
                          )}
                        </Link>
                      );
                    })}

                    <button
                      type="button"
                      onClick={(e) => onOpenSearch(e.currentTarget)}
                      className="mt-3 min-h-11 px-3.5 py-2.5 rounded-xl bg-guardian-purple-soft/70 border border-guardian-purple/20 text-guardian-purple text-sm font-semibold flex items-center justify-center gap-2 hover:bg-guardian-purple-soft transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple"
                    >
                      <Search className="w-4 h-4" />
                      <span>Search all {totalFeaturesCount} features</span>
                    </button>
                  </motion.div>
                ) : (
                  /* Top-Level Hybrid Menu View */
                  <motion.div
                    key="main-menu"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="p-4 flex flex-col gap-1"
                  >
                    {navigationConfig.map((item) => {
                      const parentActive = isParentActive(currentPath, item);
                      const isDirect = !item.children;
                      const isDrilldown = item.mobileMode === 'drilldown';
                      const isExpanded = openAccordion === item.label;
                      const mobileChildren = getMobileChildren(item);

                      if (isDirect) {
                        return (
                          <Link
                            key={item.label}
                            to={item.path}
                            aria-current={pathname === item.path ? 'page' : undefined}
                            onClick={(e) => handleNavigate(e, item.path)}
                            className={`min-h-12 px-3.5 py-2.5 rounded-xl text-base font-medium flex items-center justify-between transition-colors border-b border-guardian-border/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
                              parentActive
                                ? 'bg-guardian-purple-soft text-guardian-purple font-semibold'
                                : 'text-guardian-dark hover:bg-guardian-bg-soft hover:text-guardian-purple'
                            }`}
                          >
                            <span>{item.label}</span>
                          </Link>
                        );
                      }

                      if (isDrilldown) {
                        return (
                          <button
                            key={item.label}
                            ref={platformTriggerRef}
                            type="button"
                            onClick={() => handleOpenDrilldown(item)}
                            className={`w-full min-h-12 px-3.5 py-2.5 rounded-xl text-base font-medium flex items-center justify-between transition-colors border-b border-guardian-border/40 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
                              parentActive
                                ? 'bg-guardian-purple-soft text-guardian-purple font-semibold'
                                : 'text-guardian-dark hover:bg-guardian-bg-soft hover:text-guardian-purple'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{item.label}</span>
                              {parentActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-guardian-purple" />
                              )}
                            </span>
                            <span className="inline-flex items-center gap-2 text-guardian-muted">
                              <span className="text-xs font-mono bg-guardian-bg-soft px-2 py-0.5 rounded-full border border-guardian-border-soft text-guardian-plum">
                                {item.children.length}
                              </span>
                              <ChevronRight className="w-5 h-5" />
                            </span>
                          </button>
                        );
                      }

                      return (
                        <div
                          key={item.label}
                          className="border-b border-guardian-border/40 last:border-b-0"
                        >
                          <button
                            type="button"
                            onClick={() => toggleAccordion(item.label)}
                            aria-expanded={isExpanded}
                            aria-controls={`mobile-accordion-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                            className={`w-full min-h-12 px-3.5 py-2.5 rounded-xl text-base font-medium flex items-center justify-between transition-colors cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
                              parentActive
                                ? 'text-guardian-purple font-semibold bg-guardian-purple-soft/60'
                                : 'text-guardian-dark hover:bg-guardian-bg-soft hover:text-guardian-purple'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{item.label}</span>
                              {parentActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-guardian-purple" />
                              )}
                            </span>
                            <ChevronDown
                              className={`w-5 h-5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-guardian-purple' : 'text-guardian-gray'
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                id={`mobile-accordion-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className="overflow-hidden"
                              >
                                <div className="pl-3 pr-1 pb-2.5 pt-1 flex flex-col gap-0.5">
                                  {mobileChildren.map((child) => {
                                    const active = isMobileChildActive(
                                      currentPath,
                                      child.path,
                                      item.path
                                    );
                                    const isOverview = child.isOverview || child.path === item.path;

                                    return (
                                      <Link
                                        key={child.path + child.label}
                                        to={child.path}
                                        aria-current={active ? 'page' : undefined}
                                        onClick={(e) => handleNavigate(e, child.path)}
                                        className={`min-h-11 px-3 py-2 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
                                          active
                                            ? 'bg-guardian-purple-soft text-guardian-purple font-semibold'
                                            : isOverview
                                            ? 'text-guardian-dark font-semibold hover:bg-guardian-bg-soft hover:text-guardian-purple'
                                            : 'text-guardian-plum hover:bg-guardian-bg-soft hover:text-guardian-purple font-medium'
                                        }`}
                                      >
                                        <span>{child.label}</span>
                                        {isOverview && (
                                          <span className="text-[11px] uppercase font-mono tracking-wider text-guardian-muted bg-guardian-bg-soft px-1.5 py-0.5 rounded border border-guardian-border-soft">
                                            Overview
                                          </span>
                                        )}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            {/* Pinned Thumb-Zone Bottom CTA Area */}
            <div className="border-t border-guardian-border bg-guardian-surface px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col gap-2.5 shrink-0">
              <Link
                to="/company?intent=demo#contact"
                onClick={(e) => handleNavigate(e, '/company?intent=demo#contact')}
                className="w-full min-h-11 flex items-center justify-center rounded-full font-semibold text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-md shadow-guardian-purple/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple focus-visible:ring-offset-2"
              >
                Request a Demo
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="https://www.itsguardian.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-guardian-purple bg-purple-50 hover:bg-purple-100 border border-guardian-purple/30 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-guardian-coral shrink-0" />
                  <span className="truncate">Guardian AI</span>
                </a>
                <a
                  href="https://live.itsguardian.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-guardian-dark bg-white hover:bg-guardian-purple-soft border border-guardian-border transition-colors"
                >
                  <span>Login</span>
                  <ExternalLink className="w-3.5 h-3.5 text-guardian-muted shrink-0" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
