import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';
import Header from '../components/Header';

const AccountingSettingsScreen = () => {
    const navigate = useNavigate();
    const { settings: contextSettings, loading, updateSettings, fetchSettings } = useSettings();
    const { user } = useClerk();
    const isOwner = user?.publicMetadata?.role?.toUpperCase() === 'OWNER';

    const [taxRate, setTaxRate] = useState(0);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (fetchSettings) fetchSettings();
    }, [fetchSettings]);

    useEffect(() => {
        if (contextSettings) {
            setTaxRate((contextSettings.default_tax_rate || 0) * 100);
        }
    }, [contextSettings]);

    const handleSave = async () => {
        setSaving(true);
        setError(null);
        setSuccess(false);
        try {
            await updateSettings({ default_tax_rate: taxRate / 100 });
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            console.error("Failed to update tax settings:", err);
            setError("Failed to save tax settings.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background-light dark:bg-background-dark">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Accounting" 
                subtitle="Financial Preferences" 
                backButton={true}
            />

            <main className="flex-1 overflow-y-auto px-6 py-6 pb-32">
                <div className="max-w-md mx-auto space-y-8">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">percent</span>
                            <h2 className="text-lg font-bold">Tax Calculation</h2>
                        </div>
                        
                        <div className="p-4 bg-white dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4">
                            <div className="space-y-2">
                                <label 
                                    htmlFor="tax-rate-input"
                                    className="block text-sm font-bold text-gray-900 dark:text-white"
                                >
                                    Default Tax Rate (%)
                                </label>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    This rate will be automatically applied to new quotes and invoices.
                                </p>
                                <div className="relative group">
                                    <input 
                                        id="tax-rate-input"
                                        type="number"
                                        step="0.01"
                                        value={taxRate}
                                        onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                                        placeholder="0.00"
                                        className="w-full p-3 pr-10 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-12"
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">%</div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4">
                        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                            <span className="material-icons-round text-primary">account_balance</span>
                            <h2 className="text-lg font-bold">Integrations</h2>
                        </div>
                        <button 
                            onClick={() => navigate("/settings/quickbooks")}
                            className="w-full bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-primary/30 transition-all flex items-center gap-4 group text-left active:scale-[0.98]"
                        >
                            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110">
                                <span className="material-icons-round text-2xl">account_balance</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">QuickBooks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">
                                    {contextSettings?.quickbooks_connected ? "Connected" : "Sync your accounting software"}
                                </p>
                            </div>
                            <span className="material-icons-round text-gray-300 dark:text-gray-600 group-hover:text-primary transition-colors">chevron_right</span>
                        </button>
                    </section>
                </div>
            </main>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/80 dark:via-background-dark/80 to-transparent pointer-events-none">
                <div className="max-w-md mx-auto pointer-events-auto">
                    {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl text-center border border-red-100 dark:border-red-900/30">{error}</div>}
                    {success && <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs font-bold rounded-xl text-center border border-green-100 dark:border-green-900/30">✅ Settings saved successfully</div>}
                    <button 
                        onClick={handleSave}
                        disabled={saving || !isOwner}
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
                    {!isOwner && <p className="text-center text-[10px] text-gray-400 mt-2">Only business owners can modify accounting settings.</p>}
                </div>
            </div>
        </div>
    );
};

export default AccountingSettingsScreen;
