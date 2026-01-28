import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { useClerk } from '@clerk/clerk-react';

const MessageTriggersScreen = () => {
    const navigate = useNavigate();
    const { settings, updateSettings } = useSettings();
    const { user } = useClerk();
    const isOwner = user?.publicMetadata?.role?.toUpperCase() === 'OWNER';
    
    // Default triggers
    const DEFAULT_TRIGGERS = {
        jobBooked: true,
        onMyWay: true,
        jobCompleted: false,
        reviewRequest: true
    };

    const [triggers, setTriggers] = useState(DEFAULT_TRIGGERS);
    const [isSaving, setIsSaving] = useState(false);

    // Load from settings when available
    useEffect(() => {
        if (settings?.marketing_settings?.triggers) {
            setTriggers(prev => ({
                ...prev,
                ...settings.marketing_settings.triggers
            }));
        }
    }, [settings]);

    const [previewTrigger, setPreviewTrigger] = useState(null);

    const TEMPLATE_PREVIEWS = {
        jobBooked: {
            title: 'Job Booked',
            text: 'Hi {{customer.first_name}}, your appointment is confirmed for {{job.date}} at {{job.time}}. Reply YES to confirm or RESCHEDULE if you need to make changes.'
        },
        onMyWay: {
            title: 'On My Way',
            text: 'Hi {{customer.first_name}}, {{technician.name}} is on the way to your property! Expected arrival time: {{arrival.time}}.'
        },
        jobCompleted: {
            title: 'Job Completed',
            text: 'Hi {{customer.first_name}}, thanks for choosing {{business.name}}! Your job has been completed. You can view and pay your invoice here: {{invoice.link}}'
        },
        reviewRequest: {
            title: 'Review Request',
            text: 'Hi {{customer.first_name}}, we hope you were happy with our service! Would you mind taking 30 seconds to leave us a review? It helps a lot! {{review.link}}'
        }
    };

    const toggleTrigger = (key) => {
        setTriggers(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const currentMarketingSettings = settings?.marketing_settings || {};
            await updateSettings({
                marketing_settings: {
                    ...currentMarketingSettings,
                    triggers
                },
                // Also sync top-level workflow settings for these specific toggles
                workflow_auto_review_requests: triggers.reviewRequest,
                workflow_auto_quote_followup: triggers.quoteFollowup
            });
            // Show success logic? For now assume silent success or quick visual feedback
        } catch (error) {
            console.error("Failed to save trigger settings:", error);
            alert("Failed to save settings. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const renderPreviewText = (text) => {
        if (!text) return null;
        
        const parts = text.split(/(\{\{[a-zA-Z0-9._-]+\}\})/g);
        return parts.map((part, index) => {
            if (part.startsWith('{{') && part.endsWith('}}')) {
                return (
                    <span key={index} className="text-primary font-bold bg-blue-50 dark:bg-blue-900/40 px-1 rounded mx-0.5 whitespace-nowrap">
                        {part}
                    </span>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col relative">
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
                <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="text-primary font-semibold text-sm hover:bg-primary/10 px-3 py-1 rounded-lg transition-colors disabled:opacity-50"
                >
                    {isSaving ? 'Saving...' : 'Save'}
                </button>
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
                                <button 
                                    onClick={() => setPreviewTrigger('jobBooked')}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/jobBooked')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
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
                                <button 
                                    onClick={() => setPreviewTrigger('onMyWay')}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/onMyWay')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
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
                                <button 
                                    onClick={() => setPreviewTrigger('jobCompleted')}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/jobCompleted')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-6 px-2">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Follow-ups</h2>
                    <div className="space-y-4">
                        {/* Quote Follow-up */}
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center text-indigo-500">
                                        <span className="material-symbols-outlined">smart_toy</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Smart Quote Follow-up</h3>
                                        <p className="text-xs text-gray-400">AI-drafted nudge for sent quotes</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        data-testid="quote-followup-toggle"
                                        checked={triggers.quoteFollowup || false}
                                        onChange={() => toggleTrigger('quoteFollowup')}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            
                            {triggers.quoteFollowup && (
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                                            Delay (Hours)
                                        </label>
                                        <input 
                                            type="number"
                                            data-testid="quote-followup-delay"
                                            value={settings.workflow_quote_followup_delay_hrs || 48}
                                            onChange={(e) => updateSettings({ workflow_quote_followup_delay_hrs: parseInt(e.target.value) })}
                                            className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />
                                        <p className="text-[10px] text-gray-400">Time to wait after sending quote before drafting follow-up.</p>
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-2 mt-4">
                                <button 
                                    onClick={() => setPreviewTrigger('quoteFollowup')}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/quoteFollowup')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>

                        {/* Review Request */}
                        <div className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-soft border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center text-purple-500">
                                        <span className="material-symbols-outlined">reviews</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 dark:text-white">Review Request</h3>
                                        <p className="text-xs text-gray-400">Post-completion feedback</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        className="sr-only peer" 
                                        data-testid="review-request-toggle"
                                        checked={triggers.reviewRequest}
                                        onChange={() => toggleTrigger('reviewRequest')}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                                </label>
                            </div>

                            {triggers.reviewRequest && (
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-4">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                                            Delay (Hours)
                                        </label>
                                        <input 
                                            type="number"
                                            data-testid="review-request-delay"
                                            value={settings.workflow_review_request_delay_hrs || 2}
                                            onChange={(e) => updateSettings({ workflow_review_request_delay_hrs: parseInt(e.target.value) })}
                                            className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
                                            Review Link (Google/Yelp)
                                        </label>
                                        <input 
                                            type="url"
                                            data-testid="review-request-link"
                                            value={settings.workflow_review_link || ''}
                                            onChange={(e) => updateSettings({ workflow_review_link: e.target.value })}
                                            placeholder="https://g.page/r/your-review-id"
                                            className="w-full p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-background-dark/50 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-2 mt-4">
                                <button 
                                    onClick={() => setPreviewTrigger('reviewRequest')}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm font-semibold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                    Preview
                                </button>
                                <button onClick={() => navigate('/marketing/templates/reviewRequest')} className="flex-1 py-2.5 px-4 rounded-xl bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 border border-primary/20 hover:bg-primary/20 transition-colors">
                                    <span className="material-symbols-outlined text-lg text-primary filled">edit</span>
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {previewTrigger && TEMPLATE_PREVIEWS[previewTrigger] && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div 
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                            onClick={() => setPreviewTrigger(null)}
                        />
                        <div className="relative w-full max-w-sm bg-background-light dark:bg-background-dark rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                             <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                                <h2 className="text-base font-bold text-gray-900 dark:text-white">Preview: {TEMPLATE_PREVIEWS[previewTrigger].title}</h2>
                                <button 
                                    onClick={() => setPreviewTrigger(null)}
                                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-lg">close</span>
                                </button>
                            </div>
                            <div className="p-6">
                                <div className="bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat rounded-2xl p-4 shadow-inner border border-gray-200 dark:border-gray-800 min-h-[150px] flex flex-col justify-end">
                                    <div className="self-start rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[90%] relative bg-[#E7FEDF] dark:bg-[#054740]">
                                        <p className="text-[14px] whitespace-pre-wrap leading-relaxed text-gray-800 dark:text-gray-100 relative z-10">
                                            {renderPreviewText(TEMPLATE_PREVIEWS[previewTrigger].text)}
                                        </p>
                                        <span className="text-[10px] text-gray-500 dark:text-gray-400 float-right mt-1 relative z-10">10:42 AM</span>
                                        <div className="absolute -left-2 top-0 w-3 h-4 bg-[#E7FEDF] dark:bg-[#054740]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
                                    </div>
                                </div>
                                <div className="mt-4 flex justify-end">
                                    <button 
                                        onClick={() => {
                                            navigate(`/marketing/templates/${previewTrigger}`);
                                        }}
                                        className="text-primary text-sm font-bold flex items-center gap-1 hover:text-primary-dark transition-colors"
                                    >
                                        Edit Template
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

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
