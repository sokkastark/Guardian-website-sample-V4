import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { handleInPageLinkClick, scrollToSection, scrollToTop } from '../../utils/scroll';
import PictureImage from '../common/PictureImage';

const FOOTER_COLUMNS = [
  {
    num: '01 —',
    title: 'PLATFORM',
    links: [
      { label: 'Platform Overview', to: '/platform' },
      { label: 'Population Health', to: '/platform#population-health', base: '/platform', section: 'population-health' },
      { label: 'Patient 360 / PMC', to: '/platform#patient-360', base: '/platform', section: 'patient-360' },
      { label: 'Risk Adjustment / MRA', to: '/platform#risk-adjustment', base: '/platform', section: 'risk-adjustment' },
      { label: 'Analytics', to: '/platform#analytics', base: '/platform', section: 'analytics' },
    ],
    cta: { label: 'Explore all 11 modules', to: '/platform' },
  },
  {
    num: '02 —',
    title: 'SOLUTIONS',
    links: [
      { label: 'Solutions Overview', to: '/solutions' },
      { label: 'ACO & Value-Based Care', to: '/solutions#aco-vbc', base: '/solutions', section: 'aco-vbc' },
      { label: 'Health Plans & Payers', to: '/solutions#health-plans', base: '/solutions', section: 'health-plans' },
      { label: 'CIN & Provider Orgs', to: '/solutions#cin-providers', base: '/solutions', section: 'cin-providers' },
      { label: 'Care Management Teams', to: '/solutions#care-teams', base: '/solutions', section: 'care-teams' },
    ],
  },
  {
    num: '03 —',
    title: 'INTELLIGENCE',
    links: [
      { label: 'Intelligence Overview', to: '/intelligence' },
      { label: 'Clinical Knowledge Graph', to: '/intelligence#knowledge-graph', base: '/intelligence', section: 'knowledge-graph' },
      { label: 'AI & NLP Engine', to: '/intelligence#ai-nlp', base: '/intelligence', section: 'ai-nlp' },
      { label: 'Predictive Intelligence', to: '/intelligence#predictive-intelligence', base: '/intelligence', section: 'predictive-intelligence' },
      { label: 'Intelligent Workflows', to: '/intelligence#intelligent-workflows', base: '/intelligence', section: 'intelligent-workflows' },
      { label: 'Human-in-the-Loop', to: '/intelligence#human-in-the-loop', base: '/intelligence', section: 'human-in-the-loop' },
    ],
  },
  {
    num: '04 —',
    title: 'DATA & INTEGRATION',
    links: [
      { label: 'Integration Overview', to: '/data-integration' },
      { label: 'Clinical Integration', to: '/data-integration#clinical', base: '/data-integration', section: 'clinical' },
      { label: 'Claims Integration', to: '/data-integration#claims', base: '/data-integration', section: 'claims' },
      { label: 'HIE & ADT Feeds', to: '/data-integration#hie-adt', base: '/data-integration', section: 'hie-adt' },
      { label: 'Labs & Pharmacy', to: '/data-integration#labs-pharmacy', base: '/data-integration', section: 'labs-pharmacy' },
      { label: 'Data Foundation', to: '/data-integration#data-foundation', base: '/data-integration', section: 'data-foundation' },
    ],
  },
  {
    num: '05 —',
    title: 'RESOURCES',
    links: [
      { label: 'Resources Overview', to: '/resources' },
      { label: 'Insights', to: '/resources#insights', base: '/resources', section: 'insights' },
      { label: 'Implementation Guides', to: '/resources#guides', base: '/resources', section: 'guides' },
      { label: 'Guardian Expertise', to: '/resources#expertise', base: '/resources', section: 'expertise' },
    ],
  },
  {
    num: '06 —',
    title: 'COMPANY',
    links: [
      { label: 'About Guardian', to: '/company#about', base: '/company', section: 'about' },
      { label: 'Leadership', to: '/company#leadership', base: '/company', section: 'leadership' },
      { label: 'Security & Trust', to: '/company#security', base: '/company', section: 'security' },
      { label: 'Careers', to: '/company#careers', base: '/company', section: 'careers' },
      { label: 'Contact Us', to: '/company#contact', base: '/company', section: 'contact' },
    ],
  },
];

const THEMES = {
  light: {
    footer: 'relative bg-gradient-to-b from-white via-guardian-bg-soft to-guardian-purple-soft/50 pt-10 lg:pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] lg:pb-12 border-t border-guardian-border text-guardian-body text-xs',
    container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    headerRow: 'flex flex-col sm:flex-row sm:items-center justify-between pb-6 lg:pb-8 mb-6 lg:mb-10 border-b border-guardian-border/60 gap-4',
    logoSrc: '/logos/Logo.webp',
    logoClass: 'h-8 w-auto object-contain',
    tagline: 'text-xs text-guardian-muted font-normal',
    metaRow: 'flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-xs text-guardian-muted',
    mailLink: 'inline-flex items-center gap-1.5 hover:text-guardian-purple transition-colors',
    mailText: 'font-medium text-guardian-dark',
    dot: 'text-guardian-gray',
    locWrap: 'inline-flex items-center gap-1.5',
    topBtn: 'inline-flex items-center gap-1 text-guardian-purple hover:text-guardian-purple-light transition-colors focus:outline-none font-medium cursor-pointer',
    heading: 'text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5',
    num: 'text-guardian-purple font-mono text-xs',
    link: 'text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5',
    explore: 'text-guardian-purple hover:text-guardian-purple-light transition-colors font-semibold text-xs inline-flex items-center gap-1',
    bottomBar: 'pt-6 lg:pt-8 border-t border-guardian-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-guardian-muted',
    bottomLink: 'hover:text-guardian-purple transition-colors',
    sep: 'text-[#d6cde2]',
    demoBtn: 'w-full min-h-11 flex items-center justify-center rounded-full font-semibold text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-sm transition-colors',
    aiBtn: 'min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-guardian-purple bg-purple-50 hover:bg-purple-100 border border-guardian-purple/30 transition-colors',
    loginBtn: 'min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-guardian-dark bg-white hover:bg-guardian-purple-soft border border-guardian-border transition-colors',
  },
  dark: {
    footer: 'relative bg-[#0b0819] text-white text-xs pt-10 lg:pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] lg:pb-12 overflow-hidden border-t border-guardian-dark',
    container: 'relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10',
    headerRow: 'flex flex-col sm:flex-row sm:items-center justify-between pb-6 lg:pb-8 mb-6 lg:mb-10 border-b border-white/10 gap-4',
    logoSrc: '/logos/logo-white.png',
    logoClass: 'h-8 w-auto object-contain brightness-110',
    tagline: 'text-xs text-purple-200/70 font-normal',
    metaRow: 'flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-xs text-purple-200/70',
    mailLink: 'inline-flex items-center gap-1.5 hover:text-guardian-coral transition-colors',
    mailText: 'font-medium text-purple-100',
    dot: 'text-purple-400/40',
    locWrap: 'inline-flex items-center gap-1.5 text-purple-200',
    topBtn: 'inline-flex items-center gap-1 text-guardian-coral hover:text-white transition-colors focus:outline-none font-medium cursor-pointer',
    heading: 'text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5',
    num: 'text-guardian-coral font-mono text-xs',
    link: 'text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5',
    explore: 'text-guardian-coral hover:text-white transition-colors font-semibold text-xs inline-flex items-center gap-1',
    bottomBar: 'pt-6 lg:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-200/60',
    bottomLink: 'hover:text-guardian-coral transition-colors',
    sep: 'text-purple-400/40',
    demoBtn: 'w-full min-h-11 flex items-center justify-center rounded-full font-semibold text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-md shadow-guardian-purple/25 transition-colors',
    aiBtn: 'min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-purple-100 bg-white/10 hover:bg-white/20 border border-white/20 transition-colors',
    loginBtn: 'min-h-11 px-3 flex items-center justify-center gap-1.5 rounded-full font-semibold text-xs text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors',
  },
};

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const t = isHomePage ? THEMES.light : THEMES.dark;

  const handleLinkClick = (e, targetPath) => {
    handleInPageLinkClick(e, location.pathname, location.hash, targetPath, { updateHistory: true });
  };

  const handleSectionClick = (e, basePath, sectionId) => {
    const normalized = location.pathname.replace(/\/$/, '') || '/';
    if (normalized === basePath) {
      e.preventDefault();
      if (scrollToSection(sectionId)) {
        window.history.pushState(null, '', `${basePath}#${sectionId}`);
      }
    }
  };

  return (
    <footer className={t.footer}>
      {!isHomePage && (
        <>
          {/* Right-flank desktop-only CSS background with WebP image-set (avoids downloading on <768px) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-0 right-0 w-1/2 h-full pointer-events-none z-0 opacity-25 footer-people-bg filter brightness-110 contrast-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0819] via-[#0b0819]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0819] via-transparent to-[#0b0819]" />
          </div>

          {/* Ambient Radial Lighting FX */}
          <div className="absolute top-0 right-1/3 w-[500px] h-[300px] bg-guardian-purple/20 blur-[160px] rounded-full pointer-events-none z-0" />
          <div className="absolute bottom-0 left-10 w-[400px] h-[300px] bg-guardian-coral/15 blur-[160px] rounded-full pointer-events-none z-0" />
        </>
      )}

      <div className={t.container}>
        {/* Brand & Contact Header Bar */}
        <div className={t.headerRow}>
          <div className="space-y-1.5">
            <Link
              to="/"
              onClick={() => {
                if (window.location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="inline-block"
              aria-label="Guardian Health Service Home"
            >
              <PictureImage
                src={t.logoSrc}
                alt="Guardian Health Service"
                width={712}
                height={192}
                loading="lazy"
                decoding="async"
                className={t.logoClass}
                onError={(e) => {
                  if (isHomePage) {
                    e.currentTarget.src = '/logos/logo-black.webp';
                  } else {
                    e.currentTarget.src = '/logos/Logo.webp';
                    e.currentTarget.className = 'h-8 w-auto object-contain brightness-0 invert';
                  }
                }}
              />
            </Link>
            <p className={t.tagline}>Technology enabled, integrated care.</p>
          </div>

          <div className={t.metaRow}>
            <a href="mailto:support@itsguardian.com" className={t.mailLink}>
              <Mail className="w-3.5 h-3.5 text-guardian-coral shrink-0" />
              <span className={t.mailText}>support@itsguardian.com</span>
            </a>
            <span className={`hidden sm:inline ${t.dot}`}>•</span>
            <div className={t.locWrap}>
              <MapPin className="w-3.5 h-3.5 text-guardian-purple shrink-0" />
              <span>Winter Park, Florida</span>
            </div>
            <span className={`hidden lg:inline ${t.dot}`}>•</span>
            <button
              type="button"
              onClick={scrollToTop}
              className={`hidden lg:inline-flex ${t.topBtn}`}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Compact Mobile Footer CTAs (<1024px) — avoids repeating full desktop nav */}
        <div className="lg:hidden pb-7 flex flex-col gap-2.5 max-w-md">
          <Link
            to="/company?intent=demo#contact"
            onClick={(e) => handleSectionClick(e, '/company', 'contact')}
            className={t.demoBtn}
          >
            Request a Demo
          </Link>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="https://www.itsguardian.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className={t.aiBtn}
            >
              <Sparkles className="w-3.5 h-3.5 text-guardian-coral shrink-0" />
              <span className="truncate">Guardian AI</span>
            </a>
            <a
              href="https://live.itsguardian.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={t.loginBtn}
            >
              <span>Login</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" />
            </a>
          </div>
        </div>

        {/* Desktop 6-Column Secondary Navigation (1024px+ unchanged) */}
        <nav
          aria-label="Footer Secondary Navigation"
          className="hidden lg:grid lg:grid-cols-6 gap-8 pb-14"
        >
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3.5">
              <h3 className={t.heading}>
                <span className={t.num}>{col.num}</span>
                <span>{col.title}</span>
              </h3>
              <ul className="space-y-2 text-[13px]">
                {col.links.map((item) => (
                  <li key={item.to + item.label}>
                    <Link
                      to={item.to}
                      onClick={(e) =>
                        item.section
                          ? handleSectionClick(e, item.base, item.section)
                          : handleLinkClick(e, item.to)
                      }
                      className={t.link}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {col.cta && (
                  <li className="pt-1">
                    <Link
                      to={col.cta.to}
                      onClick={(e) => handleLinkClick(e, col.cta.to)}
                      className={t.explore}
                    >
                      <span>{col.cta.label}</span>
                      <span className="text-[11px]">→</span>
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Legal / Utility Bar */}
        <div className={t.bottomBar}>
          <p className="font-normal">© Guardian Health Service, LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/company#security"
              onClick={(e) => handleSectionClick(e, '/company', 'security')}
              className={t.bottomLink}
            >
              Security &amp; Privacy
            </Link>
            <span className={t.sep}>|</span>
            <Link
              to="/company#careers"
              onClick={(e) => handleSectionClick(e, '/company', 'careers')}
              className={t.bottomLink}
            >
              Careers
            </Link>
            <span className={`hidden lg:inline ${t.sep}`}>|</span>
            <a
              href="https://live.itsguardian.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden lg:inline-flex items-center gap-1 ${t.bottomLink}`}
            >
              <span>Login</span>
              <span className="text-[10px]">↗</span>
            </a>
            <span className={`lg:hidden ${t.sep}`}>|</span>
            <button
              type="button"
              onClick={scrollToTop}
              className={`lg:hidden min-h-8 inline-flex items-center gap-1 font-medium cursor-pointer ${t.topBtn}`}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
