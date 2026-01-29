import React, { useState } from 'react';

const HelpModal = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState('core');

    const tabs = [
        { id: 'core', label: 'Core', icon: 'home' },
        { id: 'sales', label: 'Sales', icon: 'trending_up' },
        { id: 'finance', label: 'Finance', icon: 'attach_money' },
        { id: 'integrations', label: 'Integrations', icon: 'settings' },
        { id: 'tips', label: 'Tips', icon: 'lightbulb' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'core':
                return (
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-primary">person_add</span>
                                Customer & Lead Management
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-3 text-sm">
                                <p><span className="font-bold text-slate-700 dark:text-slate-200">Lead:</span> A customer with NO associated jobs.</p>
                                <p><span className="font-bold text-slate-700 dark:text-slate-200">Client:</span> A record with or without jobs.</p>
                                <div className="mt-2 border-t dark:border-slate-700 pt-2">
                                    <p className="font-medium text-slate-500 mb-1">Try saying:</p>
                                    <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 font-mono text-xs">
                                        <li>"Add lead John Smith, 0851234567, 12 High St, Dublin"</li>
                                        <li>"Register client: Sarah in Cork"</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-emerald-500">construction</span>
                                Job & Request Management
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-3 text-sm">
                                <p>The system intelligently extracts <span className="font-medium">Description</span>, <span className="font-medium">Location</span>, <span className="font-medium">Price</span>, and <span className="font-medium">Time</span>.</p>
                                <div className="mt-2 border-t dark:border-slate-700 pt-2">
                                    <p className="font-medium text-slate-500 mb-1">Try saying:</p>
                                    <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 font-mono text-xs">
                                        <li>"Add John, fix leaky faucet, 50eur" (Creates customer + job)</li>
                                        <li>"Schedule Mary for next Tuesday at 2pm for window cleaning"</li>
                                        <li>"Add request: John wants 12 windows cleaned"</li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                );
            case 'sales':
                return (
                    <div className="space-y-6">
                         <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border dark:border-slate-700 rounded-xl">
                                <h4 className="font-bold mb-2 text-primary">Pipeline Logic</h4>
                                <ul className="text-sm space-y-2 text-slate-600 dark:text-slate-300">
                                    <li>New Customer → <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-xs font-medium">Not Contacted</span></li>
                                    <li>Reply → <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded text-xs font-medium">Contacted</span></li>
                                    <li>1st Job → <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-600 rounded text-xs font-medium">Converted</span></li>
                                </ul>
                            </div>
                            <div className="p-4 border dark:border-slate-700 rounded-xl">
                                <h4 className="font-bold mb-2 text-amber-500">Search</h4>
                                <ul className="text-sm space-y-2 text-slate-600 dark:text-slate-300">
                                    <li>"Show Sarah detailed"</li>
                                    <li>"Jobs near me"</li>
                                    <li>"Search within 500m of High St"</li>
                                </ul>
                            </div>
                        </div>

                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-blue-500">message</span>
                                Communication
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-3 text-sm">
                                <p>Automated confirmations are sent when jobs are booked. You can also manually trigger updates.</p>
                                <div className="mt-2 text-xs font-mono bg-white dark:bg-slate-800 p-2 rounded border dark:border-slate-600">
                                    Trigger: "On My Way"
                                </div>
                            </div>
                        </section>
                    </div>
                );
            case 'finance':
                return (
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-blue-600">receipt_long</span>
                                Professional Invoices
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-2 text-sm">
                                <p>Generates PDF invoices with Stripe "Pay Now" links. Defaults to the last completed job.</p>
                                <p className="font-mono text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-2 rounded border dark:border-slate-600 inline-block">
                                    "Send invoice to Sarah"
                                </p>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-orange-500">description</span>
                                Quotes
                            </h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-2 text-sm">
                                <p>Create professional quotes for approval before booking.</p>
                                <p className="font-mono text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-2 rounded border dark:border-slate-600 inline-block">
                                    "Send quote to John for $150"
                                </p>
                            </div>
                        </section>

                        <section>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                                <span className="material-icons-round text-purple-500">receipt</span>
                                Expenses
                            </h3>
                             <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl space-y-2 text-sm">
                                <p>Track business overheads or link expenses to jobs for profitability.</p>
                                <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 font-mono text-xs">
                                    <li>"Add expense: Truck Diesel $80"</li>
                                    <li>"Link $50 expense to Sarah's window cleaning job"</li>
                                </ul>
                            </div>
                        </section>
                    </div>
                );
            case 'integrations':
                return (
                    <div className="space-y-6">
                        <div className="flex gap-4 p-4 items-start bg-white dark:bg-slate-700/30 border border-slate-100 dark:border-slate-700 rounded-xl shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0 font-bold text-lg">QB</div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-white">QuickBooks</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                    One-way sync (HereCRM → QuickBooks) occurring hourly. Syncs Customers, Services, Invoices, and Payments.
                                </p>
                                <div className="mt-2 font-mono text-xs text-slate-600 bg-slate-50 dark:bg-slate-800 dark:text-slate-300 px-2 py-1 rounded w-fit">
                                    "Sync QuickBooks now"
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 p-4 items-start bg-white dark:bg-slate-700/30 border border-slate-100 dark:border-slate-700 rounded-xl shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0">
                                <span className="material-icons-round">calendar_today</span>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-white">Google Calendar</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                    Two-way sync of jobs to your personal/work calendar.
                                </p>
                                <div className="mt-2 font-mono text-xs text-slate-600 bg-slate-50 dark:bg-slate-800 dark:text-slate-300 px-2 py-1 rounded w-fit">
                                    "Connect Google Calendar"
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tips':
                 return (
                    <div className="space-y-4">
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30 rounded-xl">
                            <h4 className="font-bold text-amber-800 dark:text-amber-500 flex items-center gap-2">
                                <span className="material-icons-round">undo</span> Undo & Correction
                            </h4>
                            <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
                                Made a mistake? Just say <span className="font-mono font-bold">"Undo"</span> to revert the last action, or <span className="font-mono font-bold">"Edit Last"</span> to fix the data.
                            </p>
                        </div>
                         <div className="p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 rounded-xl">
                            <h4 className="font-bold text-blue-800 dark:text-blue-500 flex items-center gap-2">
                                <span className="material-icons-round">history</span> Context Awareness
                            </h4>
                            <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                                The AI uses the last 5 messages to understand context. If it asks for missing info, just provide the missing piece (e.g., "50 euros").
                            </p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 animate-in fade-in duration-200">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
                onClick={onClose}
            />
            
            {/* Modal */}
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl relative flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-700">
                {/* Header */}
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                   <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                           <span className="material-icons-round text-primary text-xl">smart_toy</span>
                       </div>
                       <div>
                           <h2 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">HereCRM AI Assistant</h2>
                           <p className="text-xs text-slate-500 dark:text-slate-400">Command Reference & Guide</p>
                       </div>
                   </div>
                   <button 
                        onClick={onClose} 
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                       <span className="material-icons-round">close</span>
                   </button>
                </div>

                {/* Tabs */}
                <div className="flex overflow-x-auto no-scrollbar border-b border-slate-100 dark:border-slate-800 px-2 pt-2 bg-white dark:bg-slate-900">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                                activeTab === tab.id
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                            }`}
                        >
                            <span className="material-icons-round text-lg">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-5 dark:bg-slate-900">
                    <div className="mb-6 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                        <span className="material-icons-round text-amber-600 dark:text-amber-400">lightbulb</span>
                        <div className="text-sm text-amber-900 dark:text-amber-200">
                            <span className="font-bold">Pro tip</span>: ask the agent on how to do something, it'll respond!
                            <div className="mt-1 text-xs font-mono bg-white/50 dark:bg-black/20 p-1.5 rounded border border-amber-200/50 dark:border-amber-800/50">
                                E.g.: "help: how to schedule a job?"
                            </div>
                        </div>
                    </div>
                    {renderContent()}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-center">
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                        HereCRM AI v1.0 • Optimized for Natural Language Processing
                    </p>
                </div>
            </div>
        </div>
    );
};

export default HelpModal;
