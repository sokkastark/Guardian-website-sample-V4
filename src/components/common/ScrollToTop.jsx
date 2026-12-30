import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { scrollToSection, scrollToTop } from '../../utils/scroll';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [showFloater, setShowFloater] = useState(false);

  // Route and section document titles
  useEffect(() => {
    const titles = {
      '/': 'Guardian Health Service | Healthcare Intelligence',
      '/platform': {
        'population-health': 'Population Health | Guardian Health Service',
        'patient-360': 'Patient 360 & PMC | Guardian Health Service',
        'risk-stratification': 'Risk Stratification | Guardian Health Service',
        'risk-adjustment': 'Risk Adjustment & MRA | Guardian Health Service',
        'quality-care-gaps': 'Quality & Care Gaps | Guardian Health Service',
        'care-management': 'Care Management | Guardian Health Service',
        'transitions-of-care': 'Transitions of Care & ADT | Guardian Health Service',
        'referral-management': 'Referral Management | Guardian Health Service',
        'patient-engagement': 'Patient Engagement | Guardian Health Service',
        'telemedicine': 'Telemedicine Platform | Guardian Health Service',
        'analytics': 'Healthcare Analytics | Guardian Health Service',
        default: 'Platform Modules | Guardian Health Service',
      },
      '/solutions': {
        'aco-vbc': 'ACO & Value-Based Care Solutions | Guardian Health Service',
        'health-plans': 'Health Plan Solutions | Guardian Health Service',
        'cin-providers': 'CIN & Provider Solutions | Guardian Health Service',
        'care-teams': 'Care Management Teams | Guardian Health Service',
        default: 'Solutions for Value-Based Care | Guardian Health Service',
      },
      '/intelligence': {
        'knowledge-graph': 'Clinical Knowledge Graph | Guardian Health Service',
        'ai-nlp': 'Healthcare AI & NLP | Guardian Health Service',
        'predictive-intelligence': 'Predictive Intelligence | Guardian Health Service',
        'intelligent-workflows': 'Intelligent Workflows | Guardian Health Service',
        'human-in-the-loop': 'Human-in-the-Loop Governance | Guardian Health Service',
        default: 'Healthcare Intelligence Engine | Guardian Health Service',
      },
      '/data-integration': {
        'clinical': 'Clinical EHR Integration | Guardian Health Service',
        'claims': 'Claims & Financial Data Integration | Guardian Health Service',
        'hie-adt': 'Real-Time HIE & ADT Streams | Guardian Health Service',
        'labs-pharmacy': 'Diagnostic Labs & Pharmacy Feeds | Guardian Health Service',
        'data-foundation': 'Data Foundation & MPI | Guardian Health Service',
        'apis-mobile': 'Developer APIs & Mobile Interoperability | Guardian Health Service',
        default: 'Healthcare Data & Integration | Guardian Health Service',
      },
      '/company': {
        'about': 'About Guardian | Guardian Health Service',
        'history': 'Our History & Milestones | Guardian Health Service',
        'leadership': 'Executive & Clinical Leadership | Guardian Health Service',
        'security': 'Security, HIPAA & Trust Safeguards | Guardian Health Service',
        'careers': 'Careers & Opportunities | Guardian Health Service',
        'contact': 'Contact Us & Request Demo | Guardian Health Service',
        default: 'Company & Leadership | Guardian Health Service',
      },
      '/resources': {
        'insights': 'Executive Perspectives & Insights | Guardian Health Service',
        'guides': 'Operational Playbooks & Guides | Guardian Health Service',
        'expertise': 'Demonstrated Platform Capabilities | Guardian Health Service',
        default: 'Knowledge & Resource Hub | Guardian Health Service',
      },
    };

    const cleanPath = pathname.replace(/\/$/, '') || '/';
    const cleanHash = hash ? hash.replace('#', '') : null;

    let targetTitle = 'Guardian Health Service | Healthcare Intelligence';
    const routeConfig = titles[cleanPath];

    if (typeof routeConfig === 'string') {
      targetTitle = routeConfig;
    } else if (routeConfig && typeof routeConfig === 'object') {
      if (cleanHash && routeConfig[cleanHash]) {
        targetTitle = routeConfig[cleanHash];
      } else {
        targetTitle = routeConfig.default || targetTitle;
      }
    }

    document.title = targetTitle;
  }, [pathname, hash]);

  // 1. Handle route and hash changes with sticky-header offset
  useEffect(() => {
    const cleanPath = pathname.replace(/\/$/, '') || '/';
    const pageHandlesHash = ['/platform', '/solutions', '/intelligence', '/data-integration', '/resources'].includes(cleanPath);

    if (hash) {
      if (pageHandlesHash) return;
      const targetId = hash.replace('#', '');
      if (!scrollToSection(targetId)) {
        const timer = setTimeout(() => scrollToSection(targetId), 100);
        return () => clearTimeout(timer);
      }
    } else {
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.scrollBehavior = 'auto';
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname, hash]);

  // 2. Track scroll position for floating back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowFloater(true);
      } else {
        setShowFloater(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {showFloater && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 right-4 sm:right-6 z-40 inline-flex items-center justify-center gap-2 min-w-11 min-h-11 sm:px-4 sm:py-2.5 rounded-full bg-guardian-purple hover:bg-[#6833ab] text-white font-semibold text-xs sm:text-sm shadow-[0_8px_25px_rgba(123,63,199,0.45)] border border-white/20 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer group"
        >
          <span className="hidden sm:inline">Back to top</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

