import React from 'react';

const TrackingScreen = () => {
    return (
        <div className="flex-1 flex flex-col relative overflow-hidden h-full">
            {/* Header / Search Overlay */}
            <header className="absolute top-0 left-0 right-0 z-30 pt-12 pb-4 px-4">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <span className="material-symbols-outlined text-gray-400">search</span>
                    </div>
                    <input 
                        className="w-full pl-11 pr-4 py-3 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border-none rounded-2xl shadow-lg focus:ring-2 focus:ring-primary text-sm font-medium transition-all" 
                        placeholder="Locate technician..." 
                        type="text"
                    />
                </div>
            </header>

            {/* Map Area */}
            <main className="flex-1 relative bg-[radial-gradient(#d1d5db_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] bg-slate-50 dark:bg-slate-900">
                {/* SVG Route Overlay (Decorative) */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <path className="text-gray-400 dark:text-gray-600" d="M-50 100 L450 150 M100 -50 L120 850 M300 -50 L280 850 M-50 400 L450 380" fill="none" stroke="currentColor" strokeWidth="2"></path>
                </svg>

                {/* Primary Marker (Technician) */}
                <div className="absolute top-[35%] left-[40%] flex flex-col items-center">
                    <div className="mb-3 bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 min-w-[160px] animate-bounce-subtle">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Next Job ETA</p>
                                <p className="text-lg font-bold text-primary">12 mins</p>
                            </div>
                            <span className="material-symbols-outlined text-green-500 text-sm">bolt</span>
                        </div>
                        <button className="w-full bg-primary hover:bg-primary-dark text-white text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-sm">chat_bubble</span>
                            Message
                        </button>
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-surface-dark border-r border-b border-gray-100 dark:border-gray-700 rotate-45"></div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold border-4 border-white dark:border-surface-dark shadow-lg ring-4 ring-primary/20">
                        BJ
                    </div>
                </div>

                {/* Secondary Marker (At Job) */}
                <div className="absolute top-[20%] right-[20%] flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold border-2 border-white dark:border-surface-dark shadow-md">
                        AS
                    </div>
                    <div className="mt-1 px-2 py-0.5 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md rounded-full text-[10px] font-bold shadow-sm dark:text-gray-100">At Job</div>
                </div>

                {/* Secondary Marker (En Route) */}
                <div className="absolute bottom-[40%] left-[15%] flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold border-2 border-white dark:border-surface-dark shadow-md">
                        CB
                    </div>
                    <div className="mt-1 px-2 py-0.5 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md rounded-full text-[10px] font-bold shadow-sm dark:text-gray-100">En Route</div>
                </div>

                {/* Map Controls */}
                <div className="absolute bottom-6 right-4 flex flex-col gap-2">
                    <button className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white transition-colors">
                        <span className="material-symbols-outlined">my_location</span>
                    </button>
                    <button className="w-12 h-12 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-white transition-colors">
                        <span className="material-symbols-outlined">layers</span>
                    </button>
                </div>
            </main>
        </div>
    );
};

export default TrackingScreen;
