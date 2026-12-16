import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompanyClick = (e, sectionId) => {
    const isCompanyPage = location.pathname === '/company' || location.pathname === '/company/';
    if (isCompanyPage) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/company#${sectionId}`);
      }
    }
  };

  const handleResourcesClick = (e, sectionId) => {
    const isResourcesPage = location.pathname === '/resources' || location.pathname === '/resources/';
    if (isResourcesPage) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/resources#${sectionId}`);
      }
    }
  };

  const handleDataIntegrationClick = (e, sectionId) => {
    const isDataIntegrationPage = location.pathname === '/data-integration' || location.pathname === '/data-integration/';
    if (isDataIntegrationPage) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/data-integration#${sectionId}`);
      }
    }
  };

  const handleIntelligenceClick = (e, sectionId) => {
    const isIntelligencePage = location.pathname === '/intelligence' || location.pathname === '/intelligence/';
    if (isIntelligencePage) {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/intelligence#${sectionId}`);
      }
    }
  };

  const handleSolutionsClick = (e, sectionId) => {
    const isSolutionsPage = location.pathname === '/solutions' || location.pathname === '/solutions/';
    if (isSolutionsPage) {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 90;
        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/solutions#${sectionId}`);
      }
    }
  };

  const handlePlatformClick = (e, sectionId) => {
    const isPlatformPage = location.pathname === '/platform' || location.pathname === '/platform/';
    if (isPlatformPage) {
      e.preventDefault();
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 90;
        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/platform#${sectionId}`);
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
                  <Link to="/platform" className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Platform Overview
                  </Link>
                </li>
                <li>
                  <Link to="/platform#population-health" onClick={(e) => handlePlatformClick(e, 'population-health')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Population Health
                  </Link>
                </li>
                <li>
                  <Link to="/platform#patient-360" onClick={(e) => handlePlatformClick(e, 'patient-360')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Patient 360 / PMC
                  </Link>
                </li>
                <li>
                  <Link to="/platform#risk-adjustment" onClick={(e) => handlePlatformClick(e, 'risk-adjustment')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Risk Adjustment / MRA
                  </Link>
                </li>
                <li>
                  <Link to="/platform#analytics" onClick={(e) => handlePlatformClick(e, 'analytics')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Analytics
                  </Link>
                </li>
                <li className="pt-1">
                  <Link to="/platform" className="text-guardian-purple hover:text-guardian-purple-light transition-colors font-semibold text-xs inline-flex items-center gap-1">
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
                  <Link to="/solutions" className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Solutions Overview
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#aco-vbc" onClick={(e) => handleSolutionsClick(e, 'aco-vbc')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    ACO &amp; Value-Based Care
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#health-plans" onClick={(e) => handleSolutionsClick(e, 'health-plans')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Health Plans &amp; Payers
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#cin-providers" onClick={(e) => handleSolutionsClick(e, 'cin-providers')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    CIN &amp; Provider Orgs
                  </Link>
                </li>
                <li>
                  <Link to="/solutions#care-teams" onClick={(e) => handleSolutionsClick(e, 'care-teams')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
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
                  <Link to="/intelligence" className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Intelligence Overview
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#knowledge-graph" onClick={(e) => handleIntelligenceClick(e, 'knowledge-graph')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Clinical Knowledge Graph
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#ai-nlp" onClick={(e) => handleIntelligenceClick(e, 'ai-nlp')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    AI &amp; NLP Engine
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#predictive-intelligence" onClick={(e) => handleIntelligenceClick(e, 'predictive-intelligence')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Predictive Intelligence
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#intelligent-workflows" onClick={(e) => handleIntelligenceClick(e, 'intelligent-workflows')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Intelligent Workflows
                  </Link>
                </li>
                <li>
                  <Link to="/intelligence#human-in-the-loop" onClick={(e) => handleIntelligenceClick(e, 'human-in-the-loop')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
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
                  <Link to="/data-integration" className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Integration Overview
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#clinical" onClick={(e) => handleDataIntegrationClick(e, 'clinical')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Clinical Integration
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#claims" onClick={(e) => handleDataIntegrationClick(e, 'claims')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Claims Integration
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#hie-adt" onClick={(e) => handleDataIntegrationClick(e, 'hie-adt')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    HIE &amp; ADT Feeds
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#labs-pharmacy" onClick={(e) => handleDataIntegrationClick(e, 'labs-pharmacy')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Labs &amp; Pharmacy
                  </Link>
                </li>
                <li>
                  <Link to="/data-integration#data-foundation" onClick={(e) => handleDataIntegrationClick(e, 'data-foundation')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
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
                  <Link to="/resources" className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Resources Overview
                  </Link>
                </li>
                <li>
                  <Link to="/resources#insights" onClick={(e) => handleResourcesClick(e, 'insights')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Insights
                  </Link>
                </li>
                <li>
                  <Link to="/resources#guides" onClick={(e) => handleResourcesClick(e, 'guides')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Implementation Guides
                  </Link>
                </li>
                <li>
                  <Link to="/resources#expertise" onClick={(e) => handleResourcesClick(e, 'expertise')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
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
                  <Link to="/company#about" onClick={(e) => handleCompanyClick(e, 'about')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    About Guardian
                  </Link>
                </li>
                <li>
                  <Link to="/company#leadership" onClick={(e) => handleCompanyClick(e, 'leadership')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link to="/company#security" onClick={(e) => handleCompanyClick(e, 'security')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Security &amp; Trust
                  </Link>
                </li>
                <li>
                  <Link to="/company#careers" onClick={(e) => handleCompanyClick(e, 'careers')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/company#contact" onClick={(e) => handleCompanyClick(e, 'contact')} className="text-guardian-dark hover:text-guardian-purple transition-colors font-medium block py-0.5">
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
                onClick={(e) => handleCompanyClick(e, 'security')}
                className="hover:text-guardian-purple transition-colors"
              >
                Security &amp; Privacy
              </Link>
              <span className="text-[#d6cde2]">|</span>
              <Link
                to="/company#careers"
                onClick={(e) => handleCompanyClick(e, 'careers')}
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
                <Link to="/platform" className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link to="/platform#population-health" onClick={(e) => handlePlatformClick(e, 'population-health')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Population Health
                </Link>
              </li>
              <li>
                <Link to="/platform#patient-360" onClick={(e) => handlePlatformClick(e, 'patient-360')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Patient 360 / PMC
                </Link>
              </li>
              <li>
                <Link to="/platform#risk-adjustment" onClick={(e) => handlePlatformClick(e, 'risk-adjustment')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Risk Adjustment / MRA
                </Link>
              </li>
              <li>
                <Link to="/platform#analytics" onClick={(e) => handlePlatformClick(e, 'analytics')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Analytics
                </Link>
              </li>
              <li className="pt-1">
                <Link to="/platform" className="text-guardian-coral hover:text-white transition-colors font-semibold text-xs inline-flex items-center gap-1">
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
                <Link to="/solutions" className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Solutions Overview
                </Link>
              </li>
              <li>
                <Link to="/solutions#aco-vbc" onClick={(e) => handleSolutionsClick(e, 'aco-vbc')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  ACO &amp; Value-Based Care
                </Link>
              </li>
              <li>
                <Link to="/solutions#health-plans" onClick={(e) => handleSolutionsClick(e, 'health-plans')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Health Plans &amp; Payers
                </Link>
              </li>
              <li>
                <Link to="/solutions#cin-providers" onClick={(e) => handleSolutionsClick(e, 'cin-providers')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  CIN &amp; Provider Orgs
                </Link>
              </li>
              <li>
                <Link to="/solutions#care-teams" onClick={(e) => handleSolutionsClick(e, 'care-teams')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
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
                <Link to="/intelligence" className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Intelligence Overview
                </Link>
              </li>
              <li>
                <Link to="/intelligence#knowledge-graph" onClick={(e) => handleIntelligenceClick(e, 'knowledge-graph')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Clinical Knowledge Graph
                </Link>
              </li>
              <li>
                <Link to="/intelligence#ai-nlp" onClick={(e) => handleIntelligenceClick(e, 'ai-nlp')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  AI &amp; NLP Engine
                </Link>
              </li>
              <li>
                <Link to="/intelligence#predictive-intelligence" onClick={(e) => handleIntelligenceClick(e, 'predictive-intelligence')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Predictive Intelligence
                </Link>
              </li>
              <li>
                <Link to="/intelligence#intelligent-workflows" onClick={(e) => handleIntelligenceClick(e, 'intelligent-workflows')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Intelligent Workflows
                </Link>
              </li>
              <li>
                <Link to="/intelligence#human-in-the-loop" onClick={(e) => handleIntelligenceClick(e, 'human-in-the-loop')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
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
                <Link to="/data-integration" className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Integration Overview
                </Link>
              </li>
              <li>
                <Link to="/data-integration#clinical" onClick={(e) => handleDataIntegrationClick(e, 'clinical')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Clinical Integration
                </Link>
              </li>
              <li>
                <Link to="/data-integration#claims" onClick={(e) => handleDataIntegrationClick(e, 'claims')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Claims Integration
                </Link>
              </li>
              <li>
                <Link to="/data-integration#hie-adt" onClick={(e) => handleDataIntegrationClick(e, 'hie-adt')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  HIE &amp; ADT Feeds
                </Link>
              </li>
              <li>
                <Link to="/data-integration#labs-pharmacy" onClick={(e) => handleDataIntegrationClick(e, 'labs-pharmacy')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Labs &amp; Pharmacy
                </Link>
              </li>
              <li>
                <Link to="/data-integration#data-foundation" onClick={(e) => handleDataIntegrationClick(e, 'data-foundation')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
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
                <Link to="/resources" className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Resources Overview
                </Link>
              </li>
              <li>
                <Link to="/resources#insights" onClick={(e) => handleResourcesClick(e, 'insights')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/resources#guides" onClick={(e) => handleResourcesClick(e, 'guides')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Implementation Guides
                </Link>
              </li>
              <li>
                <Link to="/resources#expertise" onClick={(e) => handleResourcesClick(e, 'expertise')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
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
                <Link to="/company#about" onClick={(e) => handleCompanyClick(e, 'about')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  About Guardian
                </Link>
              </li>
              <li>
                <Link to="/company#leadership" onClick={(e) => handleCompanyClick(e, 'leadership')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/company#security" onClick={(e) => handleCompanyClick(e, 'security')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Security &amp; Trust
                </Link>
              </li>
              <li>
                <Link to="/company#careers" onClick={(e) => handleCompanyClick(e, 'careers')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/company#contact" onClick={(e) => handleCompanyClick(e, 'contact')} className="text-purple-100/90 hover:text-white transition-colors font-medium block py-0.5">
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
              onClick={(e) => handleCompanyClick(e, 'security')}
              className="hover:text-guardian-coral transition-colors"
            >
              Security &amp; Privacy
            </Link>
            <span className="text-purple-400/40">|</span>
            <Link
              to="/company#careers"
              onClick={(e) => handleCompanyClick(e, 'careers')}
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
