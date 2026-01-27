import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MessageTemplateScreen = () => {
    const navigate = useNavigate();
    const [templateName, setTemplateName] = useState('Service Appointment Reminder');

    // Mock toggle theme for this screen specifically or global?
    // Using local logic as per designer file for now.
    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-primary">
                        <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Edit Template</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">WhatsApp Broadcast</p>
                    </div>
                </div>
                <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300" id="theme-toggle">
                    <span className="material-symbols-outlined text-2xl">contrast</span>
                </button>
            </header>

            <main className="flex-1 px-6 py-6 overflow-y-auto no-scrollbar pb-32">
                <div className="space-y-4 mb-8">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Template Name</label>
                        <input 
                            className="ios-input font-medium w-full bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-base focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                            type="text" 
                            value={templateName}
                            onChange={(e) => setTemplateName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Channel</label>
                        <div className="flex items-center gap-2 cursor-default opacity-80 w-full bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-base">
                            <span className="material-symbols-outlined text-green-500 filled text-xl">chat</span>
                            <span className="font-medium text-gray-900 dark:text-white">WhatsApp Business</span>
                        </div>
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex items-center justify-between mb-3 px-1">
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message Preview</label>
                        <span className="text-[10px] bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-300">Live</span>
                    </div>
                    {/* Note: The background image URL from designer file is used here. Ensure it's valid or replace. */}
                    <div className="bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat rounded-2xl p-6 shadow-inner border border-gray-200 dark:border-gray-800 min-h-[200px] flex flex-col justify-end">
                        <div className="self-start rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[85%] relative" style={{ backgroundColor: document.documentElement.classList.contains('dark') ? '#054740' : '#E7FEDF' }}>
                             {/* Note: In React, handling dark mode specific inline styles for the bubble background might be cleaner with Tailwind classes like dark:bg-[#054740] bg-[#E7FEDF] */}
                             {/* Using classes instead of style for better dark mode support */}
                             <div className="absolute inset-0 rounded-2xl rounded-tl-none bg-[#E7FEDF] dark:bg-[#054740] -z-10"></div>
                             
                            <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-100 relative z-10">
                                Hi <span className="text-primary font-bold bg-blue-50 dark:bg-blue-900/40 px-1 rounded">{'{{customer_name}}'}</span>, this is a reminder for your <span className="text-primary font-bold bg-blue-50 dark:bg-blue-900/40 px-1 rounded">{'{{job_type}}'}</span> scheduled on <span className="text-primary font-bold bg-blue-50 dark:bg-blue-900/40 px-1 rounded">{'{{job_date}}'}</span> at <span className="text-primary font-bold bg-blue-50 dark:bg-blue-900/40 px-1 rounded">{'{{job_time}}'}</span>. 
                                <br/><br/>
                                See you soon!
                            </p>
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 float-right mt-1 relative z-10">10:42 AM</span>
                            
                            {/* Triangle tail */}
                             <div className="absolute -left-2 top-0 w-3 h-4 bg-[#E7FEDF] dark:bg-[#054740]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-soft mb-8">
                    <h3 className="font-bold text-sm mb-4 text-gray-900 dark:text-white">Meta Verification Status</h3>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600">
                                <span className="material-symbols-outlined filled">check_circle</span>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">Approved</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Ready for broadcast</p>
                            </div>
                        </div>
                        <button className="text-primary text-sm font-semibold">View Logs</button>
                    </div>
                    <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]">
                        <span className="material-symbols-outlined text-xl">send</span>
                        Submit for Verification
                    </button>
                </div>
            </main>
        </div>
    );
};

export default MessageTemplateScreen;
