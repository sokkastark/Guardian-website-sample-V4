import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import ErrorBoundary from './components/common/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const PlatformPage = lazy(() => import('./pages/PlatformPage'));
const IntelligencePage = lazy(() => import('./pages/IntelligencePage'));
const DataIntegrationOverviewPage = lazy(() => import('./pages/DataIntegrationOverviewPage'));
const CompanyOverviewPage = lazy(() => import('./pages/CompanyOverviewPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));

function RedirectToHash({ basePath, sectionId }) {
  const { search } = useLocation();
  return <Navigate to={`${basePath}${search || ''}#${sectionId}`} replace />;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="w-8 h-8 rounded-full border-2 border-guardian-purple/25 border-t-guardian-purple animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-guardian-body flex flex-col selection:bg-guardian-purple-soft selection:text-guardian-purple">
        <Header />

        <main className="flex-1">
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Canonical Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/platform" element={<PlatformPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/intelligence" element={<IntelligencePage />} />
                <Route path="/data-integration" element={<DataIntegrationOverviewPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/company" element={<CompanyOverviewPage />} />

                {/* Platform Section Redirects */}
                <Route path="/platform/population-health" element={<RedirectToHash basePath="/platform" sectionId="population-health" />} />
                <Route path="/platform/analytics" element={<RedirectToHash basePath="/platform" sectionId="analytics" />} />
                <Route path="/platform/patient-intelligence" element={<RedirectToHash basePath="/platform" sectionId="patient-360" />} />
                <Route path="/platform/patient-intelligence/patient-360" element={<RedirectToHash basePath="/platform" sectionId="patient-360" />} />
                <Route path="/platform/patient-360" element={<RedirectToHash basePath="/platform" sectionId="patient-360" />} />
                <Route path="/platform/risk-stratification" element={<RedirectToHash basePath="/platform" sectionId="risk-stratification" />} />
                <Route path="/platform/risk-adjustment" element={<RedirectToHash basePath="/platform" sectionId="risk-adjustment" />} />
                <Route path="/platform/quality-care-gaps" element={<RedirectToHash basePath="/platform" sectionId="quality-care-gaps" />} />
                <Route path="/platform/care-management" element={<RedirectToHash basePath="/platform" sectionId="care-management" />} />
                <Route path="/platform/transitions-of-care-adt" element={<RedirectToHash basePath="/platform" sectionId="transitions-of-care" />} />
                <Route path="/platform/referral-management" element={<RedirectToHash basePath="/platform" sectionId="referral-management" />} />
                <Route path="/platform/patient-engagement" element={<RedirectToHash basePath="/platform" sectionId="patient-engagement" />} />
                <Route path="/platform/telemedicine" element={<RedirectToHash basePath="/platform" sectionId="telemedicine" />} />

                {/* Solutions Section Redirects */}
                <Route path="/solutions/aco-value-based-care" element={<RedirectToHash basePath="/solutions" sectionId="aco-vbc" />} />
                <Route path="/solutions/health-plans" element={<RedirectToHash basePath="/solutions" sectionId="health-plans" />} />
                <Route path="/solutions/cin-provider-organizations" element={<RedirectToHash basePath="/solutions" sectionId="cin-providers" />} />
                <Route path="/solutions/care-management-teams" element={<RedirectToHash basePath="/solutions" sectionId="care-teams" />} />

                {/* Intelligence Section Redirects */}
                <Route path="/intelligence/clinical-knowledge-graph" element={<RedirectToHash basePath="/intelligence" sectionId="knowledge-graph" />} />
                <Route path="/intelligence/ai" element={<RedirectToHash basePath="/intelligence" sectionId="ai-nlp" />} />
                <Route path="/intelligence/predictive-intelligence" element={<RedirectToHash basePath="/intelligence" sectionId="predictive-intelligence" />} />
                <Route path="/intelligence/intelligent-workflows" element={<RedirectToHash basePath="/intelligence" sectionId="intelligent-workflows" />} />
                <Route path="/intelligence/human-in-the-loop" element={<RedirectToHash basePath="/intelligence" sectionId="human-in-the-loop" />} />

                {/* Data & Integration Section Redirects */}
                <Route path="/data-integration/clinical-integration" element={<RedirectToHash basePath="/data-integration" sectionId="clinical" />} />
                <Route path="/data-integration/claims-integration" element={<RedirectToHash basePath="/data-integration" sectionId="claims" />} />
                <Route path="/data-integration/hie-adt" element={<RedirectToHash basePath="/data-integration" sectionId="hie-adt" />} />
                <Route path="/data-integration/labs-pharmacy-other" element={<RedirectToHash basePath="/data-integration" sectionId="labs-pharmacy" />} />
                <Route path="/data-integration/data-foundation" element={<RedirectToHash basePath="/data-integration" sectionId="data-foundation" />} />
                <Route path="/data-integration/apis-mobile" element={<RedirectToHash basePath="/data-integration" sectionId="apis-mobile" />} />

                {/* Resources Section Redirects */}
                <Route path="/resources/insights" element={<RedirectToHash basePath="/resources" sectionId="insights" />} />
                <Route path="/resources/guides" element={<RedirectToHash basePath="/resources" sectionId="guides" />} />
                <Route path="/resources/case-studies" element={<RedirectToHash basePath="/resources" sectionId="expertise" />} />
                <Route path="/resources/webinars" element={<RedirectToHash basePath="/resources" sectionId="expertise" />} />
                <Route path="/resources/product-tours" element={<RedirectToHash basePath="/resources" sectionId="expertise" />} />
                <Route path="/resources/videos" element={<RedirectToHash basePath="/resources" sectionId="expertise" />} />

                {/* Company Section Redirects */}
                <Route path="/company/about" element={<RedirectToHash basePath="/company" sectionId="about" />} />
                <Route path="/company/approach" element={<RedirectToHash basePath="/company" sectionId="history" />} />
                <Route path="/company/history" element={<RedirectToHash basePath="/company" sectionId="history" />} />
                <Route path="/company/leadership" element={<RedirectToHash basePath="/company" sectionId="leadership" />} />
                <Route path="/company/security-trust" element={<RedirectToHash basePath="/company" sectionId="security" />} />
                <Route path="/company/careers" element={<RedirectToHash basePath="/company" sectionId="careers" />} />
                <Route path="/company/contact" element={<RedirectToHash basePath="/company" sectionId="contact" />} />

                {/* Legacy Route Aliases */}
                <Route path="/contact" element={<RedirectToHash basePath="/company" sectionId="contact" />} />
                <Route path="/solutions/analytics-intelligence" element={<Navigate to="/platform/analytics" replace />} />
                <Route path="/solutions/population-health" element={<Navigate to="/platform/population-health" replace />} />
                <Route path="/solutions/care-management" element={<Navigate to="/platform/care-management" replace />} />
                <Route path="/solutions/risk-adjustment" element={<Navigate to="/platform/risk-adjustment" replace />} />
                <Route path="/solutions/quality-performance" element={<Navigate to="/platform/quality-care-gaps" replace />} />
                <Route path="/solutions/patient-engagement" element={<Navigate to="/platform/patient-engagement" replace />} />
                <Route path="/platform/data-integration" element={<RedirectToHash basePath="/data-integration" sectionId="data-foundation" />} />
                <Route path="/platform/data-enrichment" element={<RedirectToHash basePath="/data-integration" sectionId="claims" />} />
                <Route path="/platform/information-services" element={<RedirectToHash basePath="/data-integration" sectionId="clinical" />} />
                <Route path="/who-we-serve" element={<Navigate to="/solutions" replace />} />
                <Route path="/who-we-serve/payers" element={<RedirectToHash basePath="/solutions" sectionId="health-plans" />} />
                <Route path="/who-we-serve/providers" element={<RedirectToHash basePath="/solutions" sectionId="cin-providers" />} />
                <Route path="/services" element={<RedirectToHash basePath="/solutions" sectionId="care-teams" />} />
                <Route path="/services/account-executives" element={<RedirectToHash basePath="/solutions" sectionId="care-teams" />} />
                <Route path="/services/risk-coders" element={<Navigate to="/platform/risk-adjustment" replace />} />
                <Route path="/services/care-managers" element={<RedirectToHash basePath="/solutions" sectionId="care-teams" />} />
                <Route path="/services/care-navigators" element={<RedirectToHash basePath="/solutions" sectionId="care-teams" />} />
                <Route path="/why-guardian" element={<Navigate to="/company" replace />} />
                <Route path="/why-guardian/about" element={<RedirectToHash basePath="/company" sectionId="about" />} />
                <Route path="/why-guardian/our-story" element={<RedirectToHash basePath="/company" sectionId="history" />} />
                <Route path="/why-guardian/healthcare-expertise" element={<RedirectToHash basePath="/company" sectionId="about" />} />
                <Route path="/why-guardian/leadership" element={<RedirectToHash basePath="/company" sectionId="leadership" />} />
                <Route path="/why-guardian/certifications-trust" element={<RedirectToHash basePath="/company" sectionId="security" />} />
                <Route path="/careers" element={<RedirectToHash basePath="/company" sectionId="careers" />} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
