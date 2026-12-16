import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAutoRotate } from '../hooks/useAutoRotate';
import { useHashScroll } from '../hooks/useHashNavigation';
import { 
  BrainCircuit, 
  Network, 
  FileText, 
  TrendingUp, 
  Workflow, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Eye, 
  Cpu, 
  Target, 
  UserCheck, 
  Activity,
  Zap,
  Database,
  FileCode,
  Search,
  FileSearch,
  Award,
  AlertTriangle,
  BarChart3,
  Bell,
  FileCheck,
  Share2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { RibbonStepGrid } from '../components/common/RibbonStepCard';

const INTELLIGENCE_ALIAS_MAP = {
  'clinical-knowledge-graph': 'knowledge-graph',
  'ai': 'ai-nlp',
  'nlp': 'ai-nlp',
  'predictive': 'predictive-intelligence',
  'workflows': 'intelligent-workflows',
  'hitl': 'human-in-the-loop',
  'clinical-governance': 'governance'
};

export default function IntelligencePage() {
  const [intelStage1Tab, setIntelStage1Tab] = useState(0);
  const [intelStage1Paused, setIntelStage1Paused] = useState(false);
  const [intelStage2Tab, setIntelStage2Tab] = useState(0);
  const [intelStage2Paused, setIntelStage2Paused] = useState(false);
  const [activeProofIdx, setActiveProofIdx] = useState(0);
  const [proofPaused, setProofPaused] = useState(false);

  useAutoRotate(proofPaused, 4, setActiveProofIdx, 15000, activeProofIdx);
  useAutoRotate(intelStage1Paused, 3, setIntelStage1Tab, 15000, intelStage1Tab);
  useAutoRotate(intelStage2Paused, 2, setIntelStage2Tab, 15000, intelStage2Tab);

  const hash = useHashScroll({ aliasMap: INTELLIGENCE_ALIAS_MAP });
  const [prevHash, setPrevHash] = useState('');
  if (hash !== prevHash) {
    setPrevHash(hash);
    if (hash) {
      const rawHash = hash.slice(1);
      const targetId = INTELLIGENCE_ALIAS_MAP[rawHash] || rawHash;
      if (targetId === 'knowledge-graph') setIntelStage1Tab(0);
      else if (targetId === 'ai-nlp') setIntelStage1Tab(1);
      else if (targetId === 'predictive-intelligence') setIntelStage1Tab(2);
      else if (targetId === 'intelligent-workflows') setIntelStage2Tab(0);
      else if (targetId === 'human-in-the-loop') setIntelStage2Tab(1);
    }
  }

  // 5-stage Intelligence Continuum steps
  const continuumSteps = [
    {
      num: '01',
      label: 'KNOWLEDGE GRAPH',
      title: 'Semantic Data Mesh',
      desc: 'Link diagnoses, medications, labs, encounters, and social factors into a unified relational graph.',
      ribbonBg: 'bg-guardian-purple',
      foldColor: '#5b21b6',
      numberColor: 'text-[#5b21b6]'
    },
    {
      num: '02',
      label: 'AI & NLP ENGINE',
      title: 'Clinical Document Extraction',
      desc: 'Extract clinical concepts, recognize contextual negations, and suspect risk conditions with source citations.',
      ribbonBg: 'bg-guardian-indigo',
      foldColor: '#3730a3',
      numberColor: 'text-[#3730a3]'
    },
    {
      num: '03',
      label: 'PREDICTIVE RISK',
      title: 'Risk Stratification & Forecasting',
      desc: 'Identify 30-day readmission risk indicators, ED utilization trends, and prospective RAF score trajectories.',
      ribbonBg: 'bg-guardian-violet',
      foldColor: '#6b21a8',
      numberColor: 'text-[#6b21a8]'
    },
    {
      num: '04',
      label: 'INTELLIGENT WORKFLOWS',
      title: 'Automated Action Dispatch',
      desc: 'Deliver point-of-care care gap notifications, evidence-based care plans, and automated task routing.',
      ribbonBg: 'bg-guardian-amber',
      foldColor: '#9a3412',
      numberColor: 'text-[#9a3412]'
    },
    {
      num: '05',
      label: 'HUMAN-IN-THE-LOOP',
      title: 'Clinician Governance',
      desc: 'Keep care teams in complete control with transparent evidence citations and clinician validation cockpits.',
      ribbonBg: 'bg-guardian-coral',
      foldColor: '#c2410c',
      numberColor: 'text-[#c2410c]'
    }
  ];

  // Interactive Live Proof Application Interfaces
  const uiShowcase = [
    {
      id: 'risk-strat',
      title: 'AI Suspecting & Risk Stratification',
      subtitle: 'CMS-HCC Suspecting & Evidence Review',
      desc: 'Dual-engine CMS-HCC (V24 & V28) prospective suspecting dashboard displaying suspected chronic conditions alongside sentence-level chart note citations.',
      image: '/images/appliction images/ui-risk-stratification.png',
      badge: 'Risk Adjustment Cockpit',
      highlights: ['CMS-HCC V24 & V28 Suspecting', 'Sentence-Level Citations', 'Clinician Validation Workflow']
    },
    {
      id: 'quality-manager',
      title: 'Quality Care Gap Automation',
      subtitle: 'HEDIS & Measure Performance',
      desc: 'Point-of-care care gap identification and automated task routing to close preventive and chronic care gaps across attributed patient panels.',
      image: '/images/appliction images/ui-quality-manager.png',
      badge: 'Quality Cockpit',
      highlights: ['HEDIS Measure Tracking', 'Automated Care Gap Alerts', 'Closed-Loop Documentation']
    },
    {
      id: 'patient-360',
      title: 'Longitudinal Patient 360',
      subtitle: 'Unified Relational Graph Mesh',
      desc: 'Chronological timeline synthesizing multi-EHR clinical encounters, medical claims, pharmacy fills, lab trends, and social risk determinants into one master chart.',
      image: '/images/appliction images/ui-patient-360.png',
      badge: 'Semantic Graph View',
      highlights: ['Master Patient Index (MPI)', 'Cross-EHR Normalization', 'SDoH Risk Integration']
    },
    {
      id: 'referral-manager',
      title: 'Referral & Care Dispatch',
      subtitle: 'Interdisciplinary Task Routing',
      desc: 'Intelligent workflow routing directing transitions-of-care alerts, post-discharge follow-ups, and specialist referral coordination.',
      image: '/images/appliction images/ui-referral-manager.png',
      badge: 'Workflow Dispatch',
      highlights: ['ADT Trigger Response', 'Specialist Geo-Routing', 'Care Navigator Queues']
    }
  ];

  // Stage 1 Tab metadata (Knowledge Graph, AI & NLP, Predictive Risk)
  const intelStage1Tabs = [
    { id: 'knowledge-graph', badge: '01 / Knowledge Graph', title: 'Clinical Knowledge Graph & Semantic Data Mesh' },
    { id: 'ai-nlp', badge: '02 / AI & NLP Engine', title: 'Specialized Healthcare AI & Clinical NLP Engine' },
    { id: 'predictive-intelligence', badge: '03 / Predictive Intelligence', title: 'Predictive Intelligence & Risk Stratification' },
  ];

  // Stage 2 Tab metadata (Intelligent Workflows, Human-in-the-Loop)
  const intelStage2Tabs = [
    { id: 'intelligent-workflows', badge: '04 / Intelligent Workflows', title: 'Intelligent Workflows & Clinical Coordination' },
    { id: 'human-in-the-loop', badge: '05 / Human-in-the-Loop', title: 'Governed Human-in-the-Loop Architecture' },
  ];

  return (
    <div className="bg-white text-guardian-body min-h-screen">
      
      {/* SECTION 1: HERO (PANORAMIC CORPORATE HERO BANNER) */}
      <section className="relative w-full pt-32 sm:pt-40 pb-20 sm:pb-28 bg-guardian-navy text-white overflow-hidden border-b border-guardian-dark">
        
        {/* Full-Bleed Background Overlay */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img 
            src="/images/people-technology-bg.jpg" 
            alt="Guardian Intelligence & Clinical Knowledge Mesh" 
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-guardian-navy/92 via-guardian-navy/80 to-guardian-navy/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-guardian-navy/85 via-transparent to-guardian-navy" />
          
          {/* Ambient Lighting Accents (Brand Palette: Purple, Indigo, Coral - Zero Green) */}
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[450px] bg-guardian-purple/25 blur-[140px] rounded-full" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[350px] bg-guardian-indigo/20 blur-[130px] rounded-full" />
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
                <BrainCircuit className="w-3.5 h-3.5 text-guardian-coral" />
                <span>GUARDIAN INTELLIGENCE SUITE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
                Clinical context, predictive insight, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">intelligent workflows.</span>
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed max-w-2xl mb-8 font-normal">
                Guardian bridges the gap between raw healthcare records and clinical decisions. Our clinical knowledge graph, specialized NLP engine, predictive risk models, and human-in-the-loop architecture convert fragmented data into transparent, auditable clinical support.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0 group"
                >
                  <span>Request an AI Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-guardian-coral" />
                </Link>

                <a
                  href="#continuum"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300 whitespace-nowrap shrink-0"
                >
                  <span>Explore Intelligence Continuum</span>
                </a>
              </div>
            </motion.div>

            {/* Right Compact Floating Live Dashboard Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="lg:col-span-5 hidden lg:block transform lg:scale-105 transition-transform duration-300"
            >
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-tr from-guardian-purple/40 via-guardian-indigo/30 to-guardian-coral/20 rounded-3xl blur-2xl opacity-90 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative rounded-2xl bg-[#1a1233]/95 border border-white/30 backdrop-blur-xl p-3 shadow-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-1.5 bg-[#120b24] rounded-lg border-b border-white/15 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/90 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/90 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
                      <span className="text-[10px] text-purple-200 font-mono ml-2">guardian.clinical-ai</span>
                    </div>
                    <span className="text-[9px] font-mono px-2.5 py-0.5 rounded bg-guardian-purple text-white border border-purple-300/50 font-bold">
                      Risk Adjustment & Suspecting
                    </span>
                  </div>

                  <div className="relative rounded-md overflow-hidden bg-white border border-guardian-border-soft shadow-md">
                    <img 
                      src="/images/appliction images/ui-risk-stratification.png" 
                      alt="Guardian Intelligence & Predictive AI Engine Demonstration" 
                      className="w-full h-auto object-contain filter brightness-[1.04] contrast-[1.02]"
                    />
                  </div>

                  <p className="text-[11px] text-purple-200/75 text-center mt-2 leading-relaxed italic">
                    *Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only.
                  </p>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-purple-200 font-mono px-1 font-medium">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-guardian-coral" /> Human-in-the-Loop Governance
                    </span>
                    <span className="text-purple-300 font-bold">Auditable Evidence Trails</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE INTELLIGENCE CONTINUUM (SHARED 5-STAGE VISUAL) */}
      <section id="continuum" className="py-16 sm:py-24 bg-guardian-surface border-b border-guardian-border-soft scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-purple/20 shadow-2xs">
              <Cpu className="w-3.5 h-3.5 text-guardian-coral" />
              <span>THE INTELLIGENCE CONTINUUM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
              From disconnected data to <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">synchronized clinical action.</span>
            </h2>
            <p className="text-base text-guardian-plum leading-relaxed">
              Guardian’s intelligence suite operates as an integrated five-stage continuum. Each capability builds directly upon the previous stage to deliver transparent, auditable decision support without black-box automation:
            </p>
          </div>

          {/* Connected 3D Folded Ribbon Pathway (Guardian Brand Palette) */}
          <div className="relative pt-2">
            <RibbonStepGrid steps={continuumSteps} />
          </div>


        </div>
      </section>

      {/* CAROUSEL STAGE 1: CLINICAL KNOWLEDGE & PREDICTIVE AI — Contains Modules: — - 01 / Clinical Knowledge Graph (#knowledge-graph) — - 02 / Specialized Healthcare AI & NLP (#ai-nlp) — - 03 / Predictive Intelligence & Risk Stratification (#predictive-intelligence) */}
      <section 
        id="intel-stage-1" 
        onMouseEnter={() => setIntelStage1Paused(true)}
        onMouseLeave={() => setIntelStage1Paused(false)}
        className="py-16 sm:py-24 bg-white border-b border-guardian-border-soft scroll-mt-24 relative"
      >
        {/* Invisible anchor target points for header dropdown links */}
        <div id="knowledge-graph" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="ai-nlp" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="predictive-intelligence" className="absolute top-0 left-0 -mt-24 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Carousel Stage Header & Controller */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-10 pb-6 border-b border-guardian-border-soft">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-guardian-purple/10 text-guardian-purple font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-guardian-purple" />
                <span>INTELLIGENCE STAGE 01 • KNOWLEDGE MESH &amp; PREDICTIVE AI</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-guardian-dark">
                {intelStage1Tabs[intelStage1Tab].title}
              </h2>
            </div>

            {/* Stage Tabs & Slide Navigation */}
            <div className="flex items-center gap-2 sm:gap-3 flex-nowrap shrink-0 overflow-x-auto scrollbar-none max-w-full py-1">
              {/* 15-second Auto-Change Visual Indicator */}
              <div 
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-guardian-surface border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted shrink-0 whitespace-nowrap"
                title={intelStage1Paused ? "Auto-play paused on hover" : "Auto-advancing every 15s"}
              >
                <Clock className="w-3.5 h-3.5 text-guardian-purple" />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`intel1-${intelStage1Tab}-${intelStage1Paused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: intelStage1Paused ? '0%' : '100%' }}
                    transition={{ duration: intelStage1Paused ? 0 : 15, ease: 'linear' }}
                    className="h-full bg-guardian-purple rounded-full"
                  />
                </div>
                <span>15s</span>
              </div>

              <div className="inline-flex items-center p-1 sm:p-1.5 rounded-2xl bg-guardian-surface border border-guardian-border-tint gap-1 shadow-2xs shrink-0 whitespace-nowrap">
                {intelStage1Tabs.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setIntelStage1Tab(idx)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap ${
                      intelStage1Tab === idx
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
                  onClick={() => setIntelStage1Tab((prev) => (prev > 0 ? prev - 1 : intelStage1Tabs.length - 1))}
                  aria-label="Previous capability"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1 shrink-0">
                  {intelStage1Tab + 1}/{intelStage1Tabs.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIntelStage1Tab((prev) => (prev < intelStage1Tabs.length - 1 ? prev + 1 : 0))}
                  aria-label="Next capability"
                  className="w-8 h-8 rounded-xl bg-guardian-surface border border-guardian-border-tint hover:border-guardian-purple text-guardian-plum hover:text-guardian-purple flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Slide Content */}
          <AnimatePresence mode="wait">
            {intelStage1Tab === 0 && (
              <motion.div
                key="intelStage1-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-purple/10 text-guardian-purple font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <Network className="w-3.5 h-3.5" />
                    <span>01 / CLINICAL KNOWLEDGE GRAPH</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Connect diagnoses, labs, Rx, and social factors into a <span className="text-guardian-purple">unified relational graph.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Disparate EHR systems, claims processors, and diagnostic feeds use incompatible coding schemas and fragmented patient records. The Clinical Knowledge Graph resolves these silos through probabilistic Master Patient Indexing (MPI) and terminology harmonization.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-guardian-surface border border-guardian-border-soft mb-6">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <Database className="w-4 h-4 text-guardian-purple" />
                      <span>Semantic Normalization Standards</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Maps local hospital and clinical terms directly to national standards including ICD-10-CM, CPT/HCPCS, LOINC, and RxNorm to enable longitudinal cohort evaluation.
                    </p>
                  </div>

                  <Link
                    to="/platform#patient-360"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-purple hover:text-[#5b21b6] transition-colors group"
                  >
                    <span>View Patient 360 Knowledge Mesh in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Search className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Master Patient Indexing (MPI)</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Probabilistic matching algorithms deduplicate patient identity records across multiple EHRs, labs, and health plan claims feeds into a single master chart.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <FileCode className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Standard Terminology Mapping</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Standardizes non-standard local lab codes and clinical terms to LOINC, RxNorm, and ICD-10-CM hierarchies for consistent downstream clinical reasoning.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Activity className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Chronological Timeline Synthesis</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Synthesizes years of encounters, medication changes, and lab results into an interactive chronological timeline reflecting disease progression over time.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">SDoH Social Risk Factor Mesh</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Integrates PRAPARE assessments, ICD-10 Z-codes, and area-level social vulnerability indicators directly into the clinical relationship graph.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {intelStage1Tab === 1 && (
              <motion.div
                key="intelStage1-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-indigo/10 text-guardian-indigo font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <BrainCircuit className="w-3.5 h-3.5" />
                    <span>02 / CLINICAL AI &amp; NLP ENGINE</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Extract clinical nuance from unstructured notes with <span className="text-guardian-indigo">verified evidence trails.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Up to 80% of critical healthcare documentation resides in unstructured physician progress notes, consult letters, and discharge summaries. Guardian’s clinical NLP engine extracts actionable suspecting insights while guarding against hallucination through contextual negation analysis.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-white border border-guardian-border-soft mb-6 shadow-2xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <FileSearch className="w-4 h-4 text-guardian-indigo" />
                      <span>Dual CMS-HCC &amp; HEDIS Suspecting</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Evaluates historical claims and clinical notes concurrently across CMS-HCC V24 and V28 models, surfacing potential uncaptured conditions and screening gaps for human review.
                    </p>
                  </div>

                  <Link
                    to="/platform/risk-adjustment"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-indigo hover:text-[#3730a3] transition-colors group"
                  >
                    <span>Explore Risk Adjustment in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <FileText className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Unstructured Document Parsing</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Parses C-CDA narratives, physician progress notes, and scanned PDF diagnostic reports using specialized medical terminology tokenizers.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <Search className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Contextual Negation Detection</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Identifies clinical qualifiers, family history references, and negative assertions (e.g., "patient denies chest pain") to eliminate false suspecting alerts.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Dual-Model CMS-HCC Suspecting</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Screens for prospective chronic condition risk flags under both CMS-HCC V24 and V28 models, ensuring complete documentation compliance during model transitions.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <FileSearch className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Sentence-Level Source Citations</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Attaches direct chart note text snippets, encounter dates, and page numbers to every suspecting recommendation for 100% auditable coder verification.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {intelStage1Tab === 2 && (
              <motion.div
                key="intelStage1-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-violet/10 text-guardian-violet font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>03 / PREDICTIVE RISK &amp; ANALYTICS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Identify emerging clinical risk before <span className="text-guardian-violet">acute escalation occurs.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Predictive risk models evaluate multi-year claims trends, recent ADT hospital notifications, and lab marker trajectories to stratify attributed populations into actionable risk tiers—allowing clinical teams to intervene proactively.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-guardian-surface border border-guardian-border-soft mb-6">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-guardian-violet" />
                      <span>Verified Risk Indicators</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Focuses on validated predictive indicators including 30-day post-discharge readmission probability, emergency department high-utilization patterns, and longitudinal RAF trajectory modeling.
                    </p>
                  </div>

                  <Link
                    to="/platform/risk-stratification"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-violet hover:text-[#6b21a8] transition-colors group"
                  >
                    <span>View Risk Stratification in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">30-Day Readmission Risk Indicators</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Evaluates post-discharge clinical markers, prior hospitalizations, and medication reconciliation gaps to identify patients benefiting from immediate TCM outreach.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">ED High-Utilizer Trend Identification</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Statistical models identify recurrent emergency department utilization patterns and ambulatory care-sensitive conditions to target care navigation resources.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Prospective RAF Score Trajectories</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Projects expected risk adjustment factor (RAF) changes over time based on historical condition recurrence and current clinical documentation completeness.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <Target className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Population Risk Tiering &amp; Registries</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Stratifies attributed beneficiary populations into High, Rising, Moderate, and Low Risk tiers, populating condition registries (CHF, COPD, Diabetes, CKD).
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* CAROUSEL STAGE 2: WORKFLOW DISPATCH & CLINICAL GOVERNANCE — Contains Modules: — - 04 / Automated Workflow Dispatch (#intelligent-workflows) — - 05 / Clinician Governance & Oversight (#human-in-the-loop) */}
      <section 
        id="intel-stage-2" 
        onMouseEnter={() => setIntelStage2Paused(true)}
        onMouseLeave={() => setIntelStage2Paused(false)}
        className="py-16 sm:py-24 bg-guardian-surface border-b border-guardian-border-soft scroll-mt-24 relative"
      >
        {/* Invisible anchor target points for header dropdown links */}
        <div id="intelligent-workflows" className="absolute top-0 left-0 -mt-24 pointer-events-none" />
        <div id="human-in-the-loop" className="absolute top-0 left-0 -mt-24 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Carousel Stage Header & Controller */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-10 pb-6 border-b border-guardian-border-soft">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-guardian-amber/10 text-guardian-amber font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-guardian-amber" />
                <span>INTELLIGENCE STAGE 02 • WORKFLOW DISPATCH &amp; CLINICIAN GOVERNANCE</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-guardian-dark">
                {intelStage2Tabs[intelStage2Tab].title}
              </h2>
            </div>

            {/* Stage Tabs & Slide Navigation */}
            <div className="flex items-center gap-2 sm:gap-3 flex-nowrap shrink-0 overflow-x-auto scrollbar-none max-w-full py-1">
              {/* 15-second Auto-Change Visual Indicator */}
              <div 
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-guardian-border-tint text-[11px] font-mono text-guardian-plum-muted shrink-0 whitespace-nowrap"
                title={intelStage2Paused ? "Auto-play paused on hover" : "Auto-advancing every 15s"}
              >
                <Clock className="w-3.5 h-3.5 text-guardian-amber" />
                <div className="w-12 h-1 bg-guardian-border-tint rounded-full overflow-hidden">
                  <motion.div
                    key={`intel2-${intelStage2Tab}-${intelStage2Paused}`}
                    initial={{ width: '0%' }}
                    animate={{ width: intelStage2Paused ? '0%' : '100%' }}
                    transition={{ duration: intelStage2Paused ? 0 : 15, ease: 'linear' }}
                    className="h-full bg-guardian-amber rounded-full"
                  />
                </div>
                <span>15s</span>
              </div>

              <div className="inline-flex items-center p-1 sm:p-1.5 rounded-2xl bg-white border border-guardian-border-tint gap-1 shadow-2xs shrink-0 whitespace-nowrap">
                {intelStage2Tabs.map((tab, idx) => (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setIntelStage2Tab(idx)}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap ${
                      intelStage2Tab === idx
                        ? 'bg-guardian-amber text-white shadow-xs'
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
                  onClick={() => setIntelStage2Tab((prev) => (prev > 0 ? prev - 1 : intelStage2Tabs.length - 1))}
                  aria-label="Previous capability"
                  className="w-8 h-8 rounded-xl bg-white border border-guardian-border-tint hover:border-guardian-amber text-guardian-plum hover:text-guardian-amber flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-guardian-plum-muted px-1 shrink-0">
                  {intelStage2Tab + 1}/{intelStage2Tabs.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIntelStage2Tab((prev) => (prev < intelStage2Tabs.length - 1 ? prev + 1 : 0))}
                  aria-label="Next capability"
                  className="w-8 h-8 rounded-xl bg-white border border-guardian-border-tint hover:border-guardian-amber text-guardian-plum hover:text-guardian-amber flex items-center justify-center transition-all shadow-2xs cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carousel Slide Content */}
          <AnimatePresence mode="wait">
            {intelStage2Tab === 0 && (
              <motion.div
                key="intelStage2-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-amber/10 text-guardian-amber font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <Workflow className="w-3.5 h-3.5" />
                    <span>04 / AUTOMATED WORKFLOW DISPATCH</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Translate analytics into automated, <span className="text-guardian-amber">role-based care team action.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Predictive insights are only valuable when delivered directly into clinical workflows. Guardian automatically routes prioritized tasks to care managers, navigators, and physicians based on configurable clinical protocols.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-white border border-guardian-border-soft mb-6 shadow-2xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-guardian-amber" />
                      <span>Evidence-Based Protocol Triggers</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Automated routing evaluates rules for Chronic Care Management (CCM), Transitional Care Management (TCM), and Remote Patient Monitoring (RPM) to trigger compliant care plans.
                    </p>
                  </div>

                  <Link
                    to="/platform/care-management"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-amber hover:text-[#9a3412] transition-colors group"
                  >
                    <span>Explore Care Management in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Bell className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Point-of-Care Gap Notifications</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Surfaces actionable HEDIS/MSSP care gap alerts directly in clinician EHR views during scheduled patient visits, enabling same-day clinical closure.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Workflow className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Role-Based Task Dispatch</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Automatically routes outreach tasks, post-discharge calls, and barrier resolutions directly into care manager and navigator work queues based on risk priority.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Zap className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Care Plan Protocol Automation</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Initiates standardized care plan templates and intervention schedules mapped to standardized clinical assessment instruments (e.g. PHQ-9, GAD-7, Morse Fall).
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <FileCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Closed-Loop Resolution Auditing</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Tracks clinical action completion through status changes (Pending, In Progress, Completed), updating patient longitudinal charts with closed-loop audit trails.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {intelStage2Tab === 1 && (
              <motion.div
                key="intelStage2-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-coral/10 text-guardian-amber font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>05 / CLINICIAN GOVERNANCE &amp; OVERSIGHT</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Keep licensed clinicians in complete control of <span className="text-guardian-amber">every clinical decision.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Guardian firmly rejects autonomous or black-box clinical decision-making. Every software suspecting finding and risk indicator is paired with verbatim clinical citations and presented in professional review cockpits where humans retain sole decision authority.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-guardian-surface border border-guardian-border-soft mb-6">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-guardian-amber" />
                      <span>Clinician Decision Authority</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Physicians, care managers, and certified risk coders review cited evidence side-by-side with one-click Accept, Modify, or Reject actions. No clinical chart is modified autonomously.
                    </p>
                  </div>

                  <Link
                    to="/platform/quality-care-gaps"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-amber hover:text-[#c2410c] transition-colors group"
                  >
                    <span>Explore Quality &amp; Care Gaps in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-coral/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Clinician Review Cockpit</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Dedicated review interfaces present suspecting findings side-by-side with original medical chart text, empowering clinicians to validate or dismiss insights rapidly.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-coral/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Eye className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Verifiable Evidence Citations</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Direct chart note snippets, lab values, and diagnostic dates accompany every insight, eliminating black-box opacity and establishing clinical trust.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-coral/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Lock className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Role-Based Access Control (RBAC)</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Granular permission matrices ensure care managers, certified risk coders, physicians, and compliance officers access only appropriate workflows and data sets.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-coral/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <FileCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Immutable Audit Logging</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Every clinician review action, acceptance, modification, and timestamp is permanently logged in audit trails prepared for health plan and CMS compliance reviews.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* SECTION 8: LIVE INTELLIGENCE PROOF (GENUINE SCREENSHOTS CAROUSEL) */}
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
                <span>LIVE INTELLIGENCE PROOF</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-2 leading-tight">
                Genuine platform interfaces <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">powering daily healthcare delivery.</span>
              </h2>
              <p className="text-sm text-guardian-plum leading-relaxed">
                Explore how Guardian’s intelligence suite renders clinical evidence directly into clinician workspaces through authentic, production-grade application modules:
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
                    key={`intel-proof-timer-${activeProofIdx}-${proofPaused}`}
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
                          to="/company?intent=demo#contact"
                          className="inline-flex items-center gap-2 text-xs font-bold text-guardian-purple hover:text-guardian-violet transition-colors"
                        >
                          <span>Request interactive demonstration</span>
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


      {/* SECTION 10: FINAL EXECUTIVE CTA */}
      <section id="contact" className="py-16 sm:py-24 bg-gradient-to-b from-white to-guardian-surface scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-guardian-dark via-[#2d1b54] to-guardian-navy text-white shadow-2xl relative overflow-hidden border border-white/10">
            
            {/* Ambient Lighting (Guardian Brand Palette - Zero Green) */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-guardian-purple/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-guardian-indigo/25 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-semibold tracking-wider uppercase mb-6">
                <BrainCircuit className="w-3.5 h-3.5 text-guardian-coral" />
                <span>UNLEASH CLINICAL INTELLIGENCE</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
                Turn complex healthcare records into <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">actionable clinical insight.</span>
              </h2>

              <p className="text-sm sm:text-base text-purple-100/90 mb-8 leading-relaxed font-normal">
                Discover how Guardian’s Clinical Knowledge Graph and AI engine transform disparate patient records into transparent, auditable decision support for your clinical and quality teams.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-guardian-purple text-white font-semibold text-xs sm:text-sm hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <span>Request an AI Demo</span>
                  <ArrowRight className="w-4 h-4 text-guardian-coral" />
                </Link>
                
                <Link
                  to="/data-integration"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300"
                >
                  <span>Explore Data Integration</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
