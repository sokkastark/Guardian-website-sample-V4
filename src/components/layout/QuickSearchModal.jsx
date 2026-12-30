import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Layers, Compass, FileText } from 'lucide-react';
import { navigationConfig } from '../../config/navigation';
import { productFeatureCategories } from '../../data/productFeatures';

const PRIMARY_PAGE_SUBTITLES = {
  '/': 'Overview of Guardian population health platform',
  '/platform': '11 connected clinical and analytics modules',
  '/solutions': 'Solutions for ACOs, payers, CINs, and care teams',
  '/intelligence': 'Clinical knowledge graph, AI/NLP, and predictive workflows',
  '/data-integration': 'EHR, claims, HIE/ADT, labs, pharmacy, and APIs',
  '/resources': 'Insights, implementation guides, and expertise',
  '/company': 'About Guardian, leadership, security, careers, and contact',
};

const SUGGESTED_TERMS = ['HCC', 'Telemedicine', 'ADT', 'MIPS', 'Patient 360', 'API'];

export default function QuickSearchModal({ isOpen, onClose, onSelectComplete, triggerRef }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const wasOpenRef = useRef(false);

  const searchIndex = useMemo(() => {
    const pages = navigationConfig.map((item) => ({
      type: 'page',
      title: item.label,
      subtitle: PRIMARY_PAGE_SUBTITLES[item.path] || item.path,
      path: item.path,
      searchText: `${item.label} ${PRIMARY_PAGE_SUBTITLES[item.path] || ''} ${item.path}`.toLowerCase(),
    }));

    const destinations = navigationConfig.flatMap((item) =>
      (item.children || [])
        .filter((child) => child.path !== item.path)
        .map((child) => ({
          type: 'destination',
          title: child.label,
          subtitle: item.label,
          path: child.path,
          searchText: `${child.label} ${item.label}`.toLowerCase(),
        }))
    );

    const features = productFeatureCategories.flatMap((category) =>
      category.features.map((feature) => ({
        type: 'feature',
        title: feature,
        subtitle: category.name,
        path: `/platform?q=${encodeURIComponent(feature)}#platform-capabilities`,
        searchText: `${feature} ${category.name} ${category.badge}`.toLowerCase(),
      }))
    );

    return { pages, destinations, features };
  }, []);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      wasOpenRef.current = true;
      return () => clearTimeout(timer);
    }

    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, triggerRef]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        pages: searchIndex.pages,
        destinations: [],
        features: [],
      };
    }

    return {
      pages: searchIndex.pages.filter((p) => p.searchText.includes(trimmed)),
      destinations: searchIndex.destinations.filter((d) => d.searchText.includes(trimmed)),
      features: searchIndex.features.filter((f) => f.searchText.includes(trimmed)),
    };
  }, [trimmed, searchIndex]);

  const totalMatches =
    results.pages.length + results.destinations.length + results.features.length;

  const handleSelect = (path) => {
    onClose();
    if (onSelectComplete) onSelectComplete();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center p-3 sm:p-6 pt-14 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Search"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-guardian-dark/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl max-h-[82dvh] bg-white rounded-2xl border border-guardian-border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-guardian-border shrink-0">
              <Search className="w-5 h-5 text-guardian-purple shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, modules, or platform features…"
                aria-label="Search Guardian website"
                className="flex-1 min-h-11 text-sm sm:text-base text-guardian-dark placeholder:text-guardian-muted bg-transparent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search text"
                  className="min-w-11 min-h-11 flex items-center justify-center rounded-xl text-xs font-medium text-guardian-muted hover:text-guardian-dark hover:bg-guardian-bg-soft cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Search"
                className="min-w-11 min-h-11 flex items-center justify-center rounded-xl text-guardian-dark hover:text-guardian-purple hover:bg-guardian-purple-soft cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Suggested Keywords */}
            {!trimmed && (
              <div className="px-4 py-2.5 border-b border-guardian-border-soft bg-guardian-surface flex flex-wrap items-center gap-1.5 shrink-0">
                <span className="text-xs text-guardian-muted mr-1">Try:</span>
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="min-h-8 px-2.5 py-1 rounded-full bg-white border border-guardian-border text-xs font-medium text-guardian-plum hover:text-guardian-purple hover:border-guardian-purple/40 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}

            {/* Results Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 space-y-5">
              {trimmed && totalMatches === 0 && (
                <div className="py-10 text-center px-4">
                  <p className="text-sm font-semibold text-guardian-dark mb-1">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-guardian-muted mb-4">
                    Try another keyword such as HCC, Telemedicine, ADT, MIPS, or API.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="min-h-11 px-4 rounded-full bg-guardian-purple-soft text-guardian-purple text-xs font-semibold hover:bg-guardian-purple hover:text-white transition-colors cursor-pointer"
                  >
                    Reset search
                  </button>
                </div>
              )}

              {results.pages.length > 0 && (
                <div>
                  <h3 className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-guardian-muted flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-guardian-purple" />
                    <span>Primary Pages</span>
                  </h3>
                  <div className="space-y-1">
                    {results.pages.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleSelect(item.path)}
                        className="w-full min-h-12 px-3 py-2 rounded-xl text-left flex items-center justify-between gap-3 hover:bg-guardian-bg-soft transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-guardian-dark group-hover:text-guardian-purple truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-guardian-muted truncate">
                            {item.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-guardian-gray group-hover:text-guardian-purple shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.destinations.length > 0 && (
                <div>
                  <h3 className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-guardian-muted flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>Navigation Destinations ({results.destinations.length})</span>
                  </h3>
                  <div className="space-y-1">
                    {results.destinations.map((item) => (
                      <button
                        key={item.path + item.title}
                        type="button"
                        onClick={() => handleSelect(item.path)}
                        className="w-full min-h-12 px-3 py-2 rounded-xl text-left flex items-center justify-between gap-3 hover:bg-guardian-bg-soft transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-guardian-dark group-hover:text-guardian-purple truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-guardian-muted truncate">
                            {item.subtitle}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-guardian-gray group-hover:text-guardian-purple shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.features.length > 0 && (
                <div>
                  <h3 className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-guardian-muted flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-guardian-purple" />
                    <span>Platform Features ({results.features.length})</span>
                  </h3>
                  <div className="space-y-1">
                    {results.features.slice(0, 20).map((item, idx) => (
                      <button
                        key={`${item.subtitle}-${item.title}-${idx}`}
                        type="button"
                        onClick={() => handleSelect(item.path)}
                        className="w-full min-h-12 px-3 py-2 rounded-xl text-left flex items-center justify-between gap-3 hover:bg-guardian-bg-soft transition-colors cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-guardian-dark group-hover:text-guardian-purple truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-guardian-purple truncate">
                            {item.subtitle} • Filter in Feature Directory
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-guardian-gray group-hover:text-guardian-purple shrink-0" />
                      </button>
                    ))}
                    {results.features.length > 20 && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSelect(
                            `/platform?q=${encodeURIComponent(query.trim())}#platform-capabilities`
                          )
                        }
                        className="w-full min-h-11 mt-1 px-3 py-2 rounded-xl bg-guardian-purple-soft text-guardian-purple text-xs font-semibold hover:bg-guardian-purple hover:text-white transition-colors cursor-pointer"
                      >
                        View all {results.features.length} matching features in directory →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
