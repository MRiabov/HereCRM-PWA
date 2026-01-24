import React from 'react';

const PipelineScreen = () => {
    return (
        <div className="flex flex-col h-full overflow-hidden">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-glow">
                        <span className="material-symbols-outlined">filter_alt</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Sales Pipeline</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Conversion Metrics</p>
                    </div>
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-2xl">account_circle</span>
                </button>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
                <section className="p-6 bg-white dark:bg-surface-dark/50 border-b border-border-light dark:border-border-dark">
                    <div className="flex flex-col items-center gap-1">
                        <div className="w-full max-w-[280px] h-14 bg-blue-600 text-white flex items-center justify-between px-8 funnel-stage shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider">Not Contacted</span>
                            <div className="text-right">
                                <div className="text-sm font-bold leading-none">42</div>
                                <div className="text-[10px] opacity-80">$8.4k</div>
                            </div>
                        </div>
                        <div className="w-[90%] max-w-[252px] h-14 bg-blue-500 text-white flex items-center justify-between px-8 funnel-stage shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider">Lead</span>
                            <div className="text-right">
                                <div className="text-sm font-bold leading-none">28</div>
                                <div className="text-[10px] opacity-80">$12k</div>
                            </div>
                        </div>
                        <div className="w-[80%] max-w-[224px] h-14 bg-blue-400 text-white flex items-center justify-between px-8 funnel-stage shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-50">Converted</span>
                            <div className="text-right">
                                <div className="text-sm font-bold leading-none">15</div>
                                <div className="text-[10px] text-blue-50">$22k</div>
                            </div>
                        </div>
                        <div className="w-[70%] max-w-[196px] h-14 bg-blue-300 text-white flex items-center justify-between px-8 funnel-stage shadow-sm">
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-900/60">Returning</span>
                            <div className="text-right">
                                <div className="text-sm font-bold leading-none text-blue-900/80">9</div>
                                <div className="text-[10px] text-blue-900/60">$45k</div>
                            </div>
                        </div>
                        <div className="w-[60%] max-w-[168px] h-20 bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 flex flex-col items-center justify-start pt-3 funnel-stage-last shadow-inner">
                            <span className="text-[10px] font-bold uppercase tracking-wider">Lost</span>
                            <div className="text-center mt-1">
                                <div className="text-sm font-bold leading-none">12</div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Actionable Leads</h2>
                        <span className="text-xs font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">3 New</span>
                    </div>
                    
                    <div className="space-y-4">
                        {/* Lead Card 1 */}
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary font-bold">
                                        MS
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Marcus Sterling</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Inquired about Boiler Install</p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-orange-500 bg-orange-50 dark:bg-orange-950/30 px-2 py-0.5 rounded">HOT</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <span className="material-symbols-outlined text-sm">chat</span> Message
                                </button>
                                <button className="px-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 py-2 rounded-xl active:scale-95 transition-transform border border-border-light dark:border-border-dark">
                                    <span className="material-symbols-outlined text-lg">call</span>
                                </button>
                            </div>
                        </div>

                        {/* Lead Card 2 */}
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600 font-bold">
                                        EL
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Elena Lopez</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Returning: Annual Service</p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">LOYAL</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <span className="material-symbols-outlined text-sm">send</span> Send Invoice
                                </button>
                                <button className="px-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 py-2 rounded-xl active:scale-95 transition-transform border border-border-light dark:border-border-dark">
                                    <span className="material-symbols-outlined text-lg">more_horiz</span>
                                </button>
                            </div>
                        </div>

                        {/* Lead Card 3 */}
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 font-bold">
                                        JW
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">James Wilson</h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">Cold lead from website</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 bg-white dark:bg-surface-dark border-2 border-primary text-primary py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                    <span className="material-symbols-outlined text-sm">chat</span> Follow Up
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <button className="absolute bottom-28 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white z-20 hover:bg-primary-dark transition-colors transform active:scale-95">
                <span className="material-symbols-outlined text-3xl">add</span>
            </button>
        </div>
    );
};

export default PipelineScreen;
