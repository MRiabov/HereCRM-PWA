import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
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
import LoginScreen from './screens/LoginScreen';
import WorkflowSettingsScreen from './screens/WorkflowSettingsScreen';
import SettingsScreen from './screens/SettingsScreen';
import NewJobScreen from './screens/NewJobScreen';
import NewQuoteScreen from './screens/NewQuoteScreen';
import NewInvoiceScreen from './screens/NewInvoiceScreen';
import NewCustomerScreen from './screens/NewCustomerScreen';
import LogExpenseScreen from './screens/LogExpenseScreen';
import QuickActions from './components/QuickActions';

const AppContent = () => {
    const { settings } = useSettings();
    const showInvoices = settings?.workflow_invoicing !== 'never';
    const showQuotes = settings?.workflow_quoting !== 'never';

    return (
        <Router>
            <Routes>
                <Route path="/sign-in/*" element={<LoginScreen />} />
                <Route
                    path="*"
                    element={
                        <>
                            <SignedIn>
                                <div className="w-full h-screen flex flex-col bg-background-light dark:bg-background-dark md:max-w-md md:mx-auto md:shadow-2xl relative overflow-hidden">

                                    <div className="flex-1 overflow-hidden relative">
                                        <Routes>
                                            <Route path="/" element={<DashboardScreen />} />
                                            <Route path="/chat" element={<ChatScreen />} />
                                            <Route path="/chat/:id" element={<ChatScreen />} />
                                            <Route path="/schedule" element={<ScheduleScreen />} />
                                            <Route path="/pipeline" element={<PipelineScreen />} />
                                            <Route path="/clients" element={<ClientProfileScreen />} />
                                            <Route path="/clients/:id" element={<ClientProfileScreen />} />
                                            <Route path="/search" element={<SearchScreen />} />
                                            <Route path="/proximity-search" element={<ProximitySearchScreen />} />
                                            <Route path="/route-preview" element={<RoutePreviewScreen />} />
                                            <Route path="/dispatch" element={<TeamDispatch />} />
                                            <Route path="/catalog" element={<ServiceCatalogScreen />} />
                                            
                                            {showInvoices && (
                                                <>
                                                    <Route path="/invoices" element={<InvoiceScreen />} />
                                                    <Route path="/invoices/new" element={<NewInvoiceScreen />} />
                                                    <Route path="/invoices/:id" element={<InvoiceScreen />} />
                                                </>
                                            )}
                                            
                                            <Route path="/settings/billing" element={<BillingScreen />} />
                                            
                                            {showQuotes && (
                                                <>
                                                    <Route path="/quotes" element={<QuotesScreen />} />
                                                    <Route path="/quotes/new" element={<NewQuoteScreen />} />
                                                </>
                                            )}
                                            
                                            <Route path="/dispatch/map" element={<TechnicianTrackingScreen />} />
                                            <Route path="/jobs/new" element={<NewJobScreen />} />
                                            <Route path="/customers/new" element={<NewCustomerScreen />} />
                                            <Route path="/expenses/new" element={<LogExpenseScreen />} />
                                            <Route path="/settings/automatic-messaging" element={<MessageTriggersScreen />} />
                                            <Route path="/settings/workflow" element={<WorkflowSettingsScreen />} />
                                            <Route path="/settings" element={<SettingsScreen />} />
                                        </Routes>
                                        <QuickActions />
                                    </div>
                                    <BottomNavigation />
                                </div>
                            </SignedIn>
                            <SignedOut>
                                <RedirectToSignIn />
                            </SignedOut>
                        </>
                    }
                />
            </Routes>
        </Router>
    );
};

const App = () => {
    return (
        <SettingsProvider>
            <AppContent />
        </SettingsProvider>
    );
};

export default App;
