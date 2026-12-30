import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import PictureImage from './PictureImage';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export default function MediaLightbox({
  isOpen,
  onClose,
  src,
  alt,
  title,
  caption,
  triggerRef,
}) {
  const [isZoomed, setIsZoomed] = React.useState(false);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setIsZoomed(false);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => closeBtnRef.current?.focus(), 30);
      wasOpenRef.current = true;
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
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
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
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
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          role="dialog"
          aria-modal="true"
          aria-label={title || alt || 'Expanded interface preview'}
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-guardian-navy/90 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-6xl max-h-[92dvh] bg-guardian-dark rounded-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Toolbar */}
            <div className="flex items-center justify-between gap-3 px-3.5 sm:px-5 py-2.5 bg-[#120b24] border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-bold text-white truncate">
                  {title || 'Interface Preview'}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  aria-label={isZoomed ? 'Fit image to screen' : 'Zoom in image'}
                  className="min-w-11 min-h-11 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-coral"
                >
                  {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  <span className="hidden sm:inline">{isZoomed ? 'Fit' : 'Zoom'}</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close expanded preview"
                  className="min-w-11 min-h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-coral"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Image Viewport */}
            <div className="flex-1 overflow-auto overscroll-contain bg-white/5 p-2 sm:p-4 flex items-start justify-center">
              <PictureImage
                src={src}
                alt={alt}
                onClick={() => setIsZoomed((prev) => !prev)}
                className={`rounded-lg bg-white shadow-lg transition-all duration-200 cursor-zoom-in ${
                  isZoomed
                    ? 'w-[180%] sm:w-[150%] max-w-none h-auto cursor-zoom-out'
                    : 'max-w-full max-h-[72dvh] w-auto h-auto object-contain my-auto'
                }`}
              />
            </div>

            {/* Optional Caption */}
            {caption && (
              <div className="px-4 py-2.5 bg-[#120b24] border-t border-white/10 shrink-0">
                <p className="text-xs text-purple-200/80 text-center leading-relaxed italic">
                  {caption}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
