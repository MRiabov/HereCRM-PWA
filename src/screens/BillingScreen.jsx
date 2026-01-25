import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { api } from '../services/api';

const BillingScreen = () => {
    const navigate = useNavigate();
    const { settings } = useSettings();
    const [seatCount, setSeatCount] = useState(settings?.seat_count || 2);
    const [prices, setPrices] = useState(null);
    const [loadingPrices, setLoadingPrices] = useState(true);

    useEffect(() => {
        const fetchPrices = async () => {
            try {
                const data = await api.getBillingPrices();
                setPrices(data);
            } catch (err) {
                console.error("Failed to fetch prices:", err);
                // Fallback to defaults if backend fails
                setPrices({
                    seat_price: 20,
                    addons: {
                        campaign_messaging: 15,
                        advanced_analytics: 10,
                        quickbooks_sync: 5
                    }
                });
            } finally {
                setLoadingPrices(false);
            }
        };
        fetchPrices();
    }, []);

    const currentEmployeeCount = settings?.employee_count || 1;
    const hasAvailableSeats = (settings?.seat_count || 0) > currentEmployeeCount;

    const handleSeatChange = (delta) => {
        const newCount = seatCount + delta;
        if (newCount >= 1) {
            setSeatCount(newCount);
        }
    };

    if (loadingPrices) {
        return (
            <div className="bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    const seatPrice = prices?.seat_price || 20;
    const campaignPrice = prices?.addons?.campaign_messaging || 15;
    const analyticsPrice = prices?.addons?.advanced_analytics || 10;
    const quickbooksPrice = prices?.addons?.quickbooks_sync || 5;

    // Calculate current total based on settings
    const currentBaseTotal = (settings?.seat_count || 1) * seatPrice;
    // Addons logic would normally come from settings too
    const currentTotal = currentBaseTotal; // Simplified

    // Calculate new total
    const newTotal = (seatCount * seatPrice) + 0; // Simplified for now

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-sans text-text-light dark:text-text-dark pb-32">
            {/* Top AppBar */}
            <div className="sticky top-0 z-50 flex items-center bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-border-light dark:border-border-dark">
                <div 
                    onClick={() => navigate(-1)}
                    className="text-text-light dark:text-text-dark flex size-12 shrink-0 items-center cursor-pointer"
                >
                    <span className="material-symbols-outlined">arrow_back_ios</span>
                </div>
                <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
                    Addons & Upgrades
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-text-light dark:text-text-dark gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
                        <span className="material-symbols-outlined">help</span>
                    </button>
                </div>
            </div>

            <main className="pb-32 flex-1 overflow-y-auto no-scrollbar">
                {/* Seat Upgrade Hero Section */}
                <div className="p-4 @container">
                    <div className="flex flex-col items-stretch justify-start rounded-xl shadow-soft bg-surface-light dark:bg-surface-dark overflow-hidden border border-border-light dark:border-border-dark">
                        <div 
                            className="w-full bg-center bg-no-repeat aspect-[21/9] bg-cover" 
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuALmJxR32qxhl6Vzc0bkkYq6faGInDwOpfSGJNL1dY49amJrSKrSR2Cv-ZiN922uR2kpD7xSJX042hlWaB53DQm_KO5gfidWQVLcjFumlJQrTE2SrzgwK8S8lvBzHhyUEpPGsjNAbDxZjYPmoZGmQcQ70qsxAUCDSYPWd4EnHEDHt4XwmSeXxTcvSmdJHz6RuZKwmkExyN4WbEuw3YWTmDajQO7JfROaTXwzIjbrz2nfBZVgWszBQ6l18c1YpzzXnWe315a1UuAwazV")' }}
                        >
                            <div className="w-full h-full bg-black/30 flex items-end p-4">
                                <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">MOST POPULAR</span>
                            </div>
                        </div>
                        <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1 py-5 px-5">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">Expand Your Team</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal mt-1">Current Seats: {settings?.seat_count || 1}. Add more to give your team access to shared leads and scheduling.</p>
                                </div>
                                {hasAvailableSeats && (
                                    <button 
                                        onClick={() => navigate('/settings/invite')}
                                        className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-sm">person_add</span>
                                        Invite
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center justify-between mt-6 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                                <div className="flex flex-col">
                                    <p className="text-text-light dark:text-text-dark text-lg font-bold">${seatPrice}<span className="text-sm font-normal text-slate-500">/seat</span></p>
                                    <p className="text-slate-500 text-xs font-normal">Billed monthly</p>
                                </div>
                                <div className="shrink-0">
                                    <div className="flex items-center gap-4 text-text-light dark:text-text-dark bg-white dark:bg-surface-dark rounded-full px-2 py-1 shadow-sm border border-border-light dark:border-border-dark">
                                        <button 
                                            onClick={() => handleSeatChange(-1)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                                        >
                                            <span className="material-symbols-outlined text-sm">remove</span>
                                        </button>
                                        <input 
                                            className="text-lg font-bold w-6 p-0 text-center bg-transparent focus:outline-0 focus:ring-0 focus:border-none border-none text-text-light dark:text-text-dark" 
                                            readOnly 
                                            type="number" 
                                            value={seatCount}
                                        />
                                        <button 
                                            onClick={() => handleSeatChange(1)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dark transition-colors cursor-pointer"
                                        >
                                            <span className="material-symbols-outlined text-sm">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4">
                    <h2 className="text-text-light dark:text-text-dark text-[20px] font-bold leading-tight tracking-[-0.015em] pb-1 pt-4">Feature Expansions</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Powerful tools to scale your operations</p>
                </div>

                {/* Addon Card: Campaign Messaging */}
                <div className="px-4 mb-4">
                    <div className="flex items-stretch justify-between gap-4 rounded-xl p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex flex-[2_2_0px] flex-col justify-between gap-3">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg">chat_bubble</span>
                                    <p className="text-text-light dark:text-text-dark text-base font-bold leading-tight">Campaign Messaging</p>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-tight mt-1">Unlock bulk SMS, automated follow-ups, and custom message templates.</p>
                                <p className="text-primary text-sm font-bold leading-normal mt-1">${campaignPrice}/mo</p>
                            </div>
                            <button className="flex min-w-[100px] max-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold transition-all hover:opacity-90">
                                <span className="truncate">Add to Plan</span>
                            </button>
                        </div>
                        <div 
                            className="w-32 h-32 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBBz_13AwP4fJWzzqHX6zfih8qCYl9n2EzL7_gEQuVwu3xt1-s_E7tduVxwif5tcIckIPpDWFg4jvyMz8LzU04dX7D86zaymEbzfRr070X5AO2fY6LpeFsLnm0JyjVxiaC-6Bc3aRAmWirw0qQSC5tfOiabvRNbViZ8RfLuUu__s_M9A2RhPMgrgBpWlSMRHTp78mOzSNK1PwGRFwqfOjGCb4WOpoPjmynhL3kgzCT-SXSjDVbRYbUfBWCAIRUIqeeyJYkdJapvbLeP")' }}
                        ></div>
                    </div>
                </div>

                {/* Addon Card: Advanced Analytics */}
                <div className="px-4 mb-4">
                    <div className="flex items-stretch justify-between gap-4 rounded-xl p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex flex-[2_2_0px] flex-col justify-between gap-3">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg">analytics</span>
                                    <p className="text-text-light dark:text-text-dark text-base font-bold leading-tight">Advanced Analytics</p>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-tight mt-1">Deep dive into revenue trends, technician performance, and ROI tracking.</p>
                                <p className="text-primary text-sm font-bold leading-normal mt-1">${analyticsPrice}/mo</p>
                            </div>
                            <button className="flex min-w-[100px] max-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-700 text-text-light dark:text-text-dark text-sm font-bold transition-all">
                                <span className="truncate">Add to Plan</span>
                            </button>
                        </div>
                        <div 
                            className="w-32 h-32 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1Z0roac38V_6POqUEK008Y9zOFAM2_GljXgnB_c8iw64DzgUhvR1WAdHfh-VVipZWw2tl_EZeJTpLinuqQTh8prmAiV2wyzKWWA3_GoqaQ_tjdXs2DqwA1UcQGrdXBaQJpEcHop0GZUkkHcDHX7U5DFPpr2xbBS_5O5dS1fla9trgr3OFeN8xXrT1ybkuoCwjSk24kr0vbAG-g8BNZd7hytQx7PAXC7OKoQaa71QQnHChklurhDzkldhO9sS0FmiTs8eYkhhtVJgM")' }}
                        ></div>
                    </div>
                </div>

                {/* Addon Card: QuickBooks Sync */}
                <div className="px-4 mb-4">
                    <div className="flex items-stretch justify-between gap-4 rounded-xl p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex flex-[2_2_0px] flex-col justify-between gap-3">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-lg">sync_alt</span>
                                    <p className="text-text-light dark:text-text-dark text-base font-bold leading-tight">QuickBooks Sync</p>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-tight mt-1">Automatically sync invoices, payments, and customers to your accounting software.</p>
                                <p className="text-primary text-sm font-bold leading-normal mt-1">${quickbooksPrice}/mo</p>
                            </div>
                            <button className="flex min-w-[100px] max-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-700 text-text-light dark:text-text-dark text-sm font-bold transition-all">
                                <span className="truncate">Add to Plan</span>
                            </button>
                        </div>
                        <div 
                            className="w-32 h-32 bg-center bg-no-repeat bg-cover rounded-lg shrink-0" 
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAFJmzNz0E_R0YA7voAn0Q-yA89Naj-hGtfHcy43bTHEbvm9ou01XzOljyHVMif40NgQZoJQH-WpLpl9_q8iCGLjP80R3be8BId7mypAZzY18_5U2-2_0G5LrJDdZZTCWalrktGlP93uZ_TUg22y5VE4y_vWIO6TiGA0VoQHePPUDFe1t9X5PH6H7EQnyYhcJMFTNCRe3zgAFcSRqskeMA5KthIsdJU6mKiJAxMKXtlhTX8HtdGC94Nneoe2GEWpxRm6WA_s15g924z")' }}
                        ></div>
                    </div>
                </div>
            </main>

            {/* Sticky Summary Footer */}
            <div className="fixed bottom-0 left-0 right-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark p-4 pb-8 safe-area-bottom">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">New Monthly Total</p>
                        <div className="flex items-baseline gap-1">
                            <p className="text-2xl font-bold text-text-light dark:text-text-dark">${(seatCount * seatPrice).toFixed(2)}</p>
                            <p className="text-xs text-primary font-bold">
                                {seatCount > (settings?.seat_count || 1) ? `+$${((seatCount - (settings?.seat_count || 1)) * seatPrice).toFixed(2)}` : ''}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-slate-500 text-xs font-normal">Next bill: Oct 12</p>
                    </div>
                </div>
                <button 
                    onClick={() => alert("Plan update confirmed!")}
                    className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform hover:bg-primary-dark"
                >
                    Confirm & Update Plan
                </button>
            </div>
        </div>
    );
};

export default BillingScreen;
