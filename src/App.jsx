import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import NotFound from './pages/NotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import FacebookAdLanding from './pages/FacebookAdLanding';
import Newsletter from './pages/Newsletter';
import Speaking from './pages/Speaking';
import Training from './pages/Training';
import About from './pages/About';
import Membership from './pages/Membership';
import AdLanding, { AD_PAGES } from './pages/AdLanding';
import Workshops from './pages/Workshops';
import WorkshopTeamTraining from './pages/WorkshopTeamTraining';
import WorkshopDashboard from './pages/WorkshopDashboard';
import UseCases from './pages/UseCases';
import UseCaseArticle from './pages/UseCaseArticle';
import UseCaseToolCategory from './pages/UseCaseToolCategory';
import UseCaseTaskCategory from './pages/UseCaseTaskCategory';
import UseCaseRentRollCleanup from './pages/UseCaseRentRollCleanup';
import UseCaseClaudeExcelProforma from './pages/UseCaseClaudeExcelProforma';
import UseCaseLeaseAbstraction from './pages/UseCaseLeaseAbstraction';
import UseCasePropertyManagementGrokBot from './pages/UseCasePropertyManagementGrokBot';
import UseCaseUnderwritingModelReview from './pages/UseCaseUnderwritingModelReview';
import UseCaseDueDiligencePackage from './pages/UseCaseDueDiligencePackage';
import UseCaseMultifamilyUnderwritingCowork from './pages/UseCaseMultifamilyUnderwritingCowork';
import UseCaseSpreadsheetErrorCheck from './pages/UseCaseSpreadsheetErrorCheck';
import UseCaseChiefOfStaffBrokerage from './pages/UseCaseChiefOfStaffBrokerage';
import UseCaseOffMarketDealSourcing from './pages/UseCaseOffMarketDealSourcing';
import UseCaseToolClaude from './pages/UseCaseToolClaude';
import UseCaseToolChatgpt from './pages/UseCaseToolChatgpt';
import UseCaseToolGrokBot from './pages/UseCaseToolGrokBot';
import UseCaseToolExcel from './pages/UseCaseToolExcel';
import UseCaseToolManus from './pages/UseCaseToolManus';
import UseCaseTaskUnderwriting from './pages/UseCaseTaskUnderwriting';
import UseCaseTaskLeasing from './pages/UseCaseTaskLeasing';
import UseCaseTaskPropertyManagement from './pages/UseCaseTaskPropertyManagement';
import UseCaseTaskRentRolls from './pages/UseCaseTaskRentRolls';
import UseCaseTaskDueDiligence from './pages/UseCaseTaskDueDiligence';
import UseCaseTaskBrokerage from './pages/UseCaseTaskBrokerage';
import UseCaseTaskDealSourcing from './pages/UseCaseTaskDealSourcing';
import UseCaseCommercialLeaseReview from './pages/UseCaseCommercialLeaseReview';
import UseCaseZillowLeaseGrokBot from './pages/UseCaseZillowLeaseGrokBot';
import UseCaseDealAnalyzerClaudeCode from './pages/UseCaseDealAnalyzerClaudeCode';
import UseCaseMetaMuseDealSourcing from './pages/UseCaseMetaMuseDealSourcing';
import UseCaseOfferingMemorandumReview from './pages/UseCaseOfferingMemorandumReview';
import UseCaseLateRentNotice from './pages/UseCaseLateRentNotice';
import UseCaseOwnerStatementReport from './pages/UseCaseOwnerStatementReport';
import UseCasePropertyManagementAutomation from './pages/UseCasePropertyManagementAutomation';
import UseCasePropertyManagementFees from './pages/UseCasePropertyManagementFees';
import UseCasePropertyManagementReporting from './pages/UseCasePropertyManagementReporting';
import UseCaseMultifamilyAcquisitions from './pages/UseCaseMultifamilyAcquisitions';
import UseCaseAICommercialRealEstateBrokers from './pages/UseCaseAICommercialRealEstateBrokers';
import UseCaseLeaseRenewalWorkflow from './pages/UseCaseLeaseRenewalWorkflow';
import UseCaseAiMarketResearchPodcasts from './pages/UseCaseAiMarketResearchPodcasts';
import UseCaseCamReconciliationCowork from './pages/UseCaseCamReconciliationCowork';
import UseCaseGrokBotRealEstateInvestors from './pages/UseCaseGrokBotRealEstateInvestors';
import UseCaseZoningAnalysisChatgpt from './pages/UseCaseZoningAnalysisChatgpt';
import UseCaseMcpsForCommercialRealEstate from './pages/UseCaseMcpsForCommercialRealEstate';
import UseCaseBuildiumApiClaudePropertyManagement from './pages/UseCaseBuildiumApiClaudePropertyManagement';
import UseCaseInvoiceProcessingAutomationCreYardi from './pages/UseCaseInvoiceProcessingAutomationCreYardi';
import UseCaseClaudeSkillsCommercialRealEstateDealAnalyzer from './pages/UseCaseClaudeSkillsCommercialRealEstateDealAnalyzer';
import UseCaseHowToCreateAClaudeSkillForTeams from './pages/UseCaseHowToCreateAClaudeSkillForTeams';
import UseCaseClaudeExcelSkillUnderwritingRules from './pages/UseCaseClaudeExcelSkillUnderwritingRules';
import UseCase1passwordForAgentsAiLoginCre from './pages/UseCase1passwordForAgentsAiLoginCre';
import UseCaseClaudeCodeTipsAndTricksCreBuilders from './pages/UseCaseClaudeCodeTipsAndTricksCreBuilders';
import UseCaseCommercialRealEstateDueDiligenceChecklistClaudeSkill from './pages/UseCaseCommercialRealEstateDueDiligenceChecklistClaudeSkill';
import UseCaseClaudeEffortLevelTestPrompt from './pages/UseCaseClaudeEffortLevelTestPrompt';
import UseCaseHowToInstallClaudeSkillsCreLibrary from './pages/UseCaseHowToInstallClaudeSkillsCreLibrary';
import UseCaseTenantMarketSurveyChatgptMapbox from './pages/UseCaseTenantMarketSurveyChatgptMapbox';
import UseCaseLpReportingInvestorUpdateClaudeSkill from './pages/UseCaseLpReportingInvestorUpdateClaudeSkill';
import UseCaseDueDiligenceRequestListClaudeCode from './pages/UseCaseDueDiligenceRequestListClaudeCode';
import UseCaseHowToFindTaxDelinquentPropertiesCodeViolations from './pages/UseCaseHowToFindTaxDelinquentPropertiesCodeViolations';
import UseCaseAiForFinancialAnalysisPinCheck from './pages/UseCaseAiForFinancialAnalysisPinCheck';
import UseCaseRetailerMapClaudeCoworkSkill from './pages/UseCaseRetailerMapClaudeCoworkSkill';
import UseCaseMultipleAiToolsClaudeCodeNotebooklmManus from './pages/UseCaseMultipleAiToolsClaudeCodeNotebooklmManus';
import UseCaseClaudeDesignSystemCreInvestorDecks from './pages/UseCaseClaudeDesignSystemCreInvestorDecks';
import UseCaseRelayAppAlternativeEmailLeadsToCrm from './pages/UseCaseRelayAppAlternativeEmailLeadsToCrm';
import UseCaseClaudeMcpConnectorsLinkedinLeadListApifyApollo from './pages/UseCaseClaudeMcpConnectorsLinkedinLeadListApifyApollo';
import UseCaseCommercialRealEstateProspectingClaudeCowork from './pages/UseCaseCommercialRealEstateProspectingClaudeCowork';
import UseCaseClaudeWritingStyleVoiceMd from './pages/UseCaseClaudeWritingStyleVoiceMd';
import UseCaseAiAgentVsWorkflowClaudeSkillsCre from './pages/UseCaseAiAgentVsWorkflowClaudeSkillsCre';
import UseCaseAiAgentsForRealEstateExplained from './pages/UseCaseAiAgentsForRealEstateExplained';
import UseCaseAiPromptFrameworkCommercialRealEstate from './pages/UseCaseAiPromptFrameworkCommercialRealEstate';
import UseCaseAiInCommercialRealEstateLiveWorkshop from './pages/UseCaseAiInCommercialRealEstateLiveWorkshop';
import UseCaseHowToFindOutWhoOwnsACommercialProperty from './pages/UseCaseHowToFindOutWhoOwnsACommercialProperty';
import UseCaseAiTrainingForEmployeesCreProfessionals from './pages/UseCaseAiTrainingForEmployeesCreProfessionals';
import UseCaseHowToSetUpClaudeCoworkClaudeMd from './pages/UseCaseHowToSetUpClaudeCoworkClaudeMd';
import UseCaseClaudeChatVsCoworkVsClaudeCodeCre from './pages/UseCaseClaudeChatVsCoworkVsClaudeCodeCre';
import UseCaseOverRelianceOnAiCreUnderwriting from './pages/UseCaseOverRelianceOnAiCreUnderwriting';
import UseCaseAiGovernanceFrameworkCommercialRealEstate from './pages/UseCaseAiGovernanceFrameworkCommercialRealEstate';
import UseCaseHowToUseClaudeDesignCreDecks from './pages/UseCaseHowToUseClaudeDesignCreDecks';
import UseCaseChatgptFreeVsPaidCreFirms from './pages/UseCaseChatgptFreeVsPaidCreFirms';
import UseCaseAnnualRecertificationPacketsChatgptLocalHtmlGenerator from './pages/UseCaseAnnualRecertificationPacketsChatgptLocalHtmlGenerator';
import UseCaseMonteCarloSimulationRealEstateDealClaude from './pages/UseCaseMonteCarloSimulationRealEstateDealClaude';
import UseCaseT12RealEstateClaudeOmCrossChecks from './pages/UseCaseT12RealEstateClaudeOmCrossChecks';
import UseCaseMotivatedSellerLeadsApartmentBuildingsClaude from './pages/UseCaseMotivatedSellerLeadsApartmentBuildingsClaude';
import UseCaseRealEstateMarketingAutomationGrokBot from './pages/UseCaseRealEstateMarketingAutomationGrokBot';
import UseCaseMusePropertyManagement from './pages/UseCaseMusePropertyManagement';
import UseCaseHowToShowUpInChatgptAiSearchCreBrokers from './pages/UseCaseHowToShowUpInChatgptAiSearchCreBrokers';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AdminGuard = ({ children }) => {
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const needsLogin = !isLoadingAuth && !isAuthenticated;
  useEffect(() => {
    if (needsLogin) navigateToLogin();
  }, [needsLogin]);
  if (isLoadingAuth || needsLogin) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }
  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  return children;
};

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/FacebookAdLanding" element={<FacebookAdLanding />} />
      <Route path="/Newsletter" element={<Newsletter />} />
      <Route path="/speaking" element={
        <LayoutWrapper currentPageName="Speaking">
          <Speaking />
        </LayoutWrapper>
      } />
      <Route path="/training" element={
        <LayoutWrapper currentPageName="Training">
          <Training />
        </LayoutWrapper>
      } />
      <Route path="/membership" element={
        <LayoutWrapper currentPageName="Membership">
          <Membership />
        </LayoutWrapper>
      } />
      {Object.keys(AD_PAGES).map((path) => (
        <Route key={path} path={path} element={
          <LayoutWrapper currentPageName="AdLanding">
            <AdLanding path={path} />
          </LayoutWrapper>
        } />
      ))}
      <Route path="/about" element={
        <LayoutWrapper currentPageName="About">
          <About />
        </LayoutWrapper>
      } />
      <Route path="/Workshops" element={
        <LayoutWrapper currentPageName="Workshops">
          <Workshops />
        </LayoutWrapper>
      } />
      <Route path="/workshops/team-training" element={
        <LayoutWrapper currentPageName="WorkshopTeamTraining">
          <WorkshopTeamTraining />
        </LayoutWrapper>
      } />
      <Route path="/WorkshopDashboard" element={
        <LayoutWrapper currentPageName="WorkshopDashboard">
          <WorkshopDashboard />
        </LayoutWrapper>
      } />
      <Route path="/use-cases" element={
        <LayoutWrapper currentPageName="UseCases">
          <UseCases />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/claude" element={
        <LayoutWrapper currentPageName="UseCaseToolClaude">
          <UseCaseToolClaude />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/chatgpt" element={
        <LayoutWrapper currentPageName="UseCaseToolChatgpt">
          <UseCaseToolChatgpt />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/grok-bot" element={
        <LayoutWrapper currentPageName="UseCaseToolGrokBot">
          <UseCaseToolGrokBot />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/excel" element={
        <LayoutWrapper currentPageName="UseCaseToolExcel">
          <UseCaseToolExcel />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/manus" element={
        <LayoutWrapper currentPageName="UseCaseToolManus">
          <UseCaseToolManus />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tool/:tool" element={
        <LayoutWrapper currentPageName="UseCaseToolCategory">
          <UseCaseToolCategory />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/underwriting" element={
        <LayoutWrapper currentPageName="UseCaseTaskUnderwriting">
          <UseCaseTaskUnderwriting />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/leasing" element={
        <LayoutWrapper currentPageName="UseCaseTaskLeasing">
          <UseCaseTaskLeasing />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/property-management" element={
        <LayoutWrapper currentPageName="UseCaseTaskPropertyManagement">
          <UseCaseTaskPropertyManagement />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/rent-rolls" element={
        <LayoutWrapper currentPageName="UseCaseTaskRentRolls">
          <UseCaseTaskRentRolls />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/due-diligence" element={
        <LayoutWrapper currentPageName="UseCaseTaskDueDiligence">
          <UseCaseTaskDueDiligence />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/brokerage" element={
        <LayoutWrapper currentPageName="UseCaseTaskBrokerage">
          <UseCaseTaskBrokerage />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/deal-sourcing" element={
        <LayoutWrapper currentPageName="UseCaseTaskDealSourcing">
          <UseCaseTaskDealSourcing />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/task/:task" element={
        <LayoutWrapper currentPageName="UseCaseTaskCategory">
          <UseCaseTaskCategory />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-rent-roll-cleanup-prompt" element={
        <LayoutWrapper currentPageName="UseCaseRentRollCleanup">
          <UseCaseRentRollCleanup />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-for-excel-real-estate-proforma" element={
        <LayoutWrapper currentPageName="UseCaseClaudeExcelProforma">
          <UseCaseClaudeExcelProforma />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-lease-abstraction-claude-chatgpt-template" element={
        <LayoutWrapper currentPageName="UseCaseLeaseAbstraction">
          <UseCaseLeaseAbstraction />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-for-property-management-grok-bot-staff" element={
        <LayoutWrapper currentPageName="UseCasePropertyManagementGrokBot">
          <UseCasePropertyManagementGrokBot />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/real-estate-underwriting-model-review-claude-chatgpt" element={
        <LayoutWrapper currentPageName="UseCaseUnderwritingModelReview">
          <UseCaseUnderwritingModelReview />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/real-estate-due-diligence-package-grok-bot" element={
        <LayoutWrapper currentPageName="UseCaseDueDiligencePackage">
          <UseCaseDueDiligencePackage />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/multifamily-underwriting-claude-cowork" element={
        <LayoutWrapper currentPageName="UseCaseMultifamilyUnderwritingCowork">
          <UseCaseMultifamilyUnderwritingCowork />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-spreadsheet-analysis-error-check-real-estate" element={
        <LayoutWrapper currentPageName="UseCaseSpreadsheetErrorCheck">
          <UseCaseSpreadsheetErrorCheck />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-chief-of-staff-cre-brokerage-claude" element={
        <LayoutWrapper currentPageName="UseCaseChiefOfStaffBrokerage">
          <UseCaseChiefOfStaffBrokerage />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/off-market-commercial-real-estate-ai-deal-sourcing" element={
        <LayoutWrapper currentPageName="UseCaseOffMarketDealSourcing">
          <UseCaseOffMarketDealSourcing />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/commercial-lease-review-ai-landlord-side" element={
        <LayoutWrapper currentPageName="UseCaseCommercialLeaseReview">
          <UseCaseCommercialLeaseReview />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/zillow-lease-agreement-grok-bot" element={
        <LayoutWrapper currentPageName="UseCaseZillowLeaseGrokBot">
          <UseCaseZillowLeaseGrokBot />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/real-estate-deal-analyzer-claude-code" element={
        <LayoutWrapper currentPageName="UseCaseDealAnalyzerClaudeCode">
          <UseCaseDealAnalyzerClaudeCode />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/meta-muse-commercial-real-estate-deal-sourcing" element={
        <LayoutWrapper currentPageName="UseCaseMetaMuseDealSourcing">
          <UseCaseMetaMuseDealSourcing />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/offering-memorandum-review-two-claude-agents" element={
        <LayoutWrapper currentPageName="UseCaseOfferingMemorandumReview">
          <UseCaseOfferingMemorandumReview />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/late-rent-notice-ai-prompt" element={
        <LayoutWrapper currentPageName="UseCaseLateRentNotice">
          <UseCaseLateRentNotice />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/owner-statement-owner-report-claude-skill" element={
        <LayoutWrapper currentPageName="UseCaseOwnerStatementReport">
          <UseCaseOwnerStatementReport />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/property-management-automation-n8n-claude-maintenance" element={
        <LayoutWrapper currentPageName="UseCasePropertyManagementAutomation">
          <UseCasePropertyManagementAutomation />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/property-management-fees-audit-grok-bot" element={
        <LayoutWrapper currentPageName="UseCasePropertyManagementFees">
          <UseCasePropertyManagementFees />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/property-management-reporting-email-dashboard-claude" element={
        <LayoutWrapper currentPageName="UseCasePropertyManagementReporting">
          <UseCasePropertyManagementReporting />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/multifamily-acquisitions-grok-bot-knowledge-base" element={
        <LayoutWrapper currentPageName="UseCaseMultifamilyAcquisitions">
          <UseCaseMultifamilyAcquisitions />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-for-commercial-real-estate-brokers-grok-bot-admin" element={
        <LayoutWrapper currentPageName="UseCaseAICommercialRealEstateBrokers">
          <UseCaseAICommercialRealEstateBrokers />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/lease-renewal-workflow-ai-one-word-reply" element={
        <LayoutWrapper currentPageName="UseCaseLeaseRenewalWorkflow">
          <UseCaseLeaseRenewalWorkflow />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-market-research-claude-500-podcasts" element={
        <LayoutWrapper currentPageName="UseCaseAiMarketResearchPodcasts">
          <UseCaseAiMarketResearchPodcasts />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/cam-reconciliation-claude-cowork" element={
        <LayoutWrapper currentPageName="UseCaseCamReconciliationCowork">
          <UseCaseCamReconciliationCowork />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/grok-bot-for-real-estate-investors" element={
        <LayoutWrapper currentPageName="UseCaseGrokBotRealEstateInvestors">
          <UseCaseGrokBotRealEstateInvestors />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/zoning-analysis-chatgpt-code-library" element={
        <LayoutWrapper currentPageName="UseCaseZoningAnalysisChatgpt">
          <UseCaseZoningAnalysisChatgpt />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/mcps-for-commercial-real-estate" element={
        <LayoutWrapper currentPageName="UseCaseMcpsForCommercialRealEstate">
          <UseCaseMcpsForCommercialRealEstate />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/buildium-api-claude-property-management" element={
        <LayoutWrapper currentPageName="UseCaseBuildiumApiClaudePropertyManagement">
          <UseCaseBuildiumApiClaudePropertyManagement />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/invoice-processing-automation-cre-yardi" element={
        <LayoutWrapper currentPageName="UseCaseInvoiceProcessingAutomationCreYardi">
          <UseCaseInvoiceProcessingAutomationCreYardi />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-skills-commercial-real-estate-deal-analyzer" element={
        <LayoutWrapper currentPageName="UseCaseClaudeSkillsCommercialRealEstateDealAnalyzer">
          <UseCaseClaudeSkillsCommercialRealEstateDealAnalyzer />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-create-a-claude-skill-for-teams" element={
        <LayoutWrapper currentPageName="UseCaseHowToCreateAClaudeSkillForTeams">
          <UseCaseHowToCreateAClaudeSkillForTeams />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-excel-skill-underwriting-rules" element={
        <LayoutWrapper currentPageName="UseCaseClaudeExcelSkillUnderwritingRules">
          <UseCaseClaudeExcelSkillUnderwritingRules />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/1password-for-agents-ai-login-cre" element={
        <LayoutWrapper currentPageName="UseCase1passwordForAgentsAiLoginCre">
          <UseCase1passwordForAgentsAiLoginCre />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-code-tips-and-tricks-cre-builders" element={
        <LayoutWrapper currentPageName="UseCaseClaudeCodeTipsAndTricksCreBuilders">
          <UseCaseClaudeCodeTipsAndTricksCreBuilders />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/commercial-real-estate-due-diligence-checklist-claude-skill" element={
        <LayoutWrapper currentPageName="UseCaseCommercialRealEstateDueDiligenceChecklistClaudeSkill">
          <UseCaseCommercialRealEstateDueDiligenceChecklistClaudeSkill />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-effort-level-test-prompt" element={
        <LayoutWrapper currentPageName="UseCaseClaudeEffortLevelTestPrompt">
          <UseCaseClaudeEffortLevelTestPrompt />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-install-claude-skills-cre-library" element={
        <LayoutWrapper currentPageName="UseCaseHowToInstallClaudeSkillsCreLibrary">
          <UseCaseHowToInstallClaudeSkillsCreLibrary />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/tenant-market-survey-chatgpt-mapbox" element={
        <LayoutWrapper currentPageName="UseCaseTenantMarketSurveyChatgptMapbox">
          <UseCaseTenantMarketSurveyChatgptMapbox />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/lp-reporting-investor-update-claude-skill" element={
        <LayoutWrapper currentPageName="UseCaseLpReportingInvestorUpdateClaudeSkill">
          <UseCaseLpReportingInvestorUpdateClaudeSkill />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/due-diligence-request-list-claude-code" element={
        <LayoutWrapper currentPageName="UseCaseDueDiligenceRequestListClaudeCode">
          <UseCaseDueDiligenceRequestListClaudeCode />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-find-tax-delinquent-properties-code-violations" element={
        <LayoutWrapper currentPageName="UseCaseHowToFindTaxDelinquentPropertiesCodeViolations">
          <UseCaseHowToFindTaxDelinquentPropertiesCodeViolations />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-for-financial-analysis-pin-check" element={
        <LayoutWrapper currentPageName="UseCaseAiForFinancialAnalysisPinCheck">
          <UseCaseAiForFinancialAnalysisPinCheck />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/retailer-map-claude-cowork-skill" element={
        <LayoutWrapper currentPageName="UseCaseRetailerMapClaudeCoworkSkill">
          <UseCaseRetailerMapClaudeCoworkSkill />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/multiple-ai-tools-claude-code-notebooklm-manus" element={
        <LayoutWrapper currentPageName="UseCaseMultipleAiToolsClaudeCodeNotebooklmManus">
          <UseCaseMultipleAiToolsClaudeCodeNotebooklmManus />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-design-system-cre-investor-decks" element={
        <LayoutWrapper currentPageName="UseCaseClaudeDesignSystemCreInvestorDecks">
          <UseCaseClaudeDesignSystemCreInvestorDecks />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/relay-app-alternative-email-leads-to-crm" element={
        <LayoutWrapper currentPageName="UseCaseRelayAppAlternativeEmailLeadsToCrm">
          <UseCaseRelayAppAlternativeEmailLeadsToCrm />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-mcp-connectors-linkedin-lead-list-apify-apollo" element={
        <LayoutWrapper currentPageName="UseCaseClaudeMcpConnectorsLinkedinLeadListApifyApollo">
          <UseCaseClaudeMcpConnectorsLinkedinLeadListApifyApollo />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/commercial-real-estate-prospecting-claude-cowork" element={
        <LayoutWrapper currentPageName="UseCaseCommercialRealEstateProspectingClaudeCowork">
          <UseCaseCommercialRealEstateProspectingClaudeCowork />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-writing-style-voice-md" element={
        <LayoutWrapper currentPageName="UseCaseClaudeWritingStyleVoiceMd">
          <UseCaseClaudeWritingStyleVoiceMd />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-agent-vs-workflow-claude-skills-cre" element={
        <LayoutWrapper currentPageName="UseCaseAiAgentVsWorkflowClaudeSkillsCre">
          <UseCaseAiAgentVsWorkflowClaudeSkillsCre />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-agents-for-real-estate-explained" element={
        <LayoutWrapper currentPageName="UseCaseAiAgentsForRealEstateExplained">
          <UseCaseAiAgentsForRealEstateExplained />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-prompt-framework-commercial-real-estate" element={
        <LayoutWrapper currentPageName="UseCaseAiPromptFrameworkCommercialRealEstate">
          <UseCaseAiPromptFrameworkCommercialRealEstate />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-in-commercial-real-estate-live-workshop" element={
        <LayoutWrapper currentPageName="UseCaseAiInCommercialRealEstateLiveWorkshop">
          <UseCaseAiInCommercialRealEstateLiveWorkshop />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-find-out-who-owns-a-commercial-property" element={
        <LayoutWrapper currentPageName="UseCaseHowToFindOutWhoOwnsACommercialProperty">
          <UseCaseHowToFindOutWhoOwnsACommercialProperty />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-training-for-employees-cre-professionals" element={
        <LayoutWrapper currentPageName="UseCaseAiTrainingForEmployeesCreProfessionals">
          <UseCaseAiTrainingForEmployeesCreProfessionals />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-set-up-claude-cowork-claude-md" element={
        <LayoutWrapper currentPageName="UseCaseHowToSetUpClaudeCoworkClaudeMd">
          <UseCaseHowToSetUpClaudeCoworkClaudeMd />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/claude-chat-vs-cowork-vs-claude-code-cre" element={
        <LayoutWrapper currentPageName="UseCaseClaudeChatVsCoworkVsClaudeCodeCre">
          <UseCaseClaudeChatVsCoworkVsClaudeCodeCre />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/over-reliance-on-ai-cre-underwriting" element={
        <LayoutWrapper currentPageName="UseCaseOverRelianceOnAiCreUnderwriting">
          <UseCaseOverRelianceOnAiCreUnderwriting />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/ai-governance-framework-commercial-real-estate" element={
        <LayoutWrapper currentPageName="UseCaseAiGovernanceFrameworkCommercialRealEstate">
          <UseCaseAiGovernanceFrameworkCommercialRealEstate />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-use-claude-design-cre-decks" element={
        <LayoutWrapper currentPageName="UseCaseHowToUseClaudeDesignCreDecks">
          <UseCaseHowToUseClaudeDesignCreDecks />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/chatgpt-free-vs-paid-cre-firms" element={
        <LayoutWrapper currentPageName="UseCaseChatgptFreeVsPaidCreFirms">
          <UseCaseChatgptFreeVsPaidCreFirms />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/annual-recertification-packets-chatgpt-local-html-generator" element={
        <LayoutWrapper currentPageName="UseCaseAnnualRecertificationPacketsChatgptLocalHtmlGenerator">
          <UseCaseAnnualRecertificationPacketsChatgptLocalHtmlGenerator />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/monte-carlo-simulation-real-estate-deal-claude" element={
        <LayoutWrapper currentPageName="UseCaseMonteCarloSimulationRealEstateDealClaude">
          <UseCaseMonteCarloSimulationRealEstateDealClaude />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/t12-real-estate-claude-om-cross-checks" element={
        <LayoutWrapper currentPageName="UseCaseT12RealEstateClaudeOmCrossChecks">
          <UseCaseT12RealEstateClaudeOmCrossChecks />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/motivated-seller-leads-apartment-buildings-claude" element={
        <LayoutWrapper currentPageName="UseCaseMotivatedSellerLeadsApartmentBuildingsClaude">
          <UseCaseMotivatedSellerLeadsApartmentBuildingsClaude />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/real-estate-marketing-automation-grok-bot" element={
        <LayoutWrapper currentPageName="UseCaseRealEstateMarketingAutomationGrokBot">
          <UseCaseRealEstateMarketingAutomationGrokBot />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/how-to-show-up-in-chatgpt-ai-search-cre-brokers" element={
        <LayoutWrapper currentPageName="UseCaseHowToShowUpInChatgptAiSearchCreBrokers">
          <UseCaseHowToShowUpInChatgptAiSearchCreBrokers />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/muse-property-management" element={
        <LayoutWrapper currentPageName="UseCaseMusePropertyManagement">
          <UseCaseMusePropertyManagement />
        </LayoutWrapper>
      } />
      <Route path="/use-cases/:slug" element={
        <LayoutWrapper currentPageName="UseCaseArticle">
          <UseCaseArticle />
        </LayoutWrapper>
      } />
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      <Route
        path="/Admin"
        element={
          <AdminGuard>
            <LayoutWrapper currentPageName="Admin">
              <Pages.Admin />
            </LayoutWrapper>
          </AdminGuard>
        }
      />
      {Object.entries(Pages).filter(([path]) => path !== 'Admin').map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App