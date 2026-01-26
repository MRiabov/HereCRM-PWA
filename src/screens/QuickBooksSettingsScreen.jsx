import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import Header from '../components/Header';

const QuickBooksSettingsScreen = () => {
    const { 
        settings: contextSettings, 
        fetchSettings 
    } = useSettings();

    const [settings, setSettings] = useState({
        quickbooks_connected: false,
        quickbooks_last_sync: null
    });
    const [isSyncing, setIsSyncing] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        // Handle QB callback results from URL params
        const params = new URLSearchParams(window.location.search);
        if (params.get('qb_success') === 'true') {
            setSuccess("QuickBooks connected successfully!");
            // Clean up URL
            window.history.replaceState({}, '', window.location.pathname);
            if (fetchSettings) fetchSettings();
        } else if (params.get('qb_error') === 'true') {
            setError("Failed to connect QuickBooks. Please try again.");
            window.history.replaceState({}, '', window.location.pathname);
        }
    }, [fetchSettings]);

    useEffect(() => {
        if (contextSettings) {
            setSettings(prev => ({ ...prev, ...contextSettings }));
        }
    }, [contextSettings]);

    const handleQBConnect = async () => {
        try {
            const { url } = await api.getQBConnectUrl();
            window.location.href = url;
        } catch (err) {
            console.error("Failed to get QB connect URL:", err);
            setError(`Failed to initiate QuickBooks connection: ${err.message}`);
        }
    };

    const handleQBSync = async () => {
        setIsSyncing(true);
        setError(null);
        try {
            await api.triggerQBSync();
            setSuccess("QuickBooks sync triggered successfully!");
            if (fetchSettings) await fetchSettings();
        } catch (err) {
            console.error("Failed to sync QuickBooks:", err);
            setError("Failed to trigger QuickBooks sync.");
        } finally {
            setIsSyncing(false);
        }
    };

    const handleQBDisconnect = async () => {
        if (!window.confirm("Are you sure you want to disconnect QuickBooks? This will stop automatic synchronization.")) {
            return;
        }
        try {
            await api.disconnectQB();
            setSuccess("QuickBooks disconnected successfully.");
            if (fetchSettings) await fetchSettings();
        } catch (err) {
            console.error("Failed to disconnect QuickBooks:", err);
            setError("Failed to disconnect QuickBooks.");
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Never';
        return new Date(dateString).toLocaleString([], { 
            dateStyle: 'medium', 
            timeStyle: 'short' 
        });
    };

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="QuickBooks" 
                subtitle="Accounting Integration" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-32">
                <div className="max-w-md mx-auto space-y-8">
                    
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">account_balance</span>
                            <h2 className="text-lg font-bold">Connection Status</h2>
                        </div>
                        
                        <div className="p-5 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${settings.quickbooks_connected ? 'bg-green-50 dark:bg-green-900/20' : 'bg-gray-50 dark:bg-background-dark/50'}`}>
                                        <span className={`material-icons-round ${settings.quickbooks_connected ? 'text-green-600' : 'text-gray-400'}`}>
                                            {settings.quickbooks_connected ? 'sync' : 'link_off'}
                                        </span>
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">QuickBooks Online</div>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <div className={`w-1.5 h-1.5 rounded-full ${settings.quickbooks_connected ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                {settings.quickbooks_connected ? 'Connected' : 'Not connected'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                {!settings.quickbooks_connected && (
                                    <button 
                                        onClick={handleQBConnect}
                                        className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl shadow-sm active:scale-95 transition-all"
                                    >
                                        Connect
                                    </button>
                                )}
                            </div>

                            {settings.quickbooks_connected && (
                                <div className="pt-4 border-t border-gray-50 dark:border-gray-800 space-y-4">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-gray-500 dark:text-gray-400">Last Synced</span>
                                        <span className="font-mono text-gray-900 dark:text-white">
                                            {formatDate(settings.quickbooks_last_sync)}
                                        </span>
                                    </div>
                                    
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={handleQBSync}
                                            disabled={isSyncing}
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gray-50 dark:bg-background-dark/50 hover:bg-gray-100 dark:hover:bg-background-dark text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl transition-all disabled:opacity-50"
                                        >
                                            {isSyncing ? (
                                                <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-primary/30 border-t-primary"></div>
                                            ) : (
                                                <span className="material-icons-round text-base">sync</span>
                                            )}
                                            Sync Now
                                        </button>
                                        <button 
                                            onClick={handleQBDisconnect}
                                            className="px-4 py-2.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-all"
                                        >
                                            Disconnect
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </main>

            {/* Error/Success Messages */}
            {(error || success) && (
                <div className="fixed bottom-0 left-0 right-0 p-6 pointer-events-none">
                    <div className="max-w-md mx-auto pointer-events-auto">
                        {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl text-center border border-red-100 dark:border-red-900/30">{error}</div>}
                        {success && <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs font-bold rounded-xl text-center border border-green-100 dark:border-green-900/30">{success}</div>}
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuickBooksSettingsScreen;
