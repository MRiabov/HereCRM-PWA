import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react';
import { usePostHog } from 'posthog-js/react';
import { SettingsProvider, useSettings } from './context/SettingsContext';

import BottomNavigation from './components/BottomNavigation';
import DashboardScreen from './screens/DashboardScreen';
import ChatScreen from './screens/ChatScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import ClientProfileScreen from './screens/ClientProfileScreen';
import SearchScreen from './screens/SearchScreen';
import ProximitySearchScreen from './screens/ProximitySearchScreen';
import PipelineScreen from './screens/PipelineScreen';
import ServiceCatalogScreen from './screens/ServiceCatalogScreen';
import TeamDispatch from './screens/TeamDispatch';
import RoutePreviewScreen from './screens/RoutePreviewScreen';
import TechnicianTrackingScreen from './screens/TechnicianTrackingScreen';
import InvoiceScreen from './screens/InvoiceScreen';
import BillingScreen from './screens/BillingScreen';
import MessageTriggersScreen from './screens/MessageTriggersScreen';
import QuotesScreen from './screens/QuotesScreen';
import RequestsScreen from './screens/RequestsScreen';
import LoginScreen from './screens/LoginScreen';
import WorkflowSettingsScreen from './screens/WorkflowSettingsScreen';
import SettingsScreen from './screens/SettingsScreen';
import EmployeeSettingsScreen from './screens/EmployeeSettingsScreen';
import QuickBooksSettingsScreen from './screens/QuickBooksSettingsScreen';
import AccountingSettingsScreen from './screens/AccountingSettingsScreen';
import LedgerScreen from './screens/LedgerScreen';
import InviteEmployeeScreen from './screens/InviteEmployeeScreen';
import NewJobScreen from './screens/NewJobScreen';
import NewServiceScreen from './screens/NewServiceScreen';
import NewQuoteScreen from './screens/NewQuoteScreen';
import NewInvoiceScreen from './screens/NewInvoiceScreen';
import NewCustomerScreen from './screens/NewCustomerScreen';
import RequestsScreen from './screens/RequestsScreen';
import NewRequestScreen from './screens/NewRequestScreen';
import LogExpenseScreen from './screens/LogExpenseScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import DataManagementScreen from './screens/DataManagementScreen';
import ImportMappingScreen from './screens/ImportMappingScreen';
import MarketingCampaignsScreen from './screens/MarketingCampaignsScreen';
import NewCampaignScreen from './screens/NewCampaignScreen';
import MessageTemplateScreen from './screens/MessageTemplateScreen';
import QuickActions from './components/QuickActions';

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
    const { settings } = useSettings();
    const { user } = useUser();
    const posthog = usePostHog();
    const showInvoices = settings?.workflow_invoicing !== 'never';
    const showQuotes = settings?.workflow_quoting !== 'never';

    const userRole = user?.publicMetadata?.role?.toUpperCase() || (user?.publicMetadata?.business_id ? 'EMPLOYEE' : null);
    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    useEffect(() => {
        if (user) {
            console.log('[Auth Debug] Current User:', {
                id: user.id,
                fullName: user.fullName,
                publicMetadata: user.publicMetadata,
                detectedRole: userRole
            });
        }
    }, [user, userRole]);

    useEffect(() => {
        if (user && posthog) {
            posthog.identify(user.id, {
                email: user.primaryEmailAddress?.emailAddress,
                firstName: user.firstName,
                lastName: user.lastName,
                role: userRole
            });
        }
    }, [user, posthog, userRole]);

    return (
        <>
            <PostHogPageView />
            <Routes>
                <Route path="/sign-in/*" element={<LoginScreen />} />
                <Route
                    path="*"
                    element={
                        <>
                            <SignedIn>
                                {!user?.publicMetadata?.business_id ? (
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
                                                <Route path="/requests" element={<RequestsScreen />} />
                                                <Route path="/requests/new" element={<NewRequestScreen />} />
                                                <Route path="/expenses/new" element={<LogExpenseScreen />} />
                                                <Route path="/settings/automatic-messaging" element={isAtLeastManager ? <MessageTriggersScreen /> : <SettingsScreen />} />
                                                <Route path="/settings/workflow" element={isOwner ? <WorkflowSettingsScreen /> : <SettingsScreen />} />
                                                <Route path="/settings/quickbooks" element={isOwner ? <QuickBooksSettingsScreen /> : <SettingsScreen />} />
                                                <Route path="/settings/accounting" element={isAtLeastManager ? <AccountingSettingsScreen /> : <SettingsScreen />} />
                                                <Route path="/ledger" element={isAtLeastManager ? <LedgerScreen /> : <DashboardScreen />} />
                                                <Route path="/marketing" element={isAtLeastManager ? <MarketingCampaignsScreen /> : <DashboardScreen />} />
                                                <Route path="/marketing/new" element={isAtLeastManager ? <NewCampaignScreen /> : <DashboardScreen />} />
                                                <Route path="/marketing/templates/new" element={isAtLeastManager ? <MessageTemplateScreen /> : <DashboardScreen />} />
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
        </>
    );
};

const App = () => {
    return (
        <SettingsProvider>
            <Router>
                <AppContent />
            </Router>
        </SettingsProvider>
    );
};

export default App;
