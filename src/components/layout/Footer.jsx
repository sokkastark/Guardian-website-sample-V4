import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { handleInPageLinkClick, scrollToSection, scrollToTop } from '../../utils/scroll';

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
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

  // LIGHT FOOTER CONCEPT (FOR HOME PAGE)
  if (isHomePage) {
    return (
      <footer className="relative bg-gradient-to-b from-white via-guardian-bg-soft to-guardian-purple-soft/50 pt-12 pb-12 border-t border-guardian-border text-guardian-body text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Brand & Location Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-10 border-b border-guardian-border/60 gap-4">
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
                <img
                  src="/logos/Logo.webp"
                  alt="Guardian Health Service"
                  className="h-8 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/logos/logo-black.webp';
                  }}
                />
              </Link>
              <p className="text-xs text-guardian-muted font-normal">
                Technology enabled, integrated care.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-guardian-muted">
              <a
                href="mailto:support@itsguardian.com"
                className="inline-flex items-center gap-1.5 hover:text-guardian-purple transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-guardian-coral" />
                <span className="font-medium text-guardian-dark">support@itsguardian.com</span>
              </a>
              <span className="text-guardian-gray">•</span>
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-guardian-purple" />
                <span>Winter Park, Florida</span>
              </div>
              <span className="text-guardian-gray">•</span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1 text-guardian-purple hover:text-guardian-purple-light transition-colors focus:outline-none font-medium cursor-pointer"
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 6 Balanced Secondary Navigation Columns */}
          <nav aria-label="Footer Secondary Navigation" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 pb-14">

            {/* 01 — PLATFORM */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">01 —</span>
                <span>PLATFORM</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/platform" onClick={(e) => handleLinkClick(e, '/platform')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Platform Overview
                  </Link>
                </li>
                <li>
                  <Link to="/platform#population-health" onClick={(e) => handleSectionClick(e, '/platform', 'population-health')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Population Health
                  </Link>
                </li>
                <li>
                  <Link to="/platform#patient-360" onClick={(e) => handleSectionClick(e, '/platform', 'patient-360')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Patient 360 / PMC
                  </Link>
                </li>
                <li>
                  <Link to="/platform#risk-adjustment" onClick={(e) => handleSectionClick(e, '/platform', 'risk-adjustment')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Risk Adjustment / MRA
                  </Link>
                </li>
                <li>
                  <Link to="/platform#analytics" onClick={(e) => handleSectionClick(e, '/platform', 'analytics')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Analytics
                  </Link>
                </li>
                <li className="pt-1">
                  <Link to="/platform" onClick={(e) => handleLinkClick(e, '/platform')} className="text-guardian-purple hover:text-guardian-purple-light transition-colors font-semibold text-xs inline-flex items-center gap-1">
                    <span>Explore all 11 modules</span>
                    <span className="text-[11px]">→</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* 02 — SOLUTIONS */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">02 —</span>
                <span>SOLUTIONS</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/solutions" onClick={(e) => handleLinkClick(e, '/solutions')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Solutions Overview
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#aco-vbc" onClick={(e) => handleSectionClick(e, '/solutions', 'aco-vbc')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    ACO &amp; Value-Based Care
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#health-plans" onClick={(e) => handleSectionClick(e, '/solutions', 'health-plans')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Health Plans &amp; Payers
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#cin-providers" onClick={(e) => handleSectionClick(e, '/solutions', 'cin-providers')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    CIN &amp; Provider Orgs
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#care-teams" onClick={(e) => handleSectionClick(e, '/solutions', 'care-teams')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Care Management Teams
                  </Link>
                </li>
              </ul>
            </div>

            {/* 03 — INTELLIGENCE */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">03 —</span>
                <span>INTELLIGENCE</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/intelligence" onClick={(e) => handleLinkClick(e, '/intelligence')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Intelligence Overview
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#knowledge-graph" onClick={(e) => handleSectionClick(e, '/intelligence', 'knowledge-graph')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Clinical Knowledge Graph
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#ai-nlp" onClick={(e) => handleSectionClick(e, '/intelligence', 'ai-nlp')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    AI &amp; NLP Engine
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#predictive-intelligence" onClick={(e) => handleSectionClick(e, '/intelligence', 'predictive-intelligence')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Predictive Intelligence
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#intelligent-workflows" onClick={(e) => handleSectionClick(e, '/intelligence', 'intelligent-workflows')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Intelligent Workflows
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#human-in-the-loop" onClick={(e) => handleSectionClick(e, '/intelligence', 'human-in-the-loop')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Human-in-the-Loop
                  </Link>
                </li>
              </ul>
            </div>

            {/* 04 — DATA & INTEGRATION */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">04 —</span>
                <span>DATA &amp; INTEGRATION</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/data-integration" onClick={(e) => handleLinkClick(e, '/data-integration')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Integration Overview
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#clinical" onClick={(e) => handleSectionClick(e, '/data-integration', 'clinical')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Clinical Integration
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#claims" onClick={(e) => handleSectionClick(e, '/data-integration', 'claims')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Claims Integration
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#hie-adt" onClick={(e) => handleSectionClick(e, '/data-integration', 'hie-adt')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    HIE &amp; ADT Feeds
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#labs-pharmacy" onClick={(e) => handleSectionClick(e, '/data-integration', 'labs-pharmacy')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Labs &amp; Pharmacy
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#data-foundation" onClick={(e) => handleSectionClick(e, '/data-integration', 'data-foundation')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Data Foundation
                  </Link>
                </li>
              </ul>
            </div>

            {/* 05 — RESOURCES */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">05 —</span>
                <span>RESOURCES</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/resources" onClick={(e) => handleLinkClick(e, '/resources')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Resources Overview
                  </Link>
                </li>
                <li>
                  <Link to="/resources#insights" onClick={(e) => handleSectionClick(e, '/resources', 'insights')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link to="/resources#guides" onClick={(e) => handleSectionClick(e, '/resources', 'guides')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Implementation Guides
                  </Link>
                </li>
                <li>
                  <Link to="/resources#expertise" onClick={(e) => handleSectionClick(e, '/resources', 'expertise')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Guardian Expertise
                  </Link>
                </li>
              </ul>
            </div>

            {/* 06 — COMPANY */}
            <div className="space-y-3.5">
              <h3 className="text-guardian-gray font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <span className="text-guardian-purple font-mono text-xs">06 —</span>
                <span>COMPANY</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                <li>
                  <Link to="/company#about" onClick={(e) => handleSectionClick(e, '/company', 'about')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    About Guardian
                  </Link>
                </li>
                <li>
                  <Link to="/company#leadership" onClick={(e) => handleSectionClick(e, '/company', 'leadership')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link to="/company#security" onClick={(e) => handleSectionClick(e, '/company', 'security')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Security &amp; Trust
                  </Link>
                </li>
                <li>
                  <Link to="/company#careers" onClick={(e) => handleSectionClick(e, '/company', 'careers')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/company#contact" onClick={(e) => handleSectionClick(e, '/company', 'contact')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

          </nav>

          {/* Bottom Legal / Footer Bar */}
          <div className="pt-8 border-t border-guardian-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-guardian-muted">
            <p className="font-normal">
              © Guardian Health Service, LLC. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <Link
                to="/company#security"
                onClick={(e) => handleSectionClick(e, '/company', 'security')}
                className="hover:text-guardian-purple transition-colors"
              >
                Security &amp; Privacy
              </Link>
              <span className="text-[#d6cde2]">|</span>
              <Link
                to="/company#careers"
                onClick={(e) => handleSectionClick(e, '/company', 'careers')}
                className="hover:text-guardian-purple transition-colors"
              >
                Careers
              </Link>
              <span className="text-[#d6cde2]">|</span>
              <a
                href="https://live.itsguardian.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-guardian-purple transition-colors inline-flex items-center gap-1"
              >
                <span>Login</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>
          </div>

        </div>
      </footer>
    );
  }

  // DARK FOOTER SETUP WITH HIGHLY VISIBLE HEALTHCARE TEAM IMAGE
  return (
    <footer className="relative bg-[#0b0819] text-white text-xs pt-16 pb-12 overflow-hidden border-t border-guardian-dark">

      {/* Right Flank Blended Healthcare Team Spotlight Image */}
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none z-0 opacity-25 hidden md:block">
        <img
          src="/images/footer-people-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-left-top filter brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0819] via-[#0b0819]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0819] via-transparent to-[#0b0819]" />
      </div>

      {/* Ambient Radial Lighting FX */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[300px] bg-guardian-purple/20 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[300px] bg-guardian-coral/15 blur-[160px] rounded-full pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">

        {/* Brand & Location Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-10 border-b border-white/10 gap-4">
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
              <img
                src="/logos/logo-white.png"
                alt="Guardian Health Service"
                className="h-8 w-auto object-contain brightness-110"
                onError={(e) => {
                  e.currentTarget.src = '/logos/Logo.webp';
                  e.currentTarget.className = 'h-8 w-auto object-contain brightness-0 invert';
                }}
              />
            </Link>
            <p className="text-xs text-purple-200/70 font-normal">
              Technology enabled, integrated care.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-purple-200/70">
            <a
              href="mailto:support@itsguardian.com"
              className="inline-flex items-center gap-1.5 hover:text-guardian-coral transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-guardian-coral" />
              <span className="font-medium text-purple-100">support@itsguardian.com</span>
            </a>
            <span className="text-purple-400/40">•</span>
            <div className="inline-flex items-center gap-1.5 text-purple-200">
              <MapPin className="w-3.5 h-3.5 text-guardian-purple" />
              <span>Winter Park, Florida</span>
            </div>
            <span className="text-purple-400/40">•</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-guardian-coral hover:text-white transition-colors focus:outline-none font-medium cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 6 Balanced Secondary Navigation Columns */}
        <nav aria-label="Footer Secondary Navigation" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 pb-14">

          {/* 01 — PLATFORM */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">01 —</span>
              <span>PLATFORM</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/platform" onClick={(e) => handleLinkClick(e, '/platform')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link to="/platform#population-health" onClick={(e) => handleSectionClick(e, '/platform', 'population-health')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Population Health
                </Link>
              </li>
              <li>
                <Link to="/platform#patient-360" onClick={(e) => handleSectionClick(e, '/platform', 'patient-360')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Patient 360 / PMC
                </Link>
              </li>
              <li>
                <Link to="/platform#risk-adjustment" onClick={(e) => handleSectionClick(e, '/platform', 'risk-adjustment')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Risk Adjustment / MRA
                </Link>
              </li>
              <li>
                <Link to="/platform#analytics" onClick={(e) => handleSectionClick(e, '/platform', 'analytics')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Analytics
                </Link>
              </li>
              <li className="pt-1">
                <Link to="/platform" onClick={(e) => handleLinkClick(e, '/platform')} className="text-guardian-coral hover:text-white transition-colors font-semibold text-xs inline-flex items-center gap-1">
                  <span>Explore all 11 modules</span>
                  <span className="text-[11px]">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* 02 — SOLUTIONS */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">02 —</span>
              <span>SOLUTIONS</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/solutions" onClick={(e) => handleLinkClick(e, '/solutions')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Solutions Overview
                </Link>
              </li>
              <li>
                <Link to="/solutions#aco-vbc" onClick={(e) => handleSectionClick(e, '/solutions', 'aco-vbc')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  ACO &amp; Value-Based Care
                </Link>
              </li>
              <li>
                <Link to="/solutions#health-plans" onClick={(e) => handleSectionClick(e, '/solutions', 'health-plans')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Health Plans &amp; Payers
                </Link>
              </li>
              <li>
                <Link to="/solutions#cin-providers" onClick={(e) => handleSectionClick(e, '/solutions', 'cin-providers')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  CIN &amp; Provider Orgs
                </Link>
              </li>
              <li>
                <Link to="/solutions#care-teams" onClick={(e) => handleSectionClick(e, '/solutions', 'care-teams')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Care Management Teams
                </Link>
              </li>
            </ul>
          </div>

          {/* 03 — INTELLIGENCE */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">03 —</span>
              <span>INTELLIGENCE</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/intelligence" onClick={(e) => handleLinkClick(e, '/intelligence')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Intelligence Overview
                </Link>
              </li>
              <li>
                <Link to="/intelligence#knowledge-graph" onClick={(e) => handleSectionClick(e, '/intelligence', 'knowledge-graph')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Clinical Knowledge Graph
                </Link>
              </li>
              <li>
                <Link to="/intelligence#ai-nlp" onClick={(e) => handleSectionClick(e, '/intelligence', 'ai-nlp')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  AI &amp; NLP Engine
                </Link>
              </li>
              <li>
                <Link to="/intelligence#predictive-intelligence" onClick={(e) => handleSectionClick(e, '/intelligence', 'predictive-intelligence')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Predictive Intelligence
                </Link>
              </li>
              <li>
                <Link to="/intelligence#intelligent-workflows" onClick={(e) => handleSectionClick(e, '/intelligence', 'intelligent-workflows')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Intelligent Workflows
                </Link>
              </li>
              <li>
                <Link to="/intelligence#human-in-the-loop" onClick={(e) => handleSectionClick(e, '/intelligence', 'human-in-the-loop')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Human-in-the-Loop
                </Link>
              </li>
            </ul>
          </div>

          {/* 04 — DATA & INTEGRATION */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">04 —</span>
              <span>DATA &amp; INTEGRATION</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/data-integration" onClick={(e) => handleLinkClick(e, '/data-integration')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Integration Overview
                </Link>
              </li>
              <li>
                <Link to="/data-integration#clinical" onClick={(e) => handleSectionClick(e, '/data-integration', 'clinical')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Clinical Integration
                </Link>
              </li>
              <li>
                <Link to="/data-integration#claims" onClick={(e) => handleSectionClick(e, '/data-integration', 'claims')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Claims Integration
                </Link>
              </li>
              <li>
                <Link to="/data-integration#hie-adt" onClick={(e) => handleSectionClick(e, '/data-integration', 'hie-adt')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  HIE &amp; ADT Feeds
                </Link>
              </li>
              <li>
                <Link to="/data-integration#labs-pharmacy" onClick={(e) => handleSectionClick(e, '/data-integration', 'labs-pharmacy')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Labs &amp; Pharmacy
                </Link>
              </li>
              <li>
                <Link to="/data-integration#data-foundation" onClick={(e) => handleSectionClick(e, '/data-integration', 'data-foundation')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Data Foundation
                </Link>
              </li>
            </ul>
          </div>

          {/* 05 — RESOURCES */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">05 —</span>
              <span>RESOURCES</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/resources" onClick={(e) => handleLinkClick(e, '/resources')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Resources Overview
                </Link>
              </li>
              <li>
                <Link to="/resources#insights" onClick={(e) => handleSectionClick(e, '/resources', 'insights')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/resources#guides" onClick={(e) => handleSectionClick(e, '/resources', 'guides')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Implementation Guides
                </Link>
              </li>
              <li>
                <Link to="/resources#expertise" onClick={(e) => handleSectionClick(e, '/resources', 'expertise')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Guardian Expertise
                </Link>
              </li>
            </ul>
          </div>

          {/* 06 — COMPANY */}
          <div className="space-y-3.5">
            <h3 className="text-purple-300 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5">
              <span className="text-guardian-coral font-mono text-xs">06 —</span>
              <span>COMPANY</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <Link to="/company#about" onClick={(e) => handleSectionClick(e, '/company', 'about')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  About Guardian
                </Link>
              </li>
              <li>
                <Link to="/company#leadership" onClick={(e) => handleSectionClick(e, '/company', 'leadership')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/company#security" onClick={(e) => handleSectionClick(e, '/company', 'security')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Security &amp; Trust
                </Link>
              </li>
              <li>
                <Link to="/company#careers" onClick={(e) => handleSectionClick(e, '/company', 'careers')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/company#contact" onClick={(e) => handleSectionClick(e, '/company', 'contact')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

        </nav>

        {/* Bottom Legal / Footer Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-200/60">
          <p className="font-normal">
            © Guardian Health Service, LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to="/company#security"
              onClick={(e) => handleSectionClick(e, '/company', 'security')}
              className="hover:text-guardian-coral transition-colors"
            >
              Security &amp; Privacy
            </Link>
            <span className="text-purple-400/40">|</span>
            <Link
              to="/company#careers"
              onClick={(e) => handleSectionClick(e, '/company', 'careers')}
              className="hover:text-guardian-coral transition-colors"
            >
              Careers
            </Link>
            <span className="text-purple-400/40">|</span>
            <a
              href="https://live.itsguardian.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-guardian-coral transition-colors inline-flex items-center gap-1"
            >
              <span>Login</span>
              <span className="text-[10px]">↗</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
