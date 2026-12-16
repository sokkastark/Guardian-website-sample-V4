import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAutoRotate } from '../hooks/useAutoRotate';
import { useHashScroll } from '../hooks/useHashNavigation';
import { 
  Database, 
  Network, 
  FileText, 
  ShieldCheck, 
  ArrowRight, 
  ChevronLeft,
  ChevronRight,
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  Server, 
  Activity, 
  Layers, 
  Zap, 
  Radio, 
  FileCode, 
  Smartphone, 
  Globe,
  Search,
  Workflow,
  Share2,
  KeyRound,
  FileCheck2,
  LineChart,
  Stethoscope,
  Pill,
  Clock,
  Calendar
} from 'lucide-react';
import { RibbonStepGrid } from '../components/common/RibbonStepCard';

const DATA_ALIAS_MAP = {
  'clinical-integration': 'clinical',
  'claims-integration': 'claims',
  'labs-pharmacy-other': 'labs-pharmacy'
};

export default function DataIntegrationOverviewPage() {
  const [dataStage1Tab, setDataStage1Tab] = useState(0);
  const [dataStage1Paused, setDataStage1Paused] = useState(false);
  const [dataStage2Tab, setDataStage2Tab] = useState(0);
  const [dataStage2Paused, setDataStage2Paused] = useState(false);
  const [activeProofIdx, setActiveProofIdx] = useState(0);
  const [proofPaused, setProofPaused] = useState(false);

  useAutoRotate(dataStage1Paused, 3, setDataStage1Tab, 15000, dataStage1Tab);
  useAutoRotate(dataStage2Paused, 3, setDataStage2Tab, 15000, dataStage2Tab);
  useAutoRotate(proofPaused, 4, setActiveProofIdx, 15000, activeProofIdx);

  const hash = useHashScroll({ aliasMap: DATA_ALIAS_MAP, delay: 80 });
  const [prevHash, setPrevHash] = useState('');
  if (hash !== prevHash) {
    setPrevHash(hash);
    if (hash) {
      const rawHash = hash.slice(1);
      const targetId = DATA_ALIAS_MAP[rawHash] || rawHash;
      if (targetId === 'clinical') setDataStage1Tab(0);
      else if (targetId === 'claims') setDataStage1Tab(1);
      else if (targetId === 'hie-adt') setDataStage1Tab(2);
      else if (targetId === 'labs-pharmacy') setDataStage2Tab(0);
      else if (targetId === 'data-foundation') setDataStage2Tab(1);
      else if (targetId === 'apis-mobile') setDataStage2Tab(2);
    }
  }

  // 5-STAGE INTEROPERABILITY PIPELINE (BRAND PALETTE)
  const pipelineSteps = [
    {
      num: '01',
      label: 'INGEST',
      title: 'Multi-Source Feed Ingestion',
      desc: 'Connect ambulatory EHRs, 837/835 EDI claims, regional HIE feeds, ADT event streams, diagnostic labs, and CMS CCLF/BCDA files.',
      ribbonBg: 'bg-guardian-purple',
      foldColor: '#582799',
      numberColor: 'text-[#582799]'
    },
    {
      num: '02',
      label: 'PARSE & MAP',
      title: 'Format Parsing & MPI Matching',
      desc: 'Parse FHIR R4, HL7 v2, and C-CDA payloads with deterministic and probabilistic Master Patient Index (MPI) identity resolution.',
      ribbonBg: 'bg-guardian-indigo',
      foldColor: '#3730a3',
      numberColor: 'text-[#3730a3]'
    },
    {
      num: '03',
      label: 'NORMALIZE',
      title: 'Semantic Code Standardization',
      desc: 'Standardize disparate vendor codes into canonical ICD-10, CPT, LOINC, and RxNorm clinical terminologies.',
      ribbonBg: 'bg-guardian-violet',
      foldColor: '#6b21a8',
      numberColor: 'text-[#6b21a8]'
    },
    {
      num: '04',
      label: 'ENRICH',
      title: 'Longitudinal Record Synthesis',
      desc: 'Synthesize data into unified Patient Master Charts (PMC), risk stratification models, and quality care gap engines.',
      ribbonBg: 'bg-guardian-amber',
      foldColor: '#9a3412',
      numberColor: 'text-[#9a3412]'
    },
    {
      num: '05',
      label: 'DELIVER',
      title: 'Workflow & API Delivery',
      desc: 'Expose real-time data to care manager workspaces, point-of-care alerts, and developer REST/FHIR APIs.',
      ribbonBg: 'bg-guardian-coral',
      foldColor: '#c2410c',
      numberColor: 'text-[#c2410c]'
    }
  ];

  // UI PROOF APPLICATION SHOWCASE (GENUINE APPLICATION VIEWS)
  const uiShowcase = [
    {
      id: 'clinical-integration',
      title: 'Real-Time ADT Alert Ingestion',
      subtitle: 'Acute Event & Regional HIE Ingestion',
      badge: 'Real-Time ADT Alerts',
      path: '/platform/transitions-of-care-adt',
      desc: 'Live streaming of emergency department visits and hospital discharge alerts across regional HIEs, routing event payloads directly into frontline clinical care queues.',
      image: '/images/appliction images/ui-adt-notifications.png',
      highlights: ['Real-Time ADT Streaming', 'Regional HIE Ingestion', 'Discharge Alerting']
    },
    {
      id: 'claims-integration',
      title: 'Patient 360 & Claims Aggregation',
      subtitle: 'Longitudinal EHR & Claims Synthesis',
      badge: 'Unified Patient Master Chart',
      path: '/platform/patient-intelligence/patient-360',
      desc: 'Synthesized longitudinal chart connecting clinical EHR records with payer 837/835 claims lines, pharmacy encounters, and Master Patient Indexing.',
      image: '/images/appliction images/ui-patient-360.png',
      highlights: ['Claims & Clinical Mesh', 'MPI Matching', 'Cost Trajectory']
    },
    {
      id: 'hie-adt',
      title: 'Population Data Ingestion Engine',
      subtitle: 'Multi-Source Feeds & Cohort Builder',
      badge: 'Population Data Pipeline',
      path: '/platform/population-health',
      desc: 'Multi-source ingestion pipeline aggregating CCLF, BCDA, and ambulatory EHR feeds into cohort analytics and population health registries.',
      image: '/images/appliction images/ui-pop-health-analytics.png',
      highlights: ['Multi-Source Ingestion', 'Terminology Normalization', 'Cohort Builder']
    },
    {
      id: 'apis-mobile',
      title: 'Referral & Network Integration',
      subtitle: 'Provider Geo-Mapping & Closed-Loop APIs',
      badge: 'Interoperable Network Routing',
      path: '/platform/referral-management',
      desc: 'Specialist referral routing and prior authorization tracking integrated via secure REST and FHIR APIs with automated status reconciliation.',
      image: '/images/appliction images/ui-referral-manager.png',
      highlights: ['RESTful & FHIR APIs', 'In-Network Routing', 'Webhooks Engine']
    }
  ];

  // Stage 1 Tab metadata (Clinical, Claims, HIE & ADT)
  const dataStage1Tabs = [
    { id: 'clinical', badge: '01 / Clinical Integration', title: 'Multi-EHR Clinical Connectivity & Data Ingestion' },
    { id: 'claims', badge: '02 / Claims Integration', title: '837 / 835 Claims, Remittances & Enrollment Feeds' },
    { id: 'hie-adt', badge: '03 / HIE & ADT Alerts', title: 'Regional HIE Networks & Real-Time Event Monitoring' },
  ];

  // Stage 2 Tab metadata (Labs & Pharmacy, Data Foundation, APIs & Mobile)
  const dataStage2Tabs = [
    { id: 'labs-pharmacy', badge: '04 / Labs & Pharmacy', title: 'Diagnostic Labs, Pharmacy PBM & Supplemental Data' },
    { id: 'data-foundation', badge: '05 / Data Foundation', title: 'Enterprise Data Foundation & Longitudinal Record Mesh' },
    { id: 'apis-mobile', badge: '06 / APIs & Mobile', title: 'Secure REST/FHIR APIs & Mobile Application Connectors' },
  ];

  return (
    <div className="bg-white text-guardian-body min-h-screen">
      
      {/* SECTION 1: HERO (PANORAMIC CORPORATE HERO BANNER) */}
      <section className="relative w-full pt-32 sm:pt-40 pb-20 sm:pb-28 bg-guardian-navy text-white overflow-hidden border-b border-guardian-dark">
        
        {/* Full-Bleed Background Overlay */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img 
            src="/images/platform-hero-banner.jpg" 
            alt="Guardian Data & Integration Ingestion Infrastructure" 
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-guardian-navy/95 via-guardian-navy/80 to-guardian-navy/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-guardian-navy/80 via-transparent to-guardian-navy" />
          
          {/* Ambient Lighting Accents */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[450px] bg-guardian-purple/30 blur-[140px] rounded-full" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[350px] bg-guardian-coral/20 blur-[120px] rounded-full" />
          <div className="absolute inset-0 ambient-grid opacity-25" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Narrative */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-purple-200 text-xs font-semibold tracking-wider uppercase mb-6 shadow-xs">
                <Database className="w-3.5 h-3.5 text-guardian-coral" />
                <span>GUARDIAN DATA &amp; INTEGRATION SUITE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
                Connecting the healthcare ecosystem across <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">EHRs, claims, HIEs, and APIs.</span>
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed max-w-2xl mb-8 font-normal">
                Guardian brings disparate healthcare data streams together—normalizing clinical records, claims feeds, HL7/FHIR feeds, and lab results into a single, real-time operational foundation for value-based care.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0 group"
                >
                  <span>Request an Integration Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-guardian-coral" />
                </Link>

                <a
                  href="#pipeline"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300 whitespace-nowrap shrink-0"
                >
                  <span>Explore Ingestion Pipeline</span>
                </a>
              </div>
            </motion.div>

            {/* Right Compact Floating Live Dashboard Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-5 hidden lg:block transform lg:scale-108 transition-transform duration-300"
            >
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-guardian-purple/40 to-guardian-coral/30 rounded-3xl blur-2xl opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative rounded-2xl bg-[#1a1233]/95 border border-white/30 backdrop-blur-xl p-3 shadow-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-1.5 bg-[#120b24] rounded-lg border-b border-white/15 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-guardian-coral/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-guardian-purple/80 inline-block" />
                      <span className="text-[10px] text-purple-200 font-mono ml-2">data.itsguardian.com</span>
                    </div>
                    <span className="text-[9px] font-mono px-2.5 py-0.5 rounded bg-guardian-purple text-white font-bold">
                      Integration Pipeline
                    </span>
                  </div>

                  <div className="relative rounded-md overflow-hidden bg-white border border-guardian-border-soft shadow-md">
                    <img 
                      src="/images/appliction images/ui-adt-notifications.png" 
                      alt="Guardian Real-Time ADT & Data Integration Suite" 
                      className="w-full h-auto object-contain filter brightness-[1.06] contrast-[1.03]"
                    />
                  </div>

                  <p className="text-xs text-purple-200/70 text-center mt-2 leading-relaxed italic">
                    *Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only.
                  </p>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-purple-200 font-mono px-1 font-medium">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-guardian-coral" /> Standardized Exchange Protocols
                    </span>
                    <span className="text-purple-300 font-bold">Multi-Source Ingestion</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE INTEROPERABILITY PIPELINE (INFOGRAPHIC PATHWAY) */}
      <section id="pipeline" className="py-20 sm:py-28 bg-guardian-surface border-b border-guardian-border-soft relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-purple/20 shadow-2xs">
              <Cpu className="w-3.5 h-3.5 text-guardian-coral" />
              <span>THE INTEROPERABILITY PIPELINE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
              From fragmented feeds to a <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">synchronized data foundation.</span>
            </h2>
            <p className="text-base sm:text-lg text-guardian-plum leading-relaxed">
              Guardian’s ingestion engine transforms siloed healthcare data streams into a unified longitudinal record across 5 automated stages:
            </p>
          </div>

          {/* Infographic Connected 3D Folded Ribbon Pathway */}
          <div className="relative pt-2">
            <RibbonStepGrid steps={pipelineSteps} />
          </div>

        </div>
      </section>

      {/* CAROUSEL STAGE 1: INGESTION & REAL-TIME FEEDS (SECTIONS 1, 2, 3) — Contains Modules: — - 01 / Clinical Integration (#clinical) — - 02 / Claims Integration (#claims) — - 03 / HIE & ADT Event Monitoring (#hie-adt) */}
      <section 
        id="data-stage-1" 
        onMouseEnter={() => setDataStage1Paused(true)}
        onMouseLeave={() => setDataStage1Paused(false)}
        className="py-20 sm:py-28 bg-white border-b border-guardian-border-soft scroll-mt-24 relative"
      >
        {/* Invisible anchor target points for header dropdown links */}
        <div id="clinical" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="claims" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="hie-adt" className="absolute top-0 left-0 -mt-24 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Carousel Stage Header & Controller */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-10 pb-6 border-b border-guardian-border-soft">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-guardian-purple/10 text-guardian-purple font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-guardian-purple" />
                <span>DATA &amp; INTEGRATION STAGE 01 • INGESTION &amp; REAL-TIME FEEDS</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-guardian-dark">
                {dataStage1Tabs[dataStage1Tab].title}
              </h2>
            </div>

            {/* Stage Tabs & Slide Navigation */}
            <div className="flex items-center gap-2 sm:gap-3 flex-nowrap shrink-0 overflow-x-auto scrollbar-none max-w-full py-1">
              {/* 15-second Auto-Change Visual Indicator */}
              <div 
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-guardian-surface border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted shrink-0 whitespace-nowrap"
                title={dataStage1Paused ? "Auto-play paused on hover" : "Auto-advancing every 15s"}
              >
                <Clock className="w-3.5 h-3.5 text-guardian-purple" />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`data1-${dataStage1Tab}-${dataStage1Paused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: dataStage1Paused ? '0%' : '100%' }}
                    transition={{ duration: dataStage1Paused ? 0 : 15, ease: 'linear' }}
                    className="h-full bg-guardian-purple rounded-full"
                  />
                </div>
                <span>15s</span>
              </div>

              <div className="inline-flex items-center p-1 sm:p-1.5 rounded-2xl bg-guardian-surface border border-guardian-border-tint gap-1 shadow-2xs shrink-0 whitespace-nowrap">
                {dataStage1Tabs.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setDataStage1Tab(idx)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap ${
                      dataStage1Tab === idx
                        ? 'bg-guardian-purple text-white shadow-xs'
                        : 'text-guardian-plum hover:text-guardian-dark hover:bg-white'
                    }`}
                  >
                    {tab.badge}
                  </button>
                ))}
              </div>

              {/* Prev / Next Chevrons */}
              <div className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => setDataStage1Tab((prev) => (prev > 0 ? prev - 1 : dataStage1Tabs.length - 1))}
                  aria-label="Previous integration feed"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1 shrink-0">
                  {dataStage1Tab + 1}/{dataStage1Tabs.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDataStage1Tab((prev) => (prev < dataStage1Tabs.length - 1 ? prev + 1 : 0))}
                  aria-label="Next integration feed"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Slide Content */}
          <AnimatePresence mode="wait">
            {dataStage1Tab === 0 && (
              <motion.div
                key="dataStage1-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-4 border border-guardian-purple/20 shadow-2xs">
                    <Network className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>01 / CLINICAL EHR INTEGRATION</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Bi-directional clinical data exchange across <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">disparate EHR platforms.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Connect ambulatory and acute EHR systems across hospital networks, independent practices, and specialized clinics. Ingest clinical encounters, problem lists, vital signs, and discharge summaries with write-back capabilities directly into clinician workflows.
                  </p>

                  <div className="p-4 rounded-2xl bg-guardian-surface border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-purple">
                      Supported Standards &amp; Formats
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">C-CDA XML</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">FHIR R4</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">Direct Messaging (DSM)</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">LOINC / SNOMED</span>
                    </div>
                  </div>

                  <Link
                    to="/platform/patient-intelligence/patient-360"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-purple hover:text-guardian-purple-light transition-colors group"
                  >
                    <span>Explore Longitudinal Patient Master Chart</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Database className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Multi-EHR Feed Connectivity</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Connect disparate ambulatory and acute EHR platforms into a single unified clinical integration network across multi-practice systems.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <FileCode className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">C-CDA &amp; FHIR Ingestion</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Ingest and parse structured C-CDA XML documents, CCD summaries, FHIR R4 resources, and clinical notes in real time.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Share2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Direct Secure Messaging (DSM)</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Automated DSM protocol integration for securely transmitting and receiving patient summary documents and referral packets.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Workflow className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Point-of-Care Write-Back</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Route validated care plans, suspected risk conditions, and quality care gap alerts back into clinician EHR encounter workflows.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {dataStage1Tab === 1 && (
              <motion.div
                key="dataStage1-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-coral/10 text-guardian-amber text-xs font-semibold tracking-wider uppercase mb-4 border border-guardian-coral/20 shadow-2xs">
                    <FileText className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>02 / PAYER CLAIMS &amp; FINANCIAL FEEDS</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Ingest 837/835 claims, CMS CCLF files, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-coral via-guardian-amber to-guardian-purple">payer remittance feeds.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Aggregate historical and ongoing medical, pharmacy, and institutional claims files. Ingest CMS Bulk BCDA and CCLF 1–9 files to reconstruct complete patient utilization histories, calculate PMPM/PMPY expenditure trajectories, and reconcile multi-payer attribution rosters.
                  </p>

                  <div className="p-4 rounded-2xl bg-white border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-amber">
                      Supported Claims Standards
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">CMS CCLF 1–9</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">EDI 837P / 837I</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">EDI 835 Remittance</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">CMS BCDA Bulk Data</span>
                    </div>
                  </div>

                  <Link
                    to="/platform/analytics"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-amber hover:text-[#c2410c] transition-colors group"
                  >
                    <span>Explore Financial Analytics Cockpit</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Database className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">CMS CCLF &amp; BCDA Feed Ingestion</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Automated parsing of monthly CMS CCLF files and API-based Bulk BCDA data for Medicare Advantage and MSSP ACO surveillance.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">EDI 837 / 835 Processing</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Automated processing of professional (837P) and institutional (837I) claims feeds paired with payment remittance advice.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <LineChart className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">PMPM / PMPY Cost Analytics</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Synthesize multi-payer claims into Per Member Per Month financial baselines, medical loss trends, and risk cost trajectories.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Activity className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Attribution Roster Matching</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Reconcile payer attribution rosters against live clinical encounters to track assigned patient panel changes continuously.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {dataStage1Tab === 2 && (
              <motion.div
                key="dataStage1-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-indigo/10 text-guardian-indigo text-xs font-semibold tracking-wider uppercase mb-4 border border-guardian-indigo/20 shadow-2xs">
                    <Radio className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>03 / REAL-TIME HIE &amp; ADT EVENT STREAMING</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Real-time hospital event notifications for <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-indigo via-guardian-purple to-guardian-coral">acute admissions and discharges.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Stream event notifications from regional Health Information Exchanges (HIEs), hospital networks, and emergency departments. Automatically detect acute inpatient admissions and ER visits to trigger timely 48-hour clinical outreach and 30-day transition-of-care protocols.
                  </p>

                  <div className="p-4 rounded-2xl bg-guardian-surface border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-indigo">
                      HL7 v2 ADT Specifications
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">A01 Inpatient Admission</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">A03 Hospital Discharge</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">A08 Patient Update</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">Regional HIE Feeds</span>
                    </div>
                  </div>

                  <Link
                    to="/platform/transitions-of-care-adt"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-indigo hover:text-guardian-purple transition-colors group"
                  >
                    <span>Explore Transitions-of-Care (TOC) Protocols</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-indigo/10 text-guardian-indigo flex items-center justify-center mb-3">
                      <Radio className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Real-Time HL7 v2 ADT Ingestion</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Instant parsing of acute hospital Admit, Discharge, and Transfer feeds directly into active patient queues.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-indigo/10 text-guardian-indigo flex items-center justify-center mb-3">
                      <Globe className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Regional HIE Interoperability</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Connect with regional health information exchanges to capture out-of-network utilization across non-affiliated health systems.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-indigo/10 text-guardian-indigo flex items-center justify-center mb-3">
                      <Clock className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">ED High-Utilizer Event Triggers</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Automated alert logic that flags frequent emergency department visits to redirect patients to primary care resources.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-indigo/10 text-guardian-indigo flex items-center justify-center mb-3">
                      <Workflow className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">30-Day TCM Workflow Automation</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Automatically trigger medication reconciliation and primary care follow-up visit scheduling upon hospital discharge.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* CAROUSEL STAGE 2: DATA FOUNDATION & CONNECTIVITY (SECTIONS 4, 5, 6) — Contains Modules: — - 04 / Labs, Pharmacy & Supplemental (#labs-pharmacy) — - 05 / Data Foundation & Longitudinal Mesh (#data-foundation) — - 06 / APIs & Mobile Integration (#apis-mobile) */}
      <section 
        id="data-stage-2" 
        onMouseEnter={() => setDataStage2Paused(true)}
        onMouseLeave={() => setDataStage2Paused(false)}
        className="py-20 sm:py-28 bg-guardian-surface border-b border-guardian-border-soft scroll-mt-24 relative"
      >
        {/* Invisible anchor target points for header dropdown links */}
        <div id="labs-pharmacy" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="data-foundation" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="apis-mobile" className="absolute top-0 left-0 -mt-24 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Carousel Stage Header & Controller */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-10 pb-6 border-b border-guardian-border-soft">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-guardian-indigo/10 text-guardian-indigo font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-guardian-indigo" />
                <span>DATA &amp; INTEGRATION STAGE 02 • DATA FOUNDATION &amp; CONNECTIVITY</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-guardian-dark">
                {dataStage2Tabs[dataStage2Tab].title}
              </h2>
            </div>

            {/* Stage Tabs & Slide Navigation */}
            <div className="flex items-center gap-2 sm:gap-3 flex-nowrap shrink-0 overflow-x-auto scrollbar-none max-w-full py-1">
              {/* 15-second Auto-Change Visual Indicator */}
              <div 
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted shrink-0 whitespace-nowrap"
                title={dataStage2Paused ? "Auto-play paused on hover" : "Auto-advancing every 15s"}
              >
                <Clock className="w-3.5 h-3.5 text-guardian-indigo" />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`data2-${dataStage2Tab}-${dataStage2Paused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: dataStage2Paused ? '0%' : '100%' }}
                    transition={{ duration: dataStage2Paused ? 0 : 15, ease: 'linear' }}
                    className="h-full bg-guardian-indigo rounded-full"
                  />
                </div>
                <span>15s</span>
              </div>

              <div className="inline-flex items-center p-1 sm:p-1.5 rounded-2xl bg-white border border-guardian-border-tint gap-1 shadow-2xs shrink-0 whitespace-nowrap">
                {dataStage2Tabs.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setDataStage2Tab(idx)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap ${
                      dataStage2Tab === idx
                        ? 'bg-guardian-indigo text-white shadow-xs'
                        : 'text-guardian-plum hover:text-guardian-dark hover:bg-guardian-surface'
                    }`}
                  >
                    {tab.badge}
                  </button>
                ))}
              </div>

              {/* Prev / Next Chevrons */}
              <div className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => setDataStage2Tab((prev) => (prev > 0 ? prev - 1 : dataStage2Tabs.length - 1))}
                  aria-label="Previous data capability"
                  className="w-8 h-8 rounded-xl bg-white border border-guardian-border-tint hover:border-guardian-indigo text-guardian-plum hover:text-guardian-indigo flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1 shrink-0">
                  {dataStage2Tab + 1}/{dataStage2Tabs.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDataStage2Tab((prev) => (prev < dataStage2Tabs.length - 1 ? prev + 1 : 0))}
                  aria-label="Next data capability"
                  className="w-8 h-8 rounded-xl bg-white border border-guardian-border-tint hover:border-guardian-indigo text-guardian-plum hover:text-guardian-indigo flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Slide Content */}
          <AnimatePresence mode="wait">
            {dataStage2Tab === 0 && (
              <motion.div
                key="dataStage2-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-4 border border-guardian-purple/20 shadow-2xs">
                    <Pill className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>04 / DIAGNOSTIC LABS, PHARMACY &amp; RPM</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Connect diagnostic lab feeds, pharmacy fill records, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-violet to-guardian-indigo">clinical assessments.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Standardize incoming laboratory test results, pharmacy dispensing history, and validated clinical assessment scales directly into the patient longitudinal health record. Monitor ongoing medication adherence trends and remote patient monitoring readings continuously.
                  </p>

                  <div className="p-4 rounded-2xl bg-white border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-purple">
                      Standardized Clinical Terminologies
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">LOINC Test Codes</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">RxNorm CUIs</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">150+ Assessment Scales</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">Biometric RPM Feeds</span>
                    </div>
                  </div>

                  <Link
                    to="/platform/care-management"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-purple hover:text-guardian-purple-light transition-colors group"
                  >
                    <span>Explore Care Management Applications</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Database className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">LOINC-Standardized Lab Ingestion</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Harmonize disparate reference lab results, HbA1c panels, and creatinine trends to standard LOINC terminologies.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Pill className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">RxNorm Pharmacy &amp; Adherence Feeds</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Track pharmacy dispensing claims and calculate Proportion of Days Covered (PDC) medication adherence metrics.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">150+ Standardized Assessment Scales</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Ingest standardized assessment scales (PHQ-9, GAD-7, Morse Fall, SDOH) directly into multi-disciplinary care plans.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Activity className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Biometric RPM Device Ingestion</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Continuous ingestion of cellular blood pressure cuffs, glucometers, and weight scale readings into patient profiles.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {dataStage2Tab === 1 && (
              <motion.div
                key="dataStage2-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-dark text-white text-xs font-semibold tracking-wider uppercase mb-4 shadow-2xs">
                    <Server className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>05 / DATA FOUNDATION &amp; LONGITUDINAL MESH</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Enterprise longitudinal data architecture with <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-dark via-guardian-indigo to-guardian-purple">robust security and tenant isolation.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    The core operational data layer featuring deterministic and probabilistic Master Patient Indexing (MPI), a canonical Patient Master Chart unifying 13 clinical domains, multi-tenant row-level isolation, and complete audit trail lineage.
                  </p>

                  <div className="p-4 rounded-2xl bg-guardian-surface border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-dark">
                      Data Foundation Components
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">Deterministic &amp; Probabilistic MPI</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">13-Domain Clinical Schema</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">Row-Level Tenant Isolation</span>
                      <span className="px-2.5 py-1 rounded-md bg-white border border-guardian-border-soft font-mono font-medium">AES-256 / TLS 1.3 Encryption</span>
                    </div>
                  </div>

                  <Link
                    to="/company#security"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-purple hover:text-guardian-purple-light transition-colors group"
                  >
                    <span>Explore Security &amp; Compliance Specifications</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Master Patient Indexing (MPI)</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Deterministic and probabilistic identity resolution algorithms that eliminate duplicate medical records across fragmented networks.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Patient Master Chart (PMC) Model</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Unified canonical data model synthesizing 13 clinical domains (demographics, encounters, meds, labs, gaps) into a single timeline.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Multi-Tenant Isolation &amp; RBAC</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Granular row-level data segregation preventing cross-organization leakage with strict role-based access control policies.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-guardian-surface border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-purple/10 text-guardian-purple flex items-center justify-center mb-3">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Data Lineage &amp; Audit Logging</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Complete provenance tracking for every clinical data point, documenting original source feeds, transformation history, and access logs.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {dataStage2Tab === 2 && (
              <motion.div
                key="dataStage2-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
              >
                {/* Left Narrative */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-coral/10 text-guardian-amber text-xs font-semibold tracking-wider uppercase mb-4 border border-guardian-coral/20 shadow-2xs">
                    <Smartphone className="w-3.5 h-3.5 text-guardian-coral" />
                    <span>06 / DEVELOPER APIS &amp; MOBILE CONNECTORS</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Secure RESTful APIs, FHIR endpoints, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-coral via-[#f97316] to-guardian-purple">real-time event webhooks.</span>
                  </h2>

                  <p className="text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Equip technical teams with standardized FHIR R4 interfaces, webhook subscriptions, and scheduling connectors to integrate Guardian intelligence into third-party portals, mobile apps, and clinical systems.
                  </p>

                  <div className="p-4 rounded-2xl bg-white border border-guardian-border-soft mb-6 space-y-2.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-guardian-amber">
                      Developer &amp; Integration Specs
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-guardian-dark">
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">RESTful FHIR R4 APIs</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">Real-Time Event Webhooks</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">Mobile Patient SDKs</span>
                      <span className="px-2.5 py-1 rounded-md bg-guardian-surface border border-guardian-border-soft font-mono font-medium">EMR Scheduling Connectors</span>
                    </div>
                  </div>

                  <Link
                    to="/platform/patient-engagement"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-guardian-amber hover:text-[#c2410c] transition-colors group"
                  >
                    <span>Explore Patient Engagement Connectors</span>
                    <ArrowRight className="w-4 h-4 text-guardian-coral group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right Capability Cards (2x2 Grid) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Globe className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Standardized FHIR R4 Endpoints</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Secure RESTful query endpoints supporting standard FHIR R4 resources (Patient, Condition, Observation, Encounter).</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Real-Time Webhook Subscriptions</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Event-driven webhook engine notifying downstream clinical platforms immediately upon acute ADT alerts or gap closures.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">Mobile Engagement &amp; Portals</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Connect external patient portals, SMS communication channels, and remote digital intake tools directly to Guardian.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-guardian-border-soft shadow-xs hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-guardian-coral/10 text-guardian-amber flex items-center justify-center mb-3">
                      <Calendar className="w-5 h-5 text-guardian-amber" />
                    </div>
                    <h3 className="text-base font-extrabold text-guardian-dark mb-1.5">EMR Scheduling Connectors</h3>
                    <p className="text-xs text-guardian-plum leading-relaxed">Bi-directional scheduling connectors enabling automated patient appointment booking directly within host EMR systems.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* SECTION 9: #proof (INTEROPERABILITY UI PROOF CAROUSEL) */}
      <section 
        id="proof" 
        onMouseEnter={() => setProofPaused(true)}
        onMouseLeave={() => setProofPaused(false)}
        className="py-16 sm:py-24 bg-white border-b border-guardian-border-soft scroll-mt-24 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header & Carousel Controller */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10 pb-6 border-b border-guardian-border-soft">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-purple/20 shadow-2xs">
                <Zap className="w-3.5 h-3.5 text-guardian-coral" />
                <span>INTEROPERABILITY PROOF</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-2 leading-tight">
                Enterprise connectors processing <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">millions of records daily.</span>
              </h2>
              <p className="text-sm text-guardian-plum leading-relaxed">
                Discover how Guardian’s Data &amp; Integration connectors surface real-time events and longitudinal patient records in live clinical interfaces:
              </p>
            </div>

            {/* Carousel Tabs & Slide Controls */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* 15-second Auto-Change Visual Indicator */}
              <div 
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-guardian-surface border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted"
                title={proofPaused ? "Auto-play paused on hover" : "Auto-advancing every 15s"}
              >
                <Clock className="w-3 h-3 text-guardian-purple" />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`data-proof-timer-${activeProofIdx}-${proofPaused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: proofPaused ? '0%' : '100%' }}
                    transition={{ duration: proofPaused ? 0 : 15, ease: 'linear' }}
                    className="h-full bg-guardian-purple rounded-full"
                  />
                </div>
                <span>15s</span>
              </div>

              {/* Prev / Next Chevrons & Counter */}
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveProofIdx((prev) => (prev > 0 ? prev - 1 : uiShowcase.length - 1))}
                  aria-label="Previous interface"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1">
                  {activeProofIdx + 1}/{uiShowcase.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProofIdx((prev) => (prev < uiShowcase.length - 1 ? prev + 1 : 0))}
                  aria-label="Next interface"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Top Segmented Tab Switcher Pills */}
          <div className="mb-8 overflow-x-auto pb-2 scrollbar-none">
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-guardian-surface border border-guardian-border-tint gap-1.5 shadow-2xs min-w-full sm:min-w-0">
              {uiShowcase.map((item, idx) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveProofIdx(idx)}
                  className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    activeProofIdx === idx
                      ? 'bg-guardian-purple text-white shadow-xs'
                      : 'text-guardian-plum hover:text-guardian-dark hover:bg-white'
                  }`}
                >
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    activeProofIdx === idx ? 'bg-white/20 text-white' : 'bg-gray-100 text-guardian-plum-muted'
                  }`}>
                    0${idx + 1}
                  </span>
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Carousel Slide Content */}
          <AnimatePresence mode="wait">
            {(() => {
              const current = uiShowcase[activeProofIdx] || uiShowcase[0];
              return (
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
                          Interface 0${activeProofIdx + 1} of 0${uiShowcase.length}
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
                          to={current.path || '/company?intent=demo#contact'}
                          className="inline-flex items-center gap-2 text-xs font-bold text-guardian-purple hover:text-guardian-violet transition-colors"
                        >
                          <span>Explore capability details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-guardian-coral" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Right Application Window Mockup */}
                  <div className="lg:col-span-7">
                    <div className="relative rounded-2xl bg-guardian-dark p-3.5 border border-[#2e1065] shadow-2xl overflow-hidden">
                      {/* Application Window Top Bar */}
                      <div className="flex items-center justify-between px-3 py-2 bg-[#120b24] rounded-xl border-b border-white/10 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
                          <span className="text-[11px] text-purple-200 font-mono ml-2 font-semibold truncate max-w-[200px] sm:max-w-none">
                            {current.subtitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-guardian-purple text-white font-medium">
                          Verified Application UI
                        </span>
                      </div>

                      {/* Genuine Product Image Viewport */}
                      <div className="relative rounded-lg overflow-hidden bg-white border border-guardian-border-soft shadow-inner">
                        <img 
                          src={current.image}
                          alt={`${current.title} Platform Interface Demonstration`}
                          className="w-full h-auto object-contain max-h-[480px] block"
                        />
                      </div>
                    </div>

                    <p className="text-[11px] text-guardian-plum-muted text-center mt-3 italic">
                      *Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only.
                    </p>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>

        </div>
      </section>


      {/* SECTION 11: #contact (FINAL EXECUTIVE CTA) */}
      <section id="contact" className="py-20 sm:py-28 bg-gradient-to-b from-white to-guardian-surface scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-guardian-dark via-[#2d1b54] to-guardian-navy text-white shadow-2xl relative overflow-hidden border border-white/10">
            
            <div className="absolute top-0 right-0 w-80 h-80 bg-guardian-purple/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-guardian-coral/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-semibold tracking-wider uppercase mb-6">
                <Database className="w-3.5 h-3.5 text-guardian-coral" />
                <span>UNIFY YOUR DATA ECOSYSTEM</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
                Turn fragmented healthcare data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">real-time clinical action.</span>
              </h2>

              <p className="text-sm sm:text-base text-purple-100/90 mb-8 leading-relaxed font-normal">
                Discover how Guardian's Data &amp; Integration connectors synthesize EHRs, claims, and ADT feeds into a unified operational foundation.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-guardian-purple text-white font-semibold text-xs sm:text-sm hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <span>Request an Integration Demo</span>
                  <ArrowRight className="w-4 h-4 text-guardian-coral" />
                </Link>
                
                <Link
                  to="/platform"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300"
                >
                  <span>Explore Platform Capabilities</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
