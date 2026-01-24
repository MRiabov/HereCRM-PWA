import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ScheduleScreen = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col overflow-hidden">
            <header className="pt-8 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-glow">
                        <span className="material-icons-round">calendar_today</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Schedule</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">HereCRM</p>
                    </div>
                </div>
                <Link to="/clients" className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                    <span className="material-icons-round text-2xl">account_circle</span>
                </Link>
            </header>

            <section className="py-4 px-4 bg-background-light dark:bg-background-dark shrink-0">
                <div className="flex items-center justify-between mb-4 px-2">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">January 2024</h2>
                    <div className="flex gap-2">
                        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_left</span>
                        </button>
                        <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_right</span>
                        </button>
                    </div>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar px-2 pb-2">
                    {['18', '19', '20', '21', '22'].map((d, i) => {
                        const active = d === '19';
                        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
                        return (
                            <div key={d} className={`flex flex-col items-center justify-center min-w-[60px] h-[80px] rounded-2xl border shrink-0 transition-transform ${active ? 'bg-primary text-white shadow-glow scale-105 border-transparent' : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 shadow-sm'}`}>
                                <span className={`text-xs font-semibold uppercase ${active ? 'text-green-100' : 'text-gray-400'}`}>{days[i]}</span>
                                <span className={`text-lg font-bold ${active ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>{d}</span>
                                {active && <div className="w-1 h-1 bg-white rounded-full mt-1"></div>}
                            </div>
                        )
                    })}
                </div>
            </section>

            <main className="flex-1 px-6 pb-24 overflow-y-auto no-scrollbar relative">
                <div className="absolute left-[3.25rem] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0 hidden sm:block"></div>
                
                {/* Job 1 */}
                <div className="relative z-10 mb-6 flex gap-4 opacity-75 grayscale-[0.5]">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">9:00</span>
                        <span className="text-xs text-gray-400">AM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group" onClick={() => navigate('/clients')}>
                        <div className="absolute top-0 right-0 p-3">
                            <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full p-1">
                                <span className="material-icons-round text-base font-bold">check</span>
                            </div>
                        </div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 text-lg mb-1">AC Maintenance</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons-round text-gray-400 text-sm">person</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Alice Smith</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-500 leading-snug">129 W 81st St, New York, NY</span>
                        </div>
                    </div>
                </div>

                {/* Job 2 - Active */}
                <div className="relative z-10 mb-6 flex gap-4">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-primary">10:30</span>
                        <span className="text-xs text-primary">AM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-700 ring-2 ring-primary/5 dark:ring-primary/20">
                        <div className="flex justify-between items-start mb-2">
                            <span className="inline-block px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold uppercase tracking-wide">Next Job</span>
                            <span className="text-sm font-medium text-gray-400">1h 30m</span>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-xl mb-1">Furnace Repair</h3>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">BJ</div>
                            <span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">Bob Jones</span>
                        </div>
                        <div className="flex items-start gap-2 mb-5">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 leading-snug">500 W 23rd St, New York, NY</span>
                        </div>
                        <button className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95">
                            <span className="material-icons-round">play_arrow</span>
                            Start Job
                        </button>
                    </div>
                </div>
                
                 {/* Job 3 */}
                 <div className="relative z-10 mb-6 flex gap-4">
                    <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400">12:00</span>
                        <span className="text-xs text-gray-400">PM</span>
                    </div>
                    <div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 text-lg mb-1">Thermostat Install</h3>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons-round text-gray-400 text-sm">person</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Charlie Brown</span>
                        </div>
                        <div className="flex items-start gap-2 mb-3">
                            <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                            <span className="text-sm text-gray-500 dark:text-gray-500 leading-snug">Loc: Customer</span>
                        </div>
                        <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <span className="text-xs text-gray-400 font-medium">$150.00 Est.</span>
                            <button className="text-sm text-primary font-semibold hover:underline">View Details</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ScheduleScreen;
