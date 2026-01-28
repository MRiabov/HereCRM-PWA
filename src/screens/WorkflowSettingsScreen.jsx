import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';
import Header from '../components/Header';

const WorkflowSettingsScreen = () => {
    const navigate = useNavigate();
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
        workflow_show_whatsapp_button: false,
        workflow_job_creation_default: 'unscheduled',
        workflow_distance_unit: 'mi',
        default_city: '',
        default_country: '',
        payment_link: '',
        default_tax_rate: 0,
        smart_followup_enabled: false,
        smart_followup_delay: 48,
        review_requests_enabled: false,
        review_link: ''
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        // Redirect legacy QB callbacks to new screen
        const params = new URLSearchParams(window.location.search);
        if (params.get('qb_success') || params.get('qb_error')) {
            navigate(`/settings/quickbooks${window.location.search}`, { replace: true });
        }
        // Ensure latest settings are fetched
        if (fetchSettings) fetchSettings();
    }, [navigate, fetchSettings]);

    useEffect(() => {
        if (contextSettings) {
            setSettings(prev => ({ 
                ...prev, 
                ...contextSettings,
                default_city: contextSettings.default_city || '',
                default_country: contextSettings.default_country || ''
            }));
        }
    }, [contextSettings]);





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
                                    Enter a payment link (e.g., Stripe or PayPal). It will appear on all invoice documents and messages.                                </p>
                                <input 
                                    type="url"
                                    value={settings.payment_link || ''}
                                    onChange={(e) => handleChange('payment_link', e.target.value)}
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
                                {"id": 'auto_schedule', "label": 'Auto Schedule', "desc": 'Sets pending (auto-schedule hook)'},
                                {"id": 'scheduled_today', "label": 'Scheduled for Today', "desc": 'Sets status to scheduled for today'}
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
                                {"id": 'usually_paid_on_spot', "label": 'Manual tracking, default paid', "desc": 'Manual tracking, default paid'},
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

                    {/* Automation Section */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white mb-4">
                            <span className="material-icons-round text-primary">auto_awesome</span>
                            <h2 className="text-lg font-bold">Automation</h2>
                        </div>

                        <div className="space-y-4">
                            {/* Smart Quote Follow-up */}
                            <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">Smart Quote Follow-up</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Auto-follow up on sent quotes</p>
                                    </div>
                                    <button
                                        onClick={() => handleChange('smart_followup_enabled', !settings.smart_followup_enabled)}
                                        className={`w-12 h-6 rounded-full transition-colors relative ${settings.smart_followup_enabled ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.smart_followup_enabled ? 'left-7' : 'left-1'}`}></div>
                                    </button>
                                </div>

                                {settings.smart_followup_enabled && (
                                    <div className="pt-2 animate-in slide-in-from-top-2 duration-200">
                                        <label htmlFor="smart_followup_delay" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Delay (Hours)</label>
                                        <input
                                            id="smart_followup_delay"
                                            type="number"
                                            value={settings.smart_followup_delay}
                                            onChange={(e) => handleChange('smart_followup_delay', parseInt(e.target.value) || 0)}
                                            className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Review Requests */}
                            <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-bold text-sm text-gray-900 dark:text-white">Review Requests</div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Auto-ask for reviews after job paid</p>
                                    </div>
                                    <button
                                        onClick={() => handleChange('review_requests_enabled', !settings.review_requests_enabled)}
                                        className={`w-12 h-6 rounded-full transition-colors relative ${settings.review_requests_enabled ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.review_requests_enabled ? 'left-7' : 'left-1'}`}></div>
                                    </button>
                                </div>

                                {settings.review_requests_enabled && (
                                    <div className="pt-2 animate-in slide-in-from-top-2 duration-200 space-y-3">
                                        <div>
                                            <label htmlFor="review_link" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Review Link (Google/Yelp)</label>
                                            <input
                                                id="review_link"
                                                type="url"
                                                placeholder="https://g.page/r/your-review-id"
                                                value={settings.review_link || ''}
                                                onChange={(e) => handleChange('review_link', e.target.value)}
                                                className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="review_delay" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Delay (Hours)</label>
                                            <input
                                                id="review_delay"
                                                type="number"
                                                value={settings.review_delay || 2}
                                                onChange={(e) => handleChange('review_delay', parseInt(e.target.value) || 0)}
                                                className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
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

                            <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-2">
                                <label className="block text-sm font-bold text-gray-900 dark:text-white">
                                    Default Tax Rate (%)
                                </label>
                                <input
                                    type="number"
                                    value={settings.default_tax_rate}
                                    onChange={(e) => handleChange('default_tax_rate', parseFloat(e.target.value) || 0)}
                                    placeholder="0"
                                    className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">
                                    Used for calculating tax amounts on invoices and quotes.
                                </p>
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

                            <div className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                                <div>
                                    <div className="font-bold text-sm text-gray-900 dark:text-white">Show WhatsApp Button</div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Enable wa.me links for customers</p>
                                </div>
                                <button 
                                    onClick={() => handleChange('workflow_show_whatsapp_button', !settings.workflow_show_whatsapp_button)}
                                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.workflow_show_whatsapp_button ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.workflow_show_whatsapp_button ? 'left-7' : 'left-1'}`}></div>
                                </button>
                            </div>

                            <div className="space-y-2 p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800">
                                <label className="block text-sm font-bold text-gray-900 dark:text-white">
                                    Distance Unit
                                </label>
                                <div className="flex p-1 bg-gray-100 dark:bg-background-dark/50 rounded-xl">
                                    <button 
                                        onClick={() => handleChange('workflow_distance_unit', 'mi')}
                                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${settings.workflow_distance_unit === 'mi' ? 'bg-white dark:bg-surface-dark shadow-sm text-primary' : 'text-gray-500'}`}
                                    >
                                        Miles (mi)
                                    </button>
                                    <button 
                                        onClick={() => handleChange('workflow_distance_unit', 'km')}
                                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${settings.workflow_distance_unit === 'km' ? 'bg-white dark:bg-surface-dark shadow-sm text-primary' : 'text-gray-500'}`}
                                    >
                                        Kilometers (km)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>


                </div>
            </main>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/80 dark:via-background-dark/80 to-transparent pointer-events-none">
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
