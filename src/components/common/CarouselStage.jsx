import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const ACCENT_STYLES = {
  purple: {
    eyebrow: 'bg-guardian-purple/10 text-guardian-purple',
    icon: 'text-guardian-purple',
    bar: 'bg-guardian-purple',
    activeTab: 'bg-guardian-purple text-white shadow-xs',
    hoverChevron: 'hover:border-guardian-purple hover:text-guardian-purple',
  },
  violet: {
    eyebrow: 'bg-guardian-violet/10 text-guardian-violet',
    icon: 'text-guardian-violet',
    bar: 'bg-guardian-violet',
    activeTab: 'bg-guardian-violet text-white shadow-xs',
    hoverChevron: 'hover:border-guardian-violet hover:text-guardian-violet',
  },
  amber: {
    eyebrow: 'bg-guardian-coral/10 text-guardian-amber',
    icon: 'text-guardian-coral',
    clockIcon: 'text-guardian-amber',
    bar: 'bg-guardian-amber',
    activeTab: 'bg-guardian-amber text-white shadow-xs',
    hoverChevron: 'hover:border-guardian-amber hover:text-guardian-amber',
  },
  indigo: {
    eyebrow: 'bg-guardian-indigo/10 text-guardian-indigo',
    icon: 'text-guardian-indigo',
    bar: 'bg-guardian-indigo',
    activeTab: 'bg-guardian-indigo text-white shadow-xs',
    hoverChevron: 'hover:border-guardian-indigo hover:text-guardian-indigo',
  },
};

export default function CarouselStage({
  id,
  anchors = [],
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  tabs = [],
  activeTab = 0,
  onTabChange,
  isPaused = false,
  onPauseChange,
  accent = 'purple',
  surface = 'white',
  spacingClass = 'py-16 sm:py-24',
  timerKeyPrefix = 'stage',
  prevLabel = 'Previous capability',
  nextLabel = 'Next capability',
  children,
}) {
  const styles = ACCENT_STYLES[accent] || ACCENT_STYLES.purple;
  const isSoftSurface = surface === 'soft';
  const controlBg = isSoftSurface ? 'bg-white' : 'bg-guardian-surface';
  const inactiveTabHover = isSoftSurface
    ? 'hover:text-guardian-dark hover:bg-guardian-surface'
    : 'hover:text-guardian-dark hover:bg-white';
  const touchStartRef = useRef(null);

  const handlePrev = () => {
    onTabChange((prev) => (prev > 0 ? prev - 1 : tabs.length - 1));
  };

  const handleNext = () => {
    onTabChange((prev) => (prev < tabs.length - 1 ? prev + 1 : 0));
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

  const activeItem = tabs[activeTab] || tabs[0];

  return (
    <section
      id={id}
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      className={`${spacingClass} ${
        isSoftSurface ? 'bg-guardian-surface' : 'bg-white'
      } border-b border-guardian-border-soft scroll-mt-24 relative`}
    >
      {/* Invisible anchor target points for header dropdown links */}
      {anchors.map((anchorId) => (
        <div
          key={anchorId}
          id={anchorId}
          className="absolute top-0 left-0 pointer-events-none"
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Carousel Stage Header & Controller */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 sm:gap-5 mb-8 sm:mb-10 pb-6 border-b border-guardian-border-soft">
          <div>
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${styles.eyebrow} font-mono text-xs font-bold uppercase tracking-wider mb-2`}
            >
              {EyebrowIcon && <EyebrowIcon className={`w-3.5 h-3.5 ${styles.icon}`} />}
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-guardian-dark">
              {activeItem?.title}
            </h2>
          </div>

          {/* Stage Controls: tabs scroll cleanly while chevrons stay pinned on mobile */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 xl:shrink-0 max-w-full">
            {/* Tabs Row: symmetric full-width pills on mobile (zero clipping); single-line strip on sm+ */}
            <div className="max-w-full sm:overflow-x-auto sm:scrollbar-none sm:-mx-1 sm:px-1 py-0.5 sm:order-2">
              <div
                className={`grid grid-cols-2 sm:inline-flex sm:items-center p-1 sm:p-1.5 rounded-2xl ${controlBg} border border-guardian-border-tint gap-1.5 sm:gap-1 shadow-2xs w-full sm:w-auto sm:shrink-0 sm:whitespace-nowrap`}
              >
                {tabs.map((tab, idx) => {
                  const spanFullOnMobile = tabs.length === 3 && idx === 2;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => onTabChange(idx)}
                      aria-pressed={activeTab === idx}
                      className={`min-h-11 sm:min-h-0 px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-xl text-xs font-bold leading-tight text-center transition-all duration-200 cursor-pointer flex items-center justify-center sm:shrink-0 sm:whitespace-nowrap ${
                        spanFullOnMobile ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        activeTab === idx
                          ? styles.activeTab
                          : `text-guardian-plum ${inactiveTabHover}`
                      }`}
                    >
                      {tab.badge}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timer + Play/Pause + Prev/Next Controls (always visible on mobile) */}
            <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3 shrink-0 sm:contents">
              {/* 15-second Auto-Change Visual Indicator */}
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl ${controlBg} border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted shrink-0 whitespace-nowrap sm:order-1`}
                title={isPaused ? 'Auto-play paused' : 'Auto-advancing every 15s'}
              >
                <Clock className={`w-3.5 h-3.5 ${styles.clockIcon || styles.icon}`} />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`${timerKeyPrefix}-${activeTab}-${isPaused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: isPaused ? '0%' : '100%' }}
                    transition={{ duration: isPaused ? 0 : 15, ease: 'linear' }}
                    className={`h-full ${styles.bar} rounded-full`}
                  />
                </div>
                <span>15s</span>
              </div>

              {/* Prev / Play-Pause / Next Controls */}
              <div className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap sm:order-3">
                <button
                  type="button"
                  onClick={() => onPauseChange?.(!isPaused)}
                  aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
                  className={`xl:hidden w-10 h-10 sm:w-8 sm:h-8 rounded-xl ${controlBg} border border-guardian-border-tint ${styles.hoverChevron} text-guardian-plum flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0`}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={prevLabel}
                  className={`w-10 h-10 sm:w-8 sm:h-8 rounded-xl ${controlBg} border border-guardian-border-tint ${styles.hoverChevron} text-guardian-plum flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1 shrink-0">
                  {activeTab + 1}/{tabs.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={nextLabel}
                  className={`w-10 h-10 sm:w-8 sm:h-8 rounded-xl ${controlBg} border border-guardian-border-tint ${styles.hoverChevron} text-guardian-plum flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Slide Content (touch swipe enabled on mobile) */}
        <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <AnimatePresence mode="wait">{children}</AnimatePresence>
        </div>
      </div>
    </section>
  );
}
