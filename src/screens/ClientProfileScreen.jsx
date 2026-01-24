import React from 'react';
import { useNavigate } from 'react-router-dom';

const ClientProfileScreen = () => {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="sticky top-0 z-50 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shrink-0">
                <div className="px-4 h-14 flex items-center justify-between">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors">
                        <span className="material-icons-round text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-base font-semibold">Client Details</h1>
                    <button className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary transition-colors font-medium text-sm">
                        Edit
                    </button>
                </div>
            </header>
            <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full overflow-y-auto no-scrollbar">
                <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center mb-3 text-2xl font-bold text-primary border-2 border-white dark:border-gray-700 shadow-md">
                        BO
                    </div>
                    <h2 className="text-xl font-bold mb-1">Bob O'Connor</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 text-center px-4">
                        963 Prospect Ave #A, Bronx, NY 10459
                    </p>
                    <div className="flex items-center justify-center space-x-6 w-full">
                        {['call', 'message', 'email', 'map'].map(icon => (
                            <button key={icon} className="flex flex-col items-center group">
                                <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                    <span className="material-icons-round text-xl">{icon}</span>
                                </div>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">{icon}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Lifetime Value</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">$3,450.00</div>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Last Visit</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white">Jan 19</div>
                    </div>
                </div>
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">Job History</h3>
                    <button onClick={() => navigate('/chat')} className="text-xs font-medium text-primary bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                        + New Job
                    </button>
                </div>
                <div className="space-y-3 pb-24">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="text-sm font-bold text-gray-900 dark:text-white">AC Maintenance Check</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Jan 19, 2024 • 9:00 AM</div>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">Paid</span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                            Performed routine maintenance on HVAC unit. Replaced filter (Size 20x20x1). Checked coolant levels. All good.
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                            <span className="text-sm font-semibold">$129.00</span>
                            <button className="text-primary text-xs font-medium flex items-center hover:underline">
                                View Invoice <span className="material-icons-round text-sm ml-1">chevron_right</span>
                            </button>
                        </div>
                    </div>
                     <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500"></div>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <div className="text-sm font-bold text-gray-900 dark:text-white">Furnace Repair</div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Nov 05, 2023 • 10:30 AM</div>
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">Invoiced</span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                            Emergency call. Pilot light issue. Cleaned sensor and restarted system.
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                            <span className="text-sm font-semibold">$500.00</span>
                            <button className="text-primary text-xs font-medium flex items-center hover:underline">
                                Resend Invoice <span className="material-icons-round text-sm ml-1">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ClientProfileScreen;
