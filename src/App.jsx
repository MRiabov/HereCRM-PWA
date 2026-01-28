import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react';
import { usePostHog } from 'posthog-js/react';
import { SettingsProvider, useSettings } from './context/SettingsContext';

import BottomNavigation from './components/BottomNavigation';
import QuickActions from './components/QuickActions';
import LoadingState from './components/LoadingState';

// Lazy load screens
const DashboardScreen = lazy(() => import('./screens/DashboardScreen'));
const ChatScreen = lazy(() => import('./screens/ChatScreen'));
const ScheduleScreen = lazy(() => import('./screens/ScheduleScreen'));
const ClientProfileScreen = lazy(() => import('./screens/ClientProfileScreen'));
const SearchScreen = lazy(() => import('./screens/SearchScreen'));
const ProximitySearchScreen = lazy(() => import('./screens/ProximitySearchScreen'));
const PipelineScreen = lazy(() => import('./screens/PipelineScreen'));
const ServiceCatalogScreen = lazy(() => import('./screens/ServiceCatalogScreen'));
const TeamDispatch = lazy(() => import('./screens/TeamDispatch'));
const RoutePreviewScreen = lazy(() => import('./screens/RoutePreviewScreen'));
const TechnicianTrackingScreen = lazy(() => import('./screens/TechnicianTrackingScreen'));
const InvoiceScreen = lazy(() => import('./screens/InvoiceScreen'));
const BillingScreen = lazy(() => import('./screens/BillingScreen'));
const MessageTriggersScreen = lazy(() => import('./screens/MessageTriggersScreen'));
const QuotesScreen = lazy(() => import('./screens/QuotesScreen'));
const RequestsScreen = lazy(() => import('./screens/RequestsScreen'));
const LoginScreen = lazy(() => import('./screens/LoginScreen'));
const WorkflowSettingsScreen = lazy(() => import('./screens/WorkflowSettingsScreen'));
const SettingsScreen = lazy(() => import('./screens/SettingsScreen'));
const EmployeeSettingsScreen = lazy(() => import('./screens/EmployeeSettingsScreen'));
const QuickBooksSettingsScreen = lazy(() => import('./screens/QuickBooksSettingsScreen'));
const AccountingSettingsScreen = lazy(() => import('./screens/AccountingSettingsScreen'));
const LedgerScreen = lazy(() => import('./screens/LedgerScreen'));
const InviteEmployeeScreen = lazy(() => import('./screens/InviteEmployeeScreen'));
const NewJobScreen = lazy(() => import('./screens/NewJobScreen'));
const NewServiceScreen = lazy(() => import('./screens/NewServiceScreen'));
const NewQuoteScreen = lazy(() => import('./screens/NewQuoteScreen'));
const NewInvoiceScreen = lazy(() => import('./screens/NewInvoiceScreen'));
const NewCustomerScreen = lazy(() => import('./screens/NewCustomerScreen'));
const NewRequestScreen = lazy(() => import('./screens/NewRequestScreen'));
const LogExpenseScreen = lazy(() => import('./screens/LogExpenseScreen'));
const OnboardingScreen = lazy(() => import('./screens/OnboardingScreen'));
const DataManagementScreen = lazy(() => import('./screens/DataManagementScreen'));
const ImportMappingScreen = lazy(() => import('./screens/ImportMappingScreen'));
const MarketingCampaignsScreen = lazy(() => import('./screens/MarketingCampaignsScreen'));
const NewCampaignScreen = lazy(() => import('./screens/NewCampaignScreen'));
const MessageTemplateScreen = lazy(() => import('./screens/MessageTemplateScreen'));

const PostHogPageView = () => {
    const location = useLocation();
    const posthog = usePostHog();

    useEffect(() => {
        if (posthog) {
            posthog.capture('$pageview');
        }
    }, [location, posthog]);

    return null;
};

const AppContent = () => {
    const { settings, isSingleUserBusiness } = useSettings();
    const { user } = useUser();
    const posthog = usePostHog();
    const showInvoices = settings?.workflow_invoicing !== 'never';
    const showQuotes = settings?.workflow_quoting !== 'never';

    const isE2E = import.meta.env.VITE_E2E_TEST_MODE === 'true';
    const effectiveUser = isE2E && user ? { 
        ...user, 
        publicMetadata: { 
            ...user.publicMetadata,
            business_id: 'e2e_business_123', 
            role: 'OWNER' 
        } 
    } : user;

    const userRole = effectiveUser?.publicMetadata?.role?.toUpperCase() || (effectiveUser?.publicMetadata?.business_id ? 'EMPLOYEE' : null);
    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    useEffect(() => {
        if (effectiveUser && posthog) {
            posthog.identify(effectiveUser.id, {
                email: effectiveUser.primaryEmailAddress?.emailAddress,
                firstName: effectiveUser.firstName,
                lastName: effectiveUser.lastName,
                role: userRole
            });
        }
    }, [effectiveUser, posthog, userRole]);

    return (
        <>
            <PostHogPageView />
            <Suspense fallback={<LoadingState fullScreen message="Loading screen..." />}>
                <Routes>
                    <Route path="/sign-in/*" element={<LoginScreen />} />
                    <Route
                        path="*"
                        element={
                            <>
                                <SignedIn>
                                    {!effectiveUser?.publicMetadata?.business_id ? (
                                        <div className="w-full h-screen flex flex-col bg-background-light dark:bg-background-dark md:max-w-md md:mx-auto md:shadow-2xl relative overflow-hidden">
                                            <OnboardingScreen />
                                        </div>
                                    ) : (
                                        <div className="w-full h-screen flex flex-col bg-background-light dark:bg-background-dark md:max-w-md md:mx-auto md:shadow-2xl relative overflow-hidden">
                                            <div className="flex-1 overflow-hidden relative">
                                                <Routes>
                                                    <Route path="/" element={<Navigate to="/schedule" replace />} />
                                                    <Route path="/chat" element={<ChatScreen />} />
                                                    <Route path="/chat/:id" element={<ChatScreen />} />
                                                    <Route path="/schedule" element={<ScheduleScreen />} />
                                                    <Route path="/pipeline" element={isAtLeastManager ? <PipelineScreen /> : <DashboardScreen />} />
                                                    <Route path="/clients" element={<ClientProfileScreen />} />
                                                    <Route path="/clients/:id" element={<ClientProfileScreen />} />
                                                    <Route path="/search" element={<SearchScreen />} />
                                                    <Route path="/proximity-search" element={<ProximitySearchScreen />} />
                                                    <Route path="/route-preview" element={isAtLeastManager ? <RoutePreviewScreen /> : <DashboardScreen />} />
                                                    <Route path="/dispatch" element={isAtLeastManager ? <TeamDispatch /> : <DashboardScreen />} />
                                                    <Route path="/catalog" element={isAtLeastManager ? <ServiceCatalogScreen /> : <DashboardScreen />} />
                                                    <Route path="/catalog/new" element={isAtLeastManager ? <NewServiceScreen /> : <DashboardScreen />} />
                                                    
                                                    {showInvoices && (
                                                        <>
                                                            <Route path="/invoices" element={isAtLeastManager ? <InvoiceScreen /> : <DashboardScreen />} />
                                                            <Route path="/invoices/new" element={isAtLeastManager ? <NewInvoiceScreen /> : <InvoiceScreen />} />
                                                            <Route path="/invoices/:id" element={isAtLeastManager ? <InvoiceScreen /> : <DashboardScreen />} />
                                                        </>
                                                    )}
                                                    
                                                    <Route path="/settings/billing" element={isOwner ? <BillingScreen /> : <SettingsScreen />} />
                                                    
                                                    {showQuotes && (
                                                        <>
                                                            <Route path="/quotes" element={isAtLeastManager ? <QuotesScreen /> : <DashboardScreen />} />
                                                            <Route path="/quotes/new" element={isAtLeastManager ? <NewQuoteScreen /> : <QuotesScreen />} />
                                                        </>
                                                    )}
                                                    
                                                    <Route path="/requests" element={isAtLeastManager ? <RequestsScreen /> : <DashboardScreen />} />
                                                    <Route path="/dispatch/map" element={<TechnicianTrackingScreen />} />
                                                    <Route path="/jobs/new" element={<NewJobScreen />} />
                                                    <Route path="/jobs/:id/edit" element={<NewJobScreen />} />
                                                    <Route path="/customers/new" element={<NewCustomerScreen />} />
                                                    <Route path="/customers/:id/edit" element={<NewCustomerScreen />} />
                                                    <Route path="/requests/new" element={<NewRequestScreen />} />
                                                    <Route path="/requests/:id/edit" element={<NewRequestScreen />} />
                                                    <Route path="/expenses/new" element={<LogExpenseScreen />} />
                                                    <Route path="/settings/automatic-messaging" element={isAtLeastManager ? <MessageTriggersScreen /> : <SettingsScreen />} />
                                                    <Route path="/settings/workflow" element={isOwner ? <WorkflowSettingsScreen /> : <SettingsScreen />} />
                                                    <Route path="/settings/quickbooks" element={isOwner ? <QuickBooksSettingsScreen /> : <SettingsScreen />} />
                                                    <Route path="/settings/accounting" element={isAtLeastManager ? <AccountingSettingsScreen /> : <SettingsScreen />} />
                                                    <Route path="/ledger" element={isAtLeastManager ? <LedgerScreen /> : <DashboardScreen />} />
                                                    <Route path="/marketing" element={isAtLeastManager ? <MarketingCampaignsScreen /> : <DashboardScreen />} />
                                                    <Route path="/marketing/new" element={isAtLeastManager ? <NewCampaignScreen /> : <DashboardScreen />} />
                                                    <Route path="/marketing/templates/new" element={isAtLeastManager ? <MessageTemplateScreen /> : <DashboardScreen />} />
                                                    <Route path="/marketing/templates/:templateId" element={isAtLeastManager ? <MessageTemplateScreen /> : <DashboardScreen />} />
                                                    <Route path="/marketing/:id" element={isAtLeastManager ? <MarketingCampaignsScreen /> : <DashboardScreen />} />
                                                    <Route path="/settings/invite" element={isAtLeastManager ? <InviteEmployeeScreen /> : <SettingsScreen />} />
                                                    <Route path="/settings/employees" element={isAtLeastManager ? <EmployeeSettingsScreen /> : <SettingsScreen />} />
                                                    <Route path="/settings/data-management" element={isAtLeastManager ? <DataManagementScreen /> : <DashboardScreen />} />
                                                    <Route path="/import-mapping" element={isAtLeastManager ? <ImportMappingScreen /> : <DashboardScreen />} />
                                                    <Route path="/settings" element={<SettingsScreen />} />
                                                </Routes>
                                                <QuickActions />
                                            </div>
                                            <BottomNavigation />
                                        </div>
                                    )}
                                </SignedIn>
                                <SignedOut>
                                    <RedirectToSignIn />
                                </SignedOut>
                            </>
                        }
                    />
                </Routes>
            </Suspense>
        </>
    );
};

const App = () => {
    return (
        <SettingsProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <AppContent />
            </Router>
        </SettingsProvider>
    );
};

export default App;
