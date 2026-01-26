import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';
import Header from '../components/Header';

const WorkflowSettingsScreen = () => {
    const { 
        settings: contextSettings, 
        integrations, 
        loading: contextLoading, 
        updateSettings, 
        fetchIntegrations,
        fetchSettings 
    } = useSettings();
    const { user } = useClerk();
    const isOwner = user?.publicMetadata?.role?.toUpperCase() === 'OWNER';

    const [settings, setSettings] = useState({
        workflow_invoicing: 'manual',
        workflow_quoting: 'manual',
        workflow_payment_timing: 'usually_paid_on_spot',
        workflow_tax_inclusive: true,
        workflow_include_payment_terms: false,
        workflow_enable_reminders: false,
        workflow_job_creation_default: 'unscheduled',
        default_city: '',
        default_country: '',
        invoice_payment_link: '',
        quickbooks_connected: false,
        quickbooks_last_sync: null
    });
    const [saving, setSaving] = useState(false);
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
            setError("Failed to initiate QuickBooks connection.");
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

    const handleSave = async () => {
        setSaving(true);
        setError(null);
        setSuccess(false);
        try {
            await updateSettings(settings);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            console.error("Failed to update settings:", err);
            setError("Failed to save settings. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (field, value) => {
        setSettings(prev => ({ ...prev, [field]: value }));
    };

    const handleConnectGoogleCalendar = async () => {
        try {
            const { auth_url } = await api.getGoogleCalendarAuthUrl();
            window.location.href = auth_url;
        } catch (err) {
            console.error("Failed to get Google Auth URL:", err);
            setError("Failed to initiate Google Calendar connection.");
        }
    };

    const handleDisconnectGoogleCalendar = async () => {
        if (!window.confirm("Disconnect Google Calendar? Future jobs will not sync.")) return;
        
        try {
            await api.disconnectGoogleCalendar();
            if (fetchIntegrations) await fetchIntegrations();
        } catch (err) {
            console.error("Failed to disconnect Google Calendar:", err);
            setError("Failed to disconnect Google Calendar.");
        }
    };

    if (contextLoading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Workflow Settings" 
                subtitle="Business Defaults" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-32">
                <div className="max-w-md mx-auto space-y-8">
                    
                    {/* Business Location Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">location_on</span>
                            <h2 className="text-lg font-bold">Business Location</h2>
                        </div>
                        <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-900 dark:text-white">
                                    Default City
                                </label>
                                <input 
                                    type="text"
                                    value={settings.default_city || ''}
                                    onChange={(e) => handleChange('default_city', e.target.value)}
                                    placeholder="e.g. Dublin"
                                    className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-900 dark:text-white">
                                    Default Country
                                </label>
                                <input 
                                    type="text"
                                    value={settings.default_country || ''}
                                    onChange={(e) => handleChange('default_country', e.target.value)}
                                    placeholder="e.g. Ireland"
                                    className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-relaxed">
                                These defaults help the AI accurately identify job locations and enable distance-based safeguards (within 100km of city center).
                            </p>
                        </div>
                    </section>

                    {/* Invoicing Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">receipt_long</span>
                            <h2 className="text-lg font-bold">Invoicing Workflow</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {['never', 'manual', 'automatic'].map(option => (
                                <button 
                                    key={option}
                                    onClick={() => handleChange('workflow_invoicing', option)}
                                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${settings.workflow_invoicing === option 
                                        ? 'bg-primary/5 border-primary ring-1 ring-primary' 
                                        : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-gray-800'}`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-sm capitalize text-gray-900 dark:text-white">{option}</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                            {option === 'never' && 'Hide all invoicing tools and UI'}
                                            {option === 'manual' && 'Show tools, manually send invoices'}
                                            {option === 'automatic' && 'System prompts to send invoices'}
                                        </p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${settings.workflow_invoicing === option ? 'border-primary' : 'border-gray-300'}`}>
                                        {settings.workflow_invoicing === option && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Payment Link Input - OWNER ONLY */}
                        {isOwner && settings.workflow_invoicing !== 'never' && (
                            <div className="mt-4 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
                                <label className="block text-sm font-bold text-gray-900 dark:text-white">
                                    Invoice Payment Link
                                </label>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Supply a link (e.g. Stripe, PayPal) for your customers to pay invoices.
                                </p>
                                <input 
                                    type="url"
                                    value={settings.invoice_payment_link || ''}
                                    onChange={(e) => handleChange('invoice_payment_link', e.target.value)}
                                    placeholder="https://link.to/your-payment-provider"
                                    className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                        )}
                    </section>

                    {/* Quoting Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">request_quote</span>
                            <h2 className="text-lg font-bold">Quoting Workflow</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {['never', 'manual', 'automatic'].map(option => (
                                <button 
                                    key={option}
                                    onClick={() => handleChange('workflow_quoting', option)}
                                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${settings.workflow_quoting === option 
                                        ? 'bg-primary/5 border-primary ring-1 ring-primary' 
                                        : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-gray-800'}`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-sm capitalize text-gray-900 dark:text-white">{option}</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                            {option === 'never' && 'Hide all quoting tools and UI'}
                                            {option === 'manual' && 'Show tools, manually send quotes'}
                                            {option === 'automatic' && 'System prompts to send quotes'}
                                        </p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${settings.workflow_quoting === option ? 'border-primary' : 'border-gray-300'}`}>
                                        {settings.workflow_quoting === option && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Job Creation Default Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">add_task</span>
                            <h2 className="text-lg font-bold">Job Creation Default</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {[{"id": 'mark_done', "label": 'Mark as Done', "desc": 'Auto-sets status to done'},
                                {"id": 'unscheduled', "label": 'Unscheduled', "desc": 'Sets status to pending'},
                                {"id": 'auto_schedule', "label": 'Auto Schedule', "desc": 'Sets pending (auto-schedule hook)'}
                            ].map(option => (
                                <button 
                                    key={option.id}
                                    onClick={() => handleChange('workflow_job_creation_default', option.id)}
                                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${settings.workflow_job_creation_default === option.id 
                                        ? 'bg-primary/5 border-primary ring-1 ring-primary' 
                                        : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-gray-800'}`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">{option.label}</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{option.desc}</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${settings.workflow_job_creation_default === option.id ? 'border-primary' : 'border-gray-300'}`}>
                                        {settings.workflow_job_creation_default === option.id && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Payment Timing Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">payments</span>
                            <h2 className="text-lg font-bold">Payment Timing</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {[{"id": 'always_paid_on_spot', "label": 'Always paid on spot', "desc": 'Auto-mark as paid, hide tracking'},
                                {"id": 'usually_paid_on_spot', "label": 'Usually paid on spot', "desc": 'Manual tracking, default unpaid'},
                                {"id": 'paid_later', "label": 'Paid later', "desc": 'Invoice based with terms'}
                            ].map(option => (
                                <button 
                                    key={option.id}
                                    onClick={() => handleChange('workflow_payment_timing', option.id)}
                                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${settings.workflow_payment_timing === option.id 
                                        ? 'bg-primary/5 border-primary ring-1 ring-primary' 
                                        : 'bg-white dark:bg-surface-dark border-gray-100 dark:border-gray-800'}`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">{option.label}</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{option.desc}</p>
                                    </div>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${settings.workflow_payment_timing === option.id ? 'border-primary' : 'border-gray-300'}`}>
                                        {settings.workflow_payment_timing === option.id && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Advanced Settings Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white mb-4">
                            <span className="material-icons-round text-primary">tune</span>
                            <h2 className="text-lg font-bold">Advanced Settings</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                                <div>
                                    <div className="font-bold text-sm text-gray-900 dark:text-white">Prices Include Tax</div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Recorded prices are tax-inclusive</p>
                                </div>
                                <button 
                                    onClick={() => handleChange('workflow_tax_inclusive', !settings.workflow_tax_inclusive)}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.workflow_tax_inclusive ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.workflow_tax_inclusive ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                                <div>
                                    <div className="font-bold text-sm text-gray-900 dark:text-white">Include Payment Terms</div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Show due dates on invoices</p>
                                </div>
                                <button 
                                    onClick={() => handleChange('workflow_include_payment_terms', !settings.workflow_include_payment_terms)}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.workflow_include_payment_terms ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.workflow_include_payment_terms ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                                <div>
                                    <div className="font-bold text-sm text-gray-900 dark:text-white">Enable Reminders</div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Auto-send job notifications</p>
                                </div>
                                <button 
                                    onClick={() => handleChange('workflow_enable_reminders', !settings.workflow_enable_reminders)}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.workflow_enable_reminders ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.workflow_enable_reminders ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Google Calendar Integration Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">extension</span>
                            <h2 className="text-lg font-bold">Integrations</h2>
                        </div>
                        
                        <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                                        <img src="https://www.gstatic.com/images/branding/product/1x/calendar_48dp.png" alt="Google Calendar" className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">Google Calendar</div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                            {integrations?.google_calendar?.connected 
                                                ? `Connected to ${integrations.google_calendar.email || 'your account'}`
                                                : 'Sync jobs to your calendar'}
                                        </div>
                                    </div>
                                </div>
                                {integrations?.google_calendar?.connected ? (
                                    <button 
                                        onClick={handleDisconnectGoogleCalendar}
                                        className="text-xs font-bold text-red-500 hover:text-red-600 px-3 py-1.5 rounded-lg border border-red-100 dark:border-red-900/30 transition-colors"
                                    >
                                        Disconnect
                                    </button>
                                ) : (
                                    <button 
                                        onClick={handleConnectGoogleCalendar}
                                        className="text-xs font-bold text-primary hover:text-primary-dark px-3 py-1.5 rounded-lg border border-primary/20 transition-colors"
                                    >
                                        Connect
                                    </button>
                                )}
                            </div>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-relaxed">
                                Automatically syncs scheduled jobs one-way to your personal Google Calendar. 
                                Changes made in Google Calendar will not update HereCRM.
                            </p>
                        </div>
                    </section>

                    {/* Accounting Integration Section - OWNER ONLY */}
                    {isOwner && (
                        <section className="space-y-4">
                            <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                                <span className="material-icons-round text-primary">account_balance</span>
                                <h2 className="text-lg font-bold">Accounting Integration</h2>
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
                    )}
                </div>
            </main>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/80 dark:via-background-dark/80 to-transparent pointer-events-none">
                <div className="max-w-md mx-auto pointer-events-auto">
                    {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl text-center border border-red-100 dark:border-red-900/30">{error}</div>}
                    {success && <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs font-bold rounded-xl text-center border border-green-100 dark:border-green-900/30">✅ Settings saved successfully</div>}
                    <button 
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {saving ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <span className="material-icons-round">save</span>
                                Save Preferences
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WorkflowSettingsScreen;
