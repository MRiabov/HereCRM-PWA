import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle';
import BottomNavigation from './components/BottomNavigation';
import DashboardScreen from './screens/DashboardScreen';
import ChatScreen from './screens/ChatScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import ClientProfileScreen from './screens/ClientProfileScreen';
import ProximitySearchScreen from './screens/ProximitySearchScreen';
import PipelineScreen from './screens/PipelineScreen';
import ServiceCatalogScreen from './screens/ServiceCatalogScreen';
import TeamDispatch from './screens/TeamDispatch';
import RoutePreviewScreen from './screens/RoutePreviewScreen';
import TrackingScreen from './screens/TrackingScreen';
import InvoiceScreen from './screens/InvoiceScreen';
import MessageTriggersScreen from './screens/MessageTriggersScreen';
import QuotesScreen from './screens/QuotesScreen';

const App = () => {
    return (
        <Router>
            <ThemeToggle />
            <div className="h-screen flex flex-col bg-background-light dark:bg-background-dark max-w-md mx-auto shadow-2xl relative overflow-hidden">
                <div className="flex-1 overflow-hidden relative">
                    <Routes>
                        <Route path="/" element={<DashboardScreen />} />
                        <Route path="/chat" element={<ChatScreen />} />
                        <Route path="/schedule" element={<ScheduleScreen />} />
                        <Route path="/pipeline" element={<PipelineScreen />} />
                        <Route path="/clients" element={<ClientProfileScreen />} />
                        <Route path="/search" element={<ProximitySearchScreen />} />
                        <Route path="/route-preview" element={<RoutePreviewScreen />} />
                        <Route path="/dispatch" element={<TeamDispatch />} />
                        <Route path="/catalog" element={<ServiceCatalogScreen />} />
                        <Route path="/invoices" element={<InvoiceScreen />} />
                        <Route path="/quotes" element={<QuotesScreen />} />
                        <Route path="/tracking" element={<TrackingScreen />} />
                        <Route path="/settings/triggers" element={<MessageTriggersScreen />} />
                    </Routes>
                </div>
                <BottomNavigation />
            </div>
        </Router>
    );
};

export default App;
