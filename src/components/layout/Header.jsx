import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, Sparkles } from 'lucide-react';
import { navigationConfig, isParentActive } from '../../config/navigation';
import NavDropdown from './NavDropdown';
import MobileNavDrawer from './MobileNavDrawer';
import QuickSearchModal from './QuickSearchModal';
import PictureImage from '../common/PictureImage';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const searchButtonRef = useRef(null);
  const searchTriggerRef = useRef(null);
  const location = useLocation();
  const activeNavItem = navigationConfig.find((item) =>
    isParentActive(location.pathname + location.hash, item)
  );
  const mobilePageLabel =
    isScrolled && activeNavItem && activeNavItem.path !== '/'
      ? activeNavItem.label
      : null;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Coordinate body scroll lock across mobile drawer & quick search modal
  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen, searchOpen]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const openSearchFromHeader = useCallback(() => {
    searchTriggerRef.current = searchButtonRef.current;
    setSearchOpen(true);
  }, []);

  const openSearchFromDrawer = useCallback((sourceEl) => {
    searchTriggerRef.current = sourceEl || null;
    setSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-white/95 backdrop-blur-md border-b border-guardian-border shadow-sm shadow-guardian-dark/5'
            : 'py-4 sm:py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Official Guardian Brand Logo -> Links to / */}
            <Link
              to="/"
              onClick={() => {
                closeMobileMenu();
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple rounded-lg p-1 shrink-0"
              aria-label="Guardian Health Service Homepage"
            >
              <div className="relative h-9 sm:h-10 w-auto flex items-center shrink-0">
                <PictureImage
                  src={isScrolled ? '/logos/Logo.webp' : '/logos/logo-white.png'}
                  alt="Guardian Health Service"
                  width={712}
                  height={192}
                  className="h-8 sm:h-9 w-auto object-contain transition-all duration-300 group-hover:scale-105 shrink-0"
                  onError={(e) => {
                    e.currentTarget.src = '/logos/Logo.webp';
                  }}
                />
              </div>
            </Link>

            {/* Desktop Navigation with Dropdowns (1024px+ unchanged) */}
            <nav
              className={`hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 shrink-0 ${
                isScrolled
                  ? 'bg-guardian-purple-soft/80 border border-guardian-border backdrop-blur-md'
                  : 'bg-white/15 border border-white/25 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
              }`}
              aria-label="Main Desktop Navigation"
            >
              {navigationConfig.map((item) => (
                <NavDropdown
                  key={item.label}
                  item={item}
                  isScrolled={isScrolled}
                  currentPath={location.pathname + location.hash}
                />
              ))}
            </nav>

            {/* Desktop Action CTAs (1024px+ unchanged; moved into drawer below 1024px) */}
            <div className="hidden lg:flex items-center gap-2 lg:gap-2.5 shrink-0">
              <a
                href="https://www.itsguardian.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all duration-300 active:scale-95 whitespace-nowrap ${
                  isScrolled
                    ? 'text-guardian-purple bg-purple-50 hover:bg-purple-100 border border-guardian-purple/30 shadow-2xs'
                    : 'text-white bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-md shadow-2xs'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-guardian-coral" />
                <span>Guardian AI Solutions</span>
                <span className="text-xs font-light">↗</span>
              </a>

              <a
                href="https://live.itsguardian.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 lg:px-5 py-2 rounded-full text-xs lg:text-sm font-medium text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-[0_4px_14px_rgba(123,63,199,0.3)] hover:shadow-[0_6px_20px_rgba(123,63,199,0.4)] transition-all duration-300 active:scale-95 whitespace-nowrap"
              >
                <span>Login</span>
                <span className="text-xs font-light">↗</span>
              </a>
            </div>

            {/* Mobile & Tablet Minimal Controls (<1024px): Scrolled Page Chip + Search + Menu */}
            <div className="lg:hidden flex items-center gap-1 min-w-0">
              {mobilePageLabel && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-guardian-purple-soft/90 border border-guardian-purple/15 text-xs font-semibold text-guardian-purple truncate max-w-[136px] sm:max-w-[200px] mr-0.5">
                  {mobilePageLabel}
                </span>
              )}
              <button
                ref={searchButtonRef}
                type="button"
                onClick={openSearchFromHeader}
                className={`min-w-11 min-h-11 flex items-center justify-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple transition-colors cursor-pointer ${
                  isScrolled
                    ? 'text-guardian-dark hover:text-guardian-purple hover:bg-guardian-purple-soft'
                    : 'text-white hover:text-purple-200 hover:bg-white/10'
                }`}
                aria-label="Open Quick Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label="Open Navigation Menu"
                className={`min-w-11 min-h-11 flex items-center justify-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-guardian-purple transition-colors cursor-pointer ${
                  isScrolled
                    ? 'text-guardian-dark hover:text-guardian-purple hover:bg-guardian-purple-soft'
                    : 'text-white hover:text-purple-200 hover:bg-white/10'
                }`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        isSearchOpen={searchOpen}
        onClose={closeMobileMenu}
        onOpenSearch={openSearchFromDrawer}
        triggerRef={menuButtonRef}
        pathname={location.pathname}
        hash={location.hash}
      />

      <QuickSearchModal
        isOpen={searchOpen}
        onClose={closeSearch}
        onSelectComplete={closeMobileMenu}
        triggerRef={searchTriggerRef}
      />
    </>
  );
}
