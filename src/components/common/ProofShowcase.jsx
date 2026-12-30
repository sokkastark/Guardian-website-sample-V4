import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Pause,
  Play,
  Maximize2,
} from 'lucide-react';
import MediaLightbox from './MediaLightbox';
import PictureImage from './PictureImage';
import SelectField from './SelectField';

export default function ProofShowcase({
  id = 'proof',
  eyebrow,
  headingPrefix,
  headingAccent,
  intro,
  items = [],
  activeIndex = 0,
  onIndexChange,
  isPaused = false,
  onPauseChange,
  timerKeyPrefix = 'proof',
  ctaLabel = 'Request interactive demonstration',
  ctaTo,
  disclaimerAlign = 'center',
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const expandBtnRef = useRef(null);
  const touchStartRef = useRef(null);

  const current = items[activeIndex] || items[0];
  if (!current) return null;

  const handlePrev = () => {
    onIndexChange((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  };

  const handleNext = () => {
    onIndexChange((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e) => {
    const t = e.touches?.[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const resolvedCtaTo = ctaTo || current.path || '/company?intent=demo#contact';

  return (
    <section
      id={id}
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      className="py-16 sm:py-24 bg-white border-b border-guardian-border-soft scroll-mt-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Carousel Controller */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-8 sm:mb-10 pb-6 border-b border-guardian-border-soft">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-purple/20 shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-guardian-coral" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-2 leading-tight">
              {headingPrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">
                {headingAccent}
              </span>
            </h2>
            <p className="text-sm text-guardian-plum leading-relaxed">{intro}</p>
          </div>

          {/* Slide Controls */}
          <div className="flex items-center justify-between sm:justify-start gap-3 flex-wrap">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-xl bg-guardian-surface border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted"
              title={isPaused ? 'Auto-play paused' : 'Auto-advancing every 15s'}
            >
              <Clock className="w-3 h-3 text-guardian-purple" />
              <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                <motion.div
                  key={`${timerKeyPrefix}-${activeIndex}-${isPaused}`}
                  initial={{ width: '0%' }}
                  animate={{ width: isPaused ? '0%' : '100%' }}
                  transition={{ duration: isPaused ? 0 : 15, ease: 'linear' }}
                  className="h-full bg-guardian-purple rounded-full"
                />
              </div>
              <span>15s</span>
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onPauseChange?.(!isPaused)}
                aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
                className="lg:hidden w-10 h-10 sm:w-8 sm:h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer"
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous interface"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1">
                {activeIndex + 1}/{items.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next interface"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Switcher (<sm): single clean line, zero clipping */}
        <div className="sm:hidden mb-6">
          <label id={`${id}-select-label`} htmlFor={`${id}-select`} className="sr-only">
            Select interface preview
          </label>
          <SelectField
            id={`${id}-select`}
            labelId={`${id}-select-label`}
            value={`0${activeIndex + 1} · ${current.title}`}
            options={items.map((item, idx) => `0${idx + 1} · ${item.title}`)}
            onChange={(selected) => {
              const nextIdx = items.findIndex(
                (item, idx) => `0${idx + 1} · ${item.title}` === selected
              );
              if (nextIdx >= 0) onIndexChange(nextIdx);
            }}
          />
        </div>

        {/* Desktop Segmented Tab Switcher Pills (sm+ unchanged) */}
        <div className="hidden sm:block mb-8 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-guardian-surface border border-guardian-border-tint gap-1.5 shadow-2xs">
            {items.map((item, idx) => (
              <button
                type="button"
                key={item.id}
                onClick={() => onIndexChange(idx)}
                aria-pressed={activeIndex === idx}
                className={`min-h-10 sm:min-h-0 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                  activeIndex === idx
                    ? 'bg-guardian-purple text-white shadow-xs'
                    : 'text-guardian-plum hover:text-guardian-dark hover:bg-white'
                }`}
              >
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    activeIndex === idx
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-guardian-plum-muted'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Carousel Slide Content */}
        <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left Narrative Detail Card */}
              <div className="lg:col-span-5">
                <div className="p-6 sm:p-8 rounded-3xl bg-guardian-surface border border-guardian-border-soft shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-guardian-purple uppercase tracking-wider px-2.5 py-1 rounded-lg bg-guardian-purple/10 border border-guardian-purple/20">
                      {current.badge}
                    </span>
                    <span className="text-[11px] font-mono text-guardian-plum-muted">
                      Interface 0{activeIndex + 1} of 0{items.length}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-2 leading-tight">
                    {current.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-guardian-purple mb-4">
                    {current.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-guardian-plum leading-relaxed mb-6 font-normal">
                    {current.desc}
                  </p>

                  <div className="pt-4 border-t border-guardian-border-soft">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-guardian-plum-muted block mb-2.5">
                      Key Functional Highlights:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {current.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-guardian-dark border border-guardian-border-tint shadow-2xs flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-guardian-coral" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-guardian-border-soft flex items-center justify-between">
                    <Link
                      to={resolvedCtaTo}
                      className="inline-flex items-center gap-2 text-xs font-bold text-guardian-purple hover:text-guardian-violet transition-colors"
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-guardian-coral" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Application Window Mockup */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl bg-guardian-dark p-3.5 border border-[#2e1065] shadow-2xl overflow-hidden">
                  {/* Application Window Top Bar */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#120b24] rounded-xl border-b border-white/10 mb-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block shrink-0" />
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block shrink-0" />
                      <span className="text-[11px] text-purple-200 font-mono ml-2 font-semibold truncate">
                        {current.subtitle}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-guardian-purple text-white font-medium shrink-0 hidden sm:inline-block">
                      Verified Application UI
                    </span>
                  </div>

                  {/* Product Interface Viewport (tap button to inspect full-screen) */}
                  <div className="relative rounded-lg overflow-hidden bg-white border border-guardian-border-soft shadow-inner group">
                    <PictureImage
                      src={current.image}
                      alt={`${current.title} Platform Interface Demonstration`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain max-h-[480px] block"
                    />
                    <button
                      ref={expandBtnRef}
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Expand ${current.title} screenshot`}
                      className="absolute bottom-2.5 right-2.5 min-h-10 sm:min-h-9 px-3 rounded-xl bg-guardian-dark/85 hover:bg-guardian-purple text-white text-xs font-semibold inline-flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-coral"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Expand</span>
                    </button>
                  </div>
                </div>

                <p
                  className={
                    disclaimerAlign === 'right'
                      ? 'text-xs text-guardian-plum-muted leading-relaxed italic text-right mt-2.5'
                      : 'text-[11px] text-guardian-plum-muted text-center mt-3 italic'
                  }
                >
                  *Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <MediaLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={current.image}
        alt={`${current.title} Platform Interface Demonstration`}
        title={current.title}
        caption="*Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only."
        triggerRef={expandBtnRef}
      />
    </section>
  );
}
