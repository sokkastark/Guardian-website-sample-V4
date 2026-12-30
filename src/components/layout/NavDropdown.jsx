import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { isParentActive, isChildActive } from '../../config/navigation';
import { handleInPageLinkClick } from '../../utils/scroll';

export default function NavDropdown({ item, isScrolled, currentPath }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);
  const dropdownRef = useRef(null);
  const lastPointerTypeRef = useRef('mouse');

  const parentActive = isParentActive(currentPath, item);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  const handleFocus = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleBlur = (e) => {
    if (!dropdownRef.current?.contains(e.relatedTarget)) {
      setIsOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsidePointer = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => document.removeEventListener('pointerdown', handleOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {/* Top-Level Link */}
      <Link
        to={item.path}
        onPointerDown={(e) => {
          lastPointerTypeRef.current = e.pointerType || 'mouse';
        }}
        onClick={(e) => {
          // On touch-capable laptops, first tap opens the dropdown instead of navigating away
          if (item.children && lastPointerTypeRef.current === 'touch' && !isOpen) {
            e.preventDefault();
            setIsOpen(true);
            return;
          }
          setIsOpen(false);
          handleInPageLinkClick(e, window.location.pathname, window.location.hash, item.path, { delay: 50 });
        }}
        aria-haspopup={item.children ? 'true' : 'false'}
        aria-expanded={item.children ? isOpen : undefined}
        className={`group inline-flex items-center gap-1 px-3 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple ${
          parentActive
            ? isScrolled
              ? 'bg-white text-guardian-purple shadow-xs font-semibold'
              : 'bg-white/25 text-white shadow-xs font-semibold'
            : isScrolled
            ? 'text-guardian-body hover:text-guardian-purple hover:bg-white'
            : 'text-white/90 hover:text-white hover:bg-white/15'
        }`}
      >
        <span>{item.label}</span>
        {item.children && (
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            } ${
              parentActive
                ? isScrolled ? 'text-guardian-purple' : 'text-white'
                : isScrolled ? 'text-guardian-gray group-hover:text-guardian-purple' : 'text-white/60 group-hover:text-white'
            }`}
          />
        )}
      </Link>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && item.children && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute top-full left-0 mt-2 w-72 max-h-[80vh] overflow-y-auto scrollbar-thin rounded-2xl bg-white/95 backdrop-blur-xl border border-guardian-border shadow-xl shadow-guardian-dark/10 p-2 z-50"
          >
            <div className="flex flex-col gap-0.5">
              {item.children.map((child) => {
                const childActive = isChildActive(currentPath, child.path);
                const isOverview = child.path === item.path;

                return (
                  <Link
                    key={child.path + child.label}
                    to={child.path}
                    onClick={(e) => {
                      setIsOpen(false);
                      handleInPageLinkClick(e, window.location.pathname, window.location.hash, child.path, { delay: 50 });
                    }}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium transition-all ${
                      childActive
                        ? 'bg-guardian-purple-soft text-guardian-purple font-semibold'
                        : isOverview
                        ? 'text-guardian-dark hover:bg-guardian-bg-soft hover:text-guardian-purple font-medium border-b border-guardian-border/60 mb-1 pb-2'
                        : 'text-guardian-body hover:bg-guardian-bg-soft hover:text-guardian-purple'
                    }`}
                  >
                    <span>{child.label}</span>
                    {isOverview && (
                      <span className="text-[10px] uppercase font-mono tracking-wider text-guardian-gray bg-white px-1.5 py-0.5 rounded border border-guardian-border">
                        Landing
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
}
