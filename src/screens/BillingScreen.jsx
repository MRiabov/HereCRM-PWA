import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { api } from '../services/api';

const BillingScreen = () => {
    const navigate = useNavigate();
    const { settings } = useSettings();
    const [seatCount, setSeatCount] = useState(settings?.seat_count || 1);
    const [prices, setPrices] = useState(null);
    const [loadingPrices, setLoadingPrices] = useState(true);

    // Update seatCount when settings load
    useEffect(() => {
        if (settings?.seat_count) {
            setSeatCount(settings.seat_count);
        }
    }, [settings?.seat_count]);

    useEffect(() => {
        const fetchPrices = async () => {
            try {
                const data = await api.getBillingPrices();
                setPrices(data);
            } catch (err) {
                console.error("Failed to fetch prices:", err);
                // Fallback to defaults if backend fails
                setPrices({
                    products: {
                        seat: { unit_amount_decimal: 50.00 }
                    },
                    addons: [
                        { id: 'campaign_messaging', unit_amount_decimal: 25.00 }
                    ]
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

    const seatPrice = prices?.products?.seat?.unit_amount_decimal || 50;
    
    const getAddonPrice = (id, fallback) => {
        const addon = prices?.addons?.find(a => a.id === id);
        return addon?.unit_amount_decimal || fallback;
    };

    const campaignPrice = getAddonPrice('campaign_messaging', 25);

    // Calculate current total based on settings
    const currentSeats = settings?.seat_count || 1;
    const currentBaseTotal = currentSeats * seatPrice;
    const currentAddonTotal = currentSeats > 1 ? 20 : 0;
    const currentTotal = currentBaseTotal + currentAddonTotal;

    // Calculate new total
    // Pricing: $50 base + $50 per extra seat + $20 management fee if seats > 1
    const newBaseTotal = seatCount * seatPrice;
    const newAddonTotal = seatCount > 1 ? 20 : 0;
    const newTotal = newBaseTotal + newAddonTotal;

    const handleUpgrade = async (itemType, itemId = null) => {
        try {
            const result = await api.createCheckoutSession({
                item_type: itemType,
                item_id: itemId,
                success_url: window.location.origin + '/settings/billing?success=true',
                cancel_url: window.location.origin + '/settings/billing?canceled=true'
            });
            if (result.url) {
                window.location.href = result.url;
            }
        } catch (err) {
            console.error("Failed to create checkout session:", err);
            alert("Failed to initiate checkout. Please try again.");
        }
    };

    // Calculate next billing date
    const getNextBillDate = () => {
        if (!settings?.billing_cycle_anchor) return "Not set";
        
        try {
            const anchorDate = new Date(settings.billing_cycle_anchor);
            const nextBill = new Date(anchorDate);
            // Move to next month
            nextBill.setMonth(nextBill.getMonth() + 1);
            
            return nextBill.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        } catch (e) {
            return "Invalid date";
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col font-sans text-text-light dark:text-text-dark overflow-hidden">
            {/* Top AppBar */}
            <div className="shrink-0 flex items-center bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md p-4 pb-2 justify-between border-b border-border-light dark:border-border-dark z-50">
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

            <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
                {/* Seat Upgrade Hero Section - Simplified without image */}
                <div className="@container">
                    <div className="flex flex-col items-stretch justify-start rounded-xl shadow-soft bg-surface-light dark:bg-surface-dark overflow-hidden border border-border-light dark:border-border-dark">
                        <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1 py-5 px-5">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded">MOST POPULAR</span>
                                    </div>
                                    <p className="text-text-light dark:text-text-dark text-xl font-bold leading-tight tracking-[-0.015em]">Expand Your Team</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal mt-1">Current Seats: {settings?.seat_count || 1}. Add more to give your team access to shared leads and scheduling.</p>
                                </div>
                                {hasAvailableSeats && (
                                    <button 
                                        onClick={() => navigate('/settings/invite')}
                                        className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 transition-colors shrink-0"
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
                                        <div className="text-lg font-bold w-6 text-center text-text-light dark:text-text-dark">
                                            {seatCount}
                                        </div>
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

                <div>
                    <h2 className="text-text-light dark:text-text-dark text-[20px] font-bold leading-tight tracking-[-0.015em]">Feature Expansions</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Powerful tools to scale your operations</p>
                </div>

                {/* Addon Card: Employee Management (Dispatch) */}
                <div className="flex items-stretch justify-between gap-4 rounded-xl p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
                    <div className="flex flex-col flex-1 gap-3">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-lg">local_shipping</span>
                                <p className="text-text-light dark:text-text-dark text-base font-bold leading-tight">Employee Management</p>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-tight mt-1">Dispatch module, improved mapping, and team coordination tools.</p>
                            <p className="text-slate-400 dark:text-slate-500 text-[11px] font-normal leading-tight mt-1 italic">Note: Dispatch and coordination tools are essential for teams and are automatically included with any plan upgrade involving multiple seats.</p>
                            <div className="flex items-center gap-2 mt-2">
                                {seatCount > 1 ? (
                                    <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[12px]">check_circle</span>
                                        AUTOMATICALLY BUNDLED
                                    </span>
                                ) : (
                                    <span className="text-primary text-sm font-bold leading-normal">$20/mo (included with team upgrade)</span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Addon Card: Campaign Messaging - Simplified */}
                <div className="flex items-stretch justify-between gap-4 rounded-xl p-4 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-sm">
                    <div className="flex flex-col flex-1 gap-3">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-lg">chat_bubble</span>
                                <p className="text-text-light dark:text-text-dark text-base font-bold leading-tight">Campaign Messaging</p>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-tight mt-1">Unlock bulk SMS, automated follow-ups, and custom message templates.</p>
                            <p className="text-primary text-sm font-bold leading-normal mt-1">Coming Soon</p>
                        </div>
                        <button 
                            disabled
                            className="flex min-w-[120px] max-w-fit cursor-not-allowed items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-700 text-slate-400 text-sm font-bold transition-all"
                        >
                            <span className="truncate">Add to Plan</span>
                        </button>
                    </div>
                </div>
            </main>

            {/* Summary Footer - Standard flex item positioned above BottomNavigation */}
            <div className="shrink-0 bg-surface-light border-t border-border-light dark:bg-surface-dark dark:border-border-dark p-4 pb-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">New Monthly Total</p>
                        <div className="flex items-baseline gap-1">
                            <p className="text-2xl font-bold text-text-light dark:text-text-dark">${newTotal.toFixed(2)}</p>
                            <p className="text-xs text-primary font-bold">
                                {newTotal > currentTotal ? `+$${(newTotal - currentTotal).toFixed(2)}` : ''}
                                {newTotal < currentTotal ? `-$${(currentTotal - newTotal).toFixed(2)}` : ''}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-slate-500 text-xs font-normal">Next bill: {getNextBillDate()}</p>
                    </div>
                </div>
                <button 
                    onClick={() => handleUpgrade('seat')}
                    className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform hover:bg-primary-dark"
                >
                    Confirm & Update Plan
                </button>
            </div>
        </div>
    );
};

export default BillingScreen;
