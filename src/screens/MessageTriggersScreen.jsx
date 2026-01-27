import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MessageTriggersScreen = () => {
    const navigate = useNavigate();
    const [triggers, setTriggers] = useState({
        jobBooked: true,
        onMyWay: true,
        jobCompleted: false,
        reviewRequest: true
    });

    const toggleTrigger = (key) => {
        setTriggers(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 -ml-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-2xl">chevron_left</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Automatic Messaging</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Automated Customer Updates</p>
                    </div>
                </div>
                <button className="text-primary font-semibold text-sm hover:bg-primary/10 px-3 py-1 rounded-lg transition-colors">Save</button>
            </header>

            <main className="flex-1 px-4 py-6 overflow-y-auto no-scrollbar pb-24">
                <div className="mb-6 px-2">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Core Event Triggers</h2>
                    <div className="space-y-3">
                        {/* Job Booked */}
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">event_available</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Job Booked</h3>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="material-symbols-outlined text-[14px] text-whatsapp">chat</span>
                                            <span className="material-symbols-outlined text-[14px] text-gray-400">sms</span>
                                            <span className="text-[10px] font-medium text-gray-400">WhatsApp + SMS</span>
                                        </div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        checked={triggers.jobBooked}
                                        onChange={() => toggleTrigger('jobBooked')}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/new')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>

                        {/* On My Way */}
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-xl flex items-center justify-center text-orange-500">
                                        <span className="material-symbols-outlined">directions_car</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">On My Way</h3>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="material-symbols-outlined text-[14px] text-whatsapp">chat</span>
                                            <span className="text-[10px] font-medium text-gray-400">WhatsApp only</span>
                                        </div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        checked={triggers.onMyWay}
                                        onChange={() => toggleTrigger('onMyWay')}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/new')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>

                        {/* Job Completed */}
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center text-green-500">
                                        <span className="material-symbols-outlined">task_alt</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Job Completed</h3>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            <span className="material-symbols-outlined text-[14px] text-whatsapp">chat</span>
                                            <span className="material-symbols-outlined text-[14px] text-gray-400">sms</span>
                                            <span className="text-[10px] font-medium text-gray-400">Includes Invoice Link</span>
                                        </div>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        checked={triggers.jobCompleted}
                                        onChange={() => toggleTrigger('jobCompleted')}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/new')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-6 px-2">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Follow-ups</h2>
                    <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center text-purple-500">
                                    <span className="material-symbols-outlined">reviews</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Review Request</h3>
                                    <p className="text-xs text-gray-400">24h after completion</p>
                                </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={triggers.reviewRequest}
                                    onChange={() => toggleTrigger('reviewRequest')}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                            </label>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                <span className="material-symbols-outlined text-lg">visibility</span>
                                Preview
                            </button>
                            <button onClick={() => navigate('/marketing/templates/new')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                Edit
                            </button>
                        </div>
                    </div>
                </div>

                <div className="px-2 mt-4">
                    <div className="bg-primary/10 dark:bg-primary/5 p-4 rounded-2xl border border-primary/20">
                        <div className="flex gap-3">
                            <span className="material-symbols-outlined text-primary">info</span>
                            <p className="text-sm text-primary-dark dark:text-blue-400 leading-relaxed font-medium">
                                Automation messages are only sent between 8:00 AM and 8:00 PM local time to ensure professional communication.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MessageTriggersScreen;
