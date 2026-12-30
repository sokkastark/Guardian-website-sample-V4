import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAutoRotate } from '../hooks/useAutoRotate';
import { useHashScroll, useHashTab } from '../hooks/useHashNavigation';
import { 
  Sparkles, 
  FileText, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  HeartPulse,
  CheckCircle2, 
  TrendingUp, 
  Workflow, 
  Target, 
  Database, 
  Layers, 
  Building2, 
  MapPin, 
  Award, 
  BarChart3, 
  DollarSign, 
  Share2, 
  FileCheck, 
  Bell
} from 'lucide-react';
import CarouselStage from '../components/common/CarouselStage';
import ProofShowcase from '../components/common/ProofShowcase';
import { RibbonStepGrid } from '../components/common/RibbonStepCard';
import PictureImage from '../components/common/PictureImage';

const SOLUTIONS_ALIAS_MAP = {
  'aco-value-based-care': 'aco-vbc',
  'aco': 'aco-vbc',
  'health-plans': 'health-plans',
  'payers': 'health-plans',
  'cin-provider-organizations': 'cin-providers',
  'cin': 'cin-providers',
  'providers': 'cin-providers',
  'care-management-teams': 'care-teams',
  'care-management': 'care-teams',
  'care-teams': 'care-teams'
};

export default function SolutionsPage() {
  const [solStage1Paused, setSolStage1Paused] = useState(false);
  const [solStage2Paused, setSolStage2Paused] = useState(false);
  const [activeProofIdx, setActiveProofIdx] = useState(0);
  const [proofPaused, setProofPaused] = useState(false);

  const hash = useHashScroll({ aliasMap: SOLUTIONS_ALIAS_MAP });
  const [solStage1Tab, setSolStage1Tab] = useHashTab(hash, (raw) => {
    const id = SOLUTIONS_ALIAS_MAP[raw] || raw;
    if (id === 'aco-vbc') return 0;
    if (id === 'health-plans') return 1;
    return null;
  });
  const [solStage2Tab, setSolStage2Tab] = useHashTab(hash, (raw) => {
    const id = SOLUTIONS_ALIAS_MAP[raw] || raw;
    if (id === 'cin-providers') return 0;
    if (id === 'care-teams') return 1;
    return null;
  });

  useAutoRotate(solStage1Paused, 2, setSolStage1Tab, 15000, solStage1Tab);
  useAutoRotate(solStage2Paused, 2, setSolStage2Tab, 15000, solStage2Tab);
  useAutoRotate(proofPaused, 4, setActiveProofIdx, 15000, activeProofIdx);

  // 5-Step Value Continuum Pathway
  const progressionSteps = [
    { 
      num: '01', 
      label: 'CONNECT', 
      title: 'EHR & Claims Ingestion',
      desc: 'Bring data together across multi-EHRs, claims feeds, HIE connections, and pharmacy feeds.',
      ribbonBg: 'bg-guardian-purple',
      foldColor: '#5b21b6',
      numberColor: 'text-[#5b21b6]'
    },
    { 
      num: '02', 
      label: 'UNDERSTAND', 
      title: 'Longitudinal Context',
      desc: 'Synthesize raw feeds into longitudinal patient charts, risk stratification, and cohort registries.',
      ribbonBg: 'bg-guardian-indigo',
      foldColor: '#3730a3',
      numberColor: 'text-[#3730a3]'
    },
    { 
      num: '03', 
      label: 'PRIORITIZE', 
      title: 'Risk & Gap Identification',
      desc: 'Surface rising-risk beneficiaries, HEDIS care gaps, and prospective CMS-HCC suspecting opportunities.',
      ribbonBg: 'bg-guardian-violet',
      foldColor: '#6b21a8',
      numberColor: 'text-[#6b21a8]'
    },
    { 
      num: '04', 
      label: 'ACT', 
      title: 'Coordinated Workflows',
      desc: 'Equip multidisciplinary teams with automated task queues, care plans, and point-of-care alerts.',
      ribbonBg: 'bg-guardian-amber',
      foldColor: '#9a3412',
      numberColor: 'text-[#9a3412]'
    },
    { 
      num: '05', 
      label: 'MEASURE', 
      title: 'Clinical & Financial Impact',
      desc: 'Track quality measure improvements, PMPM expenditure trends, and shared savings benchmarks.',
      ribbonBg: 'bg-guardian-coral',
      foldColor: '#c2410c',
      numberColor: 'text-[#c2410c]'
    }
  ];

  // Interactive Live Proof Application Interfaces
  const uiShowcase = [
    {
      id: 'executive',
      title: 'Executive Population Suite',
      subtitle: 'Value-Based Contract & Attribution Cockpit',
      desc: 'Executive cockpit synthesizing attributed beneficiary panels, PMPM expenditure trends, CMS CCLF feeds, and risk performance across multiple value-based contracts.',
      image: '/images/appliction images/Main Platform Dashboard.png',
      badge: 'ACO & Executive View',
      highlights: ['Beneficiary Attribution', 'PMPM Cost Trajectory', 'Cross-Payer Scorecards']
    },
    {
      id: 'pophealth',
      title: 'Cohort Risk & Utilization',
      subtitle: 'Risk Stratification & Registry Builder',
      desc: 'Multi-variable population health stratification surfacing high-utilizer patient panels, acute admission trends, and condition registries across primary care sites.',
      image: '/images/appliction images/ui-pop-health-analytics.png',
      badge: 'Health Plan Analytics',
      highlights: ['30-Day Readmission Risk', 'ED High-Utilizer Tagging', 'Chronic Disease Registries']
    },
    {
      id: 'caremgmt',
      title: 'Care Management Cockpit',
      subtitle: 'Multidisciplinary Worklists & Protocols',
      desc: 'Dedicated care coordination interface with 150+ standardized assessment instruments, personalized care plan builder, and real-time ADT event notifications.',
      image: '/images/appliction images/ui-care-management.png',
      badge: 'Care Team Workspace',
      highlights: ['150+ Assessment Scales', 'Personal Care Plan Builder', 'ADT Trigger Routing']
    },
    {
      id: 'referrals',
      title: 'Specialist Referral Dispatch',
      subtitle: 'Provider Geo-Mapping & Closed-Loop Tracking',
      desc: 'Clinically Integrated Network (CIN) specialist search directory, in-network geo-mapping, Direct Secure Messaging (DSM) integration, and closed-loop consult status tracking.',
      image: '/images/appliction images/ui-referral-manager.png',
      badge: 'CIN Provider Directory',
      highlights: ['Network Geo-Mapping', 'DSM Electronic Dispatch', 'Closed-Loop Loop Closure']
    }
  ];

  // Stage 1 Tab metadata (ACO & Health Plans)
  const solStage1Tabs = [
    { id: 'aco-vbc', badge: '01 / ACO & Value-Based Care', title: 'ACO & Value-Based Care Organizations' },
    { id: 'health-plans', badge: '02 / Health Plans & Payers', title: 'Health Plans & Risk-Bearing Payers' },
  ];

  // Stage 2 Tab metadata (CIN & Care Teams)
  const solStage2Tabs = [
    { id: 'cin-providers', badge: '03 / CIN & Provider Orgs', title: 'Clinically Integrated Networks & Providers' },
    { id: 'care-teams', badge: '04 / Care Management Teams', title: 'Frontline Care Management Teams' },
  ];

  return (
    <div className="bg-white text-guardian-body min-h-screen">
      
      {/* SECTION 1: HERO (PANORAMIC CORPORATE HERO BANNER) */}
      <section className="relative w-full pt-24 sm:pt-32 lg:pt-40 pb-14 sm:pb-20 lg:pb-28 bg-guardian-navy text-white overflow-hidden border-b border-guardian-dark">
        
        {/* Full-Bleed Background Overlay */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <PictureImage 
            src="/images/who-we-serve-doctor.jpg" 
            alt="Healthcare professionals using Guardian platform solutions" 
            width={1376}
            height={768}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-guardian-navy/92 via-guardian-navy/80 to-guardian-navy/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-guardian-navy/85 via-transparent to-guardian-navy" />
          
          {/* Ambient Lighting Accents (Brand Palette: Purple, Indigo, Coral - Zero Green) */}
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[450px] bg-guardian-purple/25 blur-[140px] rounded-full" />
          <div className="absolute bottom-10 left-10 w-[500px] h-[350px] bg-guardian-indigo/20 blur-[130px] rounded-full" />
          <div className="absolute inset-0 ambient-grid opacity-20" />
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
                <Sparkles className="w-3.5 h-3.5 text-guardian-coral" />
                <span>GUARDIAN HEALTHCARE SOLUTIONS</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
                Built for the work healthcare organizations <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">need to get done.</span>
              </h1>

              <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed max-w-2xl mb-8 font-normal">
                Guardian brings connected healthcare data, clinical intelligence, specialized technology, and operational services together to empower health plans, ACOs, CINs, and care management teams to move from fragmented insight to synchronized action.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-guardian-purple hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0 group"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-guardian-coral" />
                </Link>

                <a
                  href="#continuum"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-xs sm:text-sm text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300 whitespace-nowrap shrink-0"
                >
                  <span>Explore Solution Areas</span>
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
                      <span className="text-[10px] text-purple-200 font-mono ml-2">guardian.solutions</span>
                    </div>
                    <span className="text-[9px] font-mono px-2.5 py-0.5 rounded bg-guardian-purple text-white border border-purple-300/50 font-bold">
                      Enterprise Suite
                    </span>
                  </div>

                  <div className="relative rounded-md overflow-hidden bg-white border border-guardian-border-soft shadow-md">
                    <PictureImage 
                      src="/images/appliction images/Main Platform Dashboard.png" 
                      alt="Guardian Population Health & Solutions Dashboard" 
                      width={2559}
                      height={1389}
                      decoding="async"
                      className="w-full h-auto object-contain filter brightness-[1.04] contrast-[1.02]"
                    />
                  </div>

                  <p className="text-[11px] text-purple-200/75 text-center mt-2 leading-relaxed italic">
                    *Illustrative sample demonstration data. Module records and metrics are for demonstration purposes only.
                  </p>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-purple-200 font-mono px-1 font-medium">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-guardian-coral" /> 4 Core Stakeholder Solutions
                    </span>
                    <span className="text-purple-300 font-bold">VBC & CIN Orchestration</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: THE HEALTHCARE REALITY & VALUE CONTINUUM (#continuum) */}
      <section id="continuum" className="py-16 sm:py-24 bg-guardian-surface border-b border-guardian-border-soft scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-guardian-purple/10 text-guardian-purple text-xs font-semibold tracking-wider uppercase mb-3 border border-guardian-purple/20 shadow-2xs">
              <Layers className="w-3.5 h-3.5 text-guardian-coral" />
              <span>THE HEALTHCARE REALITY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
              Healthcare has no shortage of data. The challenge is <span className="text-transparent bg-clip-text bg-gradient-to-r from-guardian-purple via-guardian-indigo to-guardian-coral">turning it into action.</span>
            </h2>
            <p className="text-base text-guardian-plum leading-relaxed">
              Healthcare teams manage risk, close care gaps, improve quality, coordinate care, and track financial performance—often across disconnected EHRs and manual spreadsheets. Guardian solutions bridge that gap with a connected 5-step pathway:
            </p>
          </div>

          {/* Infographic Connected 3D Folded Ribbon Pathway (Guardian Brand Palette) */}
          <div className="relative pt-2">
            <RibbonStepGrid steps={progressionSteps} />
          </div>


        </div>
      </section>

            {/* CAROUSEL STAGE 1: VALUE-BASED CONTRACTS & HEALTH PLANS — Contains Modules: — - 01 / ACO & Value-Based Care (#aco-vbc) — - 02 / Health Plans & Payers (#health-plans) */}
      <CarouselStage
        id="sol-stage-1"
        anchors={['aco-vbc', 'health-plans']}
        eyebrow="SOLUTIONS STAGE 01 • VALUE-BASED CARE & PAYERS"
        eyebrowIcon={Sparkles}
        tabs={solStage1Tabs}
        activeTab={solStage1Tab}
        onTabChange={setSolStage1Tab}
        isPaused={solStage1Paused}
        onPauseChange={setSolStage1Paused}
        accent="purple"
        surface="white"
        timerKeyPrefix="sol1"
        prevLabel="Previous solution"
        nextLabel="Next solution"
      >
            {solStage1Tab === 0 && (
              <motion.div
                key="solStage1-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-purple/10 text-guardian-purple font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>01 / ACO & VALUE-BASED CARE</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Maximize shared savings and risk performance across <span className="text-guardian-purple">value-based contracts.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Accountable Care Organizations face the dual pressure of controlling total cost of care while achieving stringent quality scores. Guardian consolidates CMS CCLF and BCDA feeds with clinical EHR records to give ACO leadership complete visibility into attributed panels, baseline expenditure trends, and medical loss ratios.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-guardian-surface border border-guardian-border-soft mb-6">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-guardian-purple" />
                      <span>Contract Financial Analytics</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Monitors Per Member Per Month (PMPM) and Per Member Per Year (PMPY) expenditure trends against benchmark targets to track financial performance across risk-bearing arrangements.
                    </p>
                  </div>

                  <Link
                    to="/platform/population-health"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-purple hover:text-[#5b21b6] transition-colors group"
                  >
                    <span>Explore Population Health in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Users className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">CCLF & BCDA Attribution Analytics</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Automated ingestion of CMS CCLF files and BCDA FHIR APIs for accurate beneficiary roster matching and primary care attribution across network practices.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">PMPM / PMPY Cost Tracking</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Continuous expenditure tracking across inpatient, outpatient, and pharmacy claims categories to identify cost drivers and shared savings opportunities.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Target className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">MSSP Quality Measure Management</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Continuous monitoring of Medicare Shared Savings Program (MSSP) quality metrics, screening gaps, and point-of-care clinician alerts during encounters.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-purple/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-purple flex items-center justify-center mb-3 shadow-2xs">
                        <Bell className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">High-Cost Utilization & ADT Alerts</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Real-time hospital admission, discharge, and transfer alerts paired with 30-day post-discharge transition tracking to curb preventable readmissions.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {solStage1Tab === 1 && (
              <motion.div
                key="solStage1-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-indigo/10 text-guardian-indigo font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>02 / HEALTH PLANS & PAYERS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Drive HEDIS Star ratings and compliant risk adjustment <span className="text-guardian-indigo">at scale.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Medicare Advantage and commercial health plans must coordinate quality closure with accurate, audit-ready clinical documentation. Guardian links plan claims feeds with clinical EHR notes to automate care gap surveillance, monitor Star Ratings, and support compliant CMS-HCC risk adjustment under V24 and V28 models.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-guardian-surface border border-guardian-border-soft mb-6 shadow-2xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-guardian-indigo" />
                      <span>Dual-Engine Suspecting & Quality</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Evaluates historical encounter records and clinical narrative notes across CMS-HCC V24 & V28 models, surfacing prospective recapture opportunities with verbatim source citations.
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
                    
                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">CMS Star Ratings & HEDIS Surveillance</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Year-round tracking of NCQA HEDIS quality measures and projected CMS Star Ratings performance across Medicare Advantage and commercial plan books.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Dual-Engine CMS-HCC V24 & V28 Models</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Calculates prospective RAF scores concurrently under legacy V24 and current V28 models, identifying documentation gaps with sentence-level citations.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Provider Network Scorecards</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Shares objective quality performance scorecards, open care gap rosters, and documentation accuracy indicators with contracted provider networks.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-guardian-surface border border-guardian-border-soft hover:border-guardian-indigo/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white border border-guardian-border-soft text-guardian-indigo flex items-center justify-center mb-3 shadow-2xs">
                        <Database className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Claims & Clinical Data Integration</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Ingests 837 claims, 835 remittances, pharmacy encounter files, and multi-EHR clinical feeds into a unified member database with Master Patient Indexing.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
      </CarouselStage>

      {/* CAROUSEL STAGE 2: CLINICALLY INTEGRATED NETWORKS & CARE TEAMS — Contains Modules: — - 03 / CIN & Provider Organizations (#cin-providers) — - 04 / Care Management Teams (#care-teams) */}
      <CarouselStage
        id="sol-stage-2"
        anchors={['cin-providers', 'care-teams']}
        eyebrow="SOLUTIONS STAGE 02 • PROVIDER NETWORKS & CARE TEAMS"
        eyebrowIcon={Sparkles}
        tabs={solStage2Tabs}
        activeTab={solStage2Tab}
        onTabChange={setSolStage2Tab}
        isPaused={solStage2Paused}
        onPauseChange={setSolStage2Paused}
        accent="violet"
        surface="soft"
        timerKeyPrefix="sol2"
        prevLabel="Previous solution"
        nextLabel="Next solution"
      >
            {solStage2Tab === 0 && (
              <motion.div
                key="solStage2-0"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-violet/10 text-guardian-violet font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>03 / CLINICALLY INTEGRATED NETWORKS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Enable clinical integration, specialist alignment, and <span className="text-guardian-violet">network retention.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Clinically Integrated Networks (CINs) bring independent and employed medical groups together to negotiate risk contracts and coordinate patient care. Guardian links heterogeneous EMR systems across participant sites, providing a unified Patient Master Chart and closed-loop specialist referral routing.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-white border border-guardian-border-soft mb-6 shadow-2xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-guardian-violet" />
                      <span>Closed-Loop Referral Coordination</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Enables primary care providers to locate in-network specialists by specialty and zip code, dispatch Direct Secure Messaging (DSM) referrals, and automatically file consult notes back to the chart.
                    </p>
                  </div>

                  <Link
                    to="/platform/referral-management"
                    className="inline-flex items-center gap-2 text-xs font-bold text-guardian-violet hover:text-[#6b21a8] transition-colors group"
                  >
                    <span>Explore Referral Management in Platform</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* 4 Capability Cards Grid */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <Database className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Multi-Practice EMR Connectivity</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Connects disparate ambulatory EMRs (Epic, Athena, eCW, NextGen) into a single network infrastructure while maintaining tenant isolation between practice sites.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Specialist Geo-Mapping Directory</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Interactive provider geo-mapping and taxonomy search enabling PCPs to locate in-network specialists filtered by clinical subspecialty, accepted insurances, and distance.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Direct Secure Messaging (DSM)</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Automated electronic referral creation via native Direct Secure Messaging addresses, attaching clinical summaries, progress notes, and lab PDFs.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-violet/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-violet flex items-center justify-center mb-3 shadow-2xs">
                        <FileCheck className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Closed-Loop Consult Tracking</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Real-time status tracking from order creation through specialist appointment completion, automatically filing consultation notes in Patient 360 to close loops.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {solStage2Tab === 1 && (
              <motion.div
                key="solStage2-1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Header Column */}
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-guardian-amber/10 text-guardian-amber font-mono text-xs font-bold uppercase tracking-wider mb-3">
                    <HeartPulse className="w-3.5 h-3.5" />
                    <span>04 / CARE MANAGEMENT TEAMS</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-guardian-dark tracking-tight mb-4 leading-tight">
                    Supercharge care team productivity, patient engagement, and <span className="text-guardian-amber">outreach.</span>
                  </h2>
                  <p className="text-sm sm:text-base text-guardian-plum leading-relaxed mb-6 font-normal">
                    Care managers and clinical navigators are the heartbeat of value-based healthcare delivery. Guardian eliminates manual spreadsheet tracking by centralizing real-time ADT event queues, validated assessment scales, and individualized care plans into a single interdisciplinary workspace.
                  </p>
                  
                  <div className="p-4 rounded-xl bg-white border border-guardian-border-soft mb-6 shadow-2xs">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-guardian-dark mb-2 flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-guardian-amber" />
                      <span>Program Protocol Automation</span>
                    </h4>
                    <p className="text-xs text-guardian-plum leading-relaxed">
                      Automated enrollment qualification and intervention scheduling supporting Chronic Care Management (CCM), Transitional Care Management (TCM), and Remote Patient Monitoring (RPM).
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
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Real-Time ADT Queue Prioritization</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Emergency and inpatient ADT alerts route unassigned attributed patients directly into clinical queues, prioritized dynamically by clinical risk tier.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">150+ Standardized Assessment Scales</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Extensive library of validated clinical, behavioral, and SDoH scales (e.g. PHQ-9, GAD-7, PRAPARE, Katz ADL) with automated longitudinal scoring.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <FileText className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Personal Care Plan Builder</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Interactive care plan construction supporting patient-centered measurable goals, barrier identification, intervention schedules, and progress tracking.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-guardian-border-soft hover:border-guardian-amber/40 hover:shadow-md transition-all">
                      <div className="w-9 h-9 rounded-xl bg-guardian-surface border border-guardian-border-soft text-guardian-amber flex items-center justify-center mb-3 shadow-2xs">
                        <Users className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-guardian-dark mb-1.5">Interdisciplinary Care Workspaces</h3>
                      <p className="text-xs text-guardian-plum leading-relaxed">
                        Shared workspaces connecting nurses, care coordinators, and account managers with role-based task delegation and multi-channel patient outreach logging.
                      </p>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
      </CarouselStage>

      {/* SECTION 7: LIVE SOLUTION PROOF (#proof) */}
      <ProofShowcase
        id="proof"
        eyebrow="LIVE APPLICATION PROOF"
        headingPrefix="Genuine platform interfaces"
        headingAccent="powering daily healthcare delivery."
        intro="Explore how Guardian’s solution modules deliver actionable insights directly into executive, analytic, clinical, and network workflows:"
        items={uiShowcase}
        activeIndex={activeProofIdx}
        onIndexChange={setActiveProofIdx}
        isPaused={proofPaused}
        onPauseChange={setProofPaused}
        timerKeyPrefix="proof-timer"
        ctaLabel="Request interactive demonstration"
        ctaTo="/company?intent=demo#contact"
        disclaimerAlign="right"
      />

      {/* SECTION 8: FINAL EXECUTIVE CTA (#contact) */}
      <section id="contact" className="py-16 sm:py-24 bg-gradient-to-b from-guardian-surface to-white scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-guardian-dark via-[#2d1b54] to-guardian-navy text-white shadow-2xl relative overflow-hidden border border-white/10">
            
            {/* Ambient Lighting (Guardian Brand Palette - Zero Green) */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-guardian-purple/30 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-guardian-indigo/25 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-semibold tracking-wider uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5 text-guardian-coral" />
                <span>TRANSFORM VBC OPERATIONS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight leading-tight">
                Turn complex healthcare data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-guardian-coral">decisive clinical action.</span>
              </h2>

              <p className="text-sm sm:text-base text-purple-100/90 mb-8 leading-relaxed font-normal">
                Discover how Guardian helps your health plan, ACO, CIN, or care management team connect disparate records, empower frontline providers, and deliver measurable performance outcomes.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/company?intent=demo#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-guardian-purple text-white font-semibold text-xs sm:text-sm hover:bg-guardian-purple-light shadow-[0_4px_25px_rgba(123,63,199,0.45)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <span>Request a Custom Demo</span>
                  <ArrowRight className="w-4 h-4 text-guardian-coral" />
                </Link>
                
                <Link
                  to="/platform"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold text-xs sm:text-sm hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300"
                >
                  <span>Explore the Platform</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
