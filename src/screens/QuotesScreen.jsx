import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const QuotesScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Pending');

    const tabs = ['Pending', 'Accepted', 'Expired'];

    return (
        <div className="absolute inset-0 flex flex-col bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-lg sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-glow">
                        <span className="material-symbols-outlined">request_quote</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Quotes</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Proposal Manager</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">search</span>
                    </button>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
                <div className="flex px-4 pt-6 pb-4 gap-2 sticky top-0 bg-background-light dark:bg-background-dark z-30">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                                activeTab === tab
                                    ? 'bg-white dark:bg-surface-dark shadow-sm border border-primary text-primary'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-transparent'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="px-4 space-y-4">
                    {activeTab === 'Pending' && (
                        <>
                            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-700 overflow-hidden">
                                <div className="p-5 border-b border-gray-50 dark:border-gray-700">
                                    <div className="flex justify-between items-start mb-3">
                                        <span className="px-2.5 py-1 rounded-full bg-pending/10 text-pending text-[10px] font-bold uppercase tracking-widest">Quote #2024-012</span>
                                        <span className="text-xs font-medium text-gray-400">Jan 19, 10:30 AM</span>
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Furnace System Upgrade</h2>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">BJ</div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Bob Jones • 500 W 23rd St</span>
                                    </div>
                                    <div className="space-y-2 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">High Efficiency Furnace Unit</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">$3,200.00</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Installation &amp; Ductwork</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">$850.00</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Smart Thermostat (Eco-Pro)</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">$249.00</span>
                                        </div>
                                        <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-tight">Total Quote</span>
                                            <span className="text-lg font-black text-primary">$4,299.00</span>
                                        </div>
                                    </div>
                                    <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                                        <span className="material-symbols-outlined text-xl">work_history</span>
                                        Convert to Job
                                    </button>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 space-y-4">
                                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Customer History</h4>
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 flex items-center justify-center text-xs font-bold">BJ</div>
                                        <div className="flex-1 bg-white dark:bg-surface-dark p-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-700 shadow-sm">
                                            <p className="text-xs text-gray-700 dark:text-gray-300">"Looks good, but can we swap the thermostat for the black version?"</p>
                                            <span className="text-[10px] text-gray-400 mt-1 block">Jan 19, 2:15 PM</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 flex-row-reverse">
                                        <div className="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white">
                                            <span className="material-symbols-outlined text-sm">check</span>
                                        </div>
                                        <div className="flex-1 bg-primary text-white p-3 rounded-2xl rounded-tr-none shadow-sm">
                                            <p className="text-xs">"Of course! I've updated the line item and the price remains the same."</p>
                                            <span className="text-[10px] text-blue-100 mt-1 block text-right">Jan 19, 2:45 PM</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex-shrink-0 flex items-center justify-center text-xs font-bold">BJ</div>
                                        <div className="flex-1 bg-white dark:bg-surface-dark p-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-700 shadow-sm">
                                            <div className="flex items-center gap-2 text-green-500 font-bold text-xs mb-1">
                                                <span className="material-symbols-outlined text-base">visibility</span>
                                                Viewed Proposal
                                            </div>
                                            <p className="text-[10px] text-gray-400 italic">Viewed 3 times • Last viewed 10m ago</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                                        <span className="material-symbols-outlined">ac_unit</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 dark:text-gray-200">AC Maintenance</h4>
                                        <p className="text-xs text-gray-500">Alice Smith • <span className="text-pending font-bold">Pending Approval</span></p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-900 dark:text-white">$150.00</p>
                                    <span className="text-[10px] text-gray-400">#2024-011</span>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Accepted' && (
                        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                            <span className="material-symbols-outlined text-4xl mb-2">check_circle</span>
                            <p>No accepted quotes yet</p>
                        </div>
                    )}

                    {activeTab === 'Expired' && (
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center opacity-75">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                                    <span className="material-symbols-outlined">plumbing</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 dark:text-gray-200">Pipe Fitting</h4>
                                    <p className="text-xs text-gray-500">John Doe • <span className="text-expired font-bold">Expired</span></p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-gray-900 dark:text-white">$890.00</p>
                                <span className="text-[10px] text-gray-400">#2024-009</span>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <button onClick={() => navigate('/quotes/new')} className="fixed bottom-28 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white z-40 hover:bg-primary-dark transition-colors transform active:scale-95 sm:right-[calc(50%-12rem+1.5rem)]">
                <span className="material-symbols-outlined text-3xl">add_card</span>
            </button>
        </div>
    );
};

export default QuotesScreen;
