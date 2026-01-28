import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const NewCampaignScreen = () => {
    const navigate = useNavigate();
    const [selectedChannel, setSelectedChannel] = useState('WHATSAPP');
    const [selectedTemplate, setSelectedTemplate] = useState('service_reminder');
    const [confirmationText, setConfirmationText] = useState('');
    const [recipientQuery, setRecipientQuery] = useState('ALL');
    const [customQuery, setCustomQuery] = useState('');
    const [audience, setAudience] = useState({ count: 0, samples: [] });
    const [loading, setLoading] = useState(false);
    const [sending, setSending] = useState(false);

    useEffect(() => {
        const fetchPreview = async () => {
            try {
                const query = recipientQuery === 'CUSTOM' ? customQuery : recipientQuery;
                if (recipientQuery === 'CUSTOM' && !customQuery) {
                    setAudience({ count: 0, samples: [] });
                    return;
                }
                const data = await api.previewAudience(query, selectedChannel);
                setAudience(data);
            } catch (err) {
                console.error('Error fetching preview:', err);
            }
        };
        
        // Debounce for custom query
        if (recipientQuery === 'CUSTOM') {
            const timeoutId = setTimeout(fetchPreview, 300);
            return () => clearTimeout(timeoutId);
        } else {
            fetchPreview();
        }
    }, [recipientQuery, customQuery, selectedChannel]);

    const handleSend = async () => {
        if (confirmationText !== 'EXECUTE') return;
        
        try {
            setSending(true);
            const query = recipientQuery === 'CUSTOM' ? customQuery : recipientQuery;
            const campaign = await api.createCampaign({
                name: `Campaign: ${selectedTemplate}`,
                channel: selectedChannel,
                body: "Template body would go here", // In real app, fetch template content
                subject: "Notification",
                recipient_query: query
            });
            
            await api.executeCampaign(campaign.id);
            navigate('/marketing');
        } catch (err) {
            alert('Failed to send campaign: ' + err.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-primary">
                        <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                    </button>
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-glow">
                        <span className="material-symbols-outlined filled">campaign</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Broadcast</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Campaign Manager</p>
                    </div>
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-2xl">settings</span>
                </button>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-40">
                <section className="p-6">
                    <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">1. Recipients</h2>
                    <div className="bg-gray-200/50 dark:bg-gray-800 p-1 rounded-xl flex items-center">
                        <button 
                            onClick={() => setRecipientQuery('ALL')}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${recipientQuery === 'ALL' ? 'bg-white dark:bg-surface-dark shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            All Leads
                        </button>
                        <button 
                            onClick={() => setRecipientQuery('CONVERTED')}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${recipientQuery === 'CONVERTED' ? 'bg-white dark:bg-surface-dark shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            Converted
                        </button>
                        <button 
                            onClick={() => setRecipientQuery('CUSTOM')}
                            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${recipientQuery === 'CUSTOM' ? 'bg-white dark:bg-surface-dark shadow-sm text-primary' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            Custom
                        </button>
                    </div>

                    {recipientQuery === 'CUSTOM' && (
                        <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                                <input 
                                    type="text"
                                    className="w-full bg-white dark:bg-gray-800 border-2 border-primary/20 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="e.g. 'Customers in Dublin' or 'Lost leads'"
                                    value={customQuery}
                                    onChange={(e) => setCustomQuery(e.target.value)}
                                    autoComplete="off"
                                    autoFocus
                                />
                            </div>
                        </div>
                    )}

                    <div className="mt-4 flex items-center gap-2 bg-blue-50 dark:bg-primary/10 p-3 rounded-xl border border-primary/20">
                        <span className="material-symbols-outlined text-primary text-xl">groups</span>
                        <span className="text-sm font-medium text-primary">Targeting {audience.count} active leads</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 px-1">
                        Including: <span className="font-medium text-gray-600 dark:text-gray-300">{audience.samples.join(', ')}</span> {audience.count > 3 && `and ${audience.count - 3} others`}
                    </p>
                </section>

                <section className="px-6 pb-6">
                    <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">2. Channel</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <button 
                            onClick={() => setSelectedChannel('EMAIL')}
                            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border shadow-sm transition-all ${
                                selectedChannel === 'EMAIL' 
                                ? 'bg-white dark:bg-surface-dark border-2 border-primary shadow-soft relative' 
                                : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700'
                            }`}
                        >
                            <span className={`material-symbols-outlined ${selectedChannel === 'EMAIL' ? 'text-primary filled' : 'text-gray-400'}`}>mail</span>
                            <span className={`text-xs font-bold ${selectedChannel === 'EMAIL' ? 'text-primary' : 'text-gray-600 dark:text-gray-300'}`}>Email</span>
                        </button>

                        <button 
                            onClick={() => setSelectedChannel('WHATSAPP')}
                            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border shadow-sm transition-all relative ${
                                selectedChannel === 'WHATSAPP' 
                                ? 'bg-white dark:bg-surface-dark border-2 border-primary shadow-soft' 
                                : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700'
                            }`}
                        >
                             <div className="absolute -top-2 -right-1 bg-green-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                                <span className="material-symbols-outlined text-[10px] filled">verified</span> VERIFIED
                            </div>
                            <span className={`material-symbols-outlined ${selectedChannel === 'WHATSAPP' ? 'text-primary filled' : 'text-primary'}`}>chat_bubble</span>
                            <span className={`text-xs font-bold text-primary`}>WhatsApp</span>
                        </button>

                        <button 
                            onClick={() => setSelectedChannel('SMS')}
                            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border shadow-sm transition-all ${
                                selectedChannel === 'SMS' 
                                ? 'bg-white dark:bg-surface-dark border-2 border-primary shadow-soft relative' 
                                : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700'
                            }`}
                        >
                            <span className={`material-symbols-outlined ${selectedChannel === 'SMS' ? 'text-primary filled' : 'text-gray-400'}`}>sms</span>
                            <span className={`text-xs font-bold ${selectedChannel === 'SMS' ? 'text-primary' : 'text-gray-600 dark:text-gray-300'}`}>SMS</span>
                        </button>
                    </div>
                </section>

                <section className="px-6 pb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">3. Template Selection</h2>
                        <button onClick={() => navigate('/marketing/templates/new')} className="text-xs font-bold text-primary flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">add</span> Create New
                        </button>
                    </div>
                    <div className="space-y-3">
                        <div 
                            onClick={() => setSelectedTemplate('service_reminder')}
                            className={`bg-white dark:bg-surface-dark border-2 p-4 rounded-2xl relative transition-all ${
                                selectedTemplate === 'service_reminder' ? 'border-primary/20 ring-2 ring-primary/10' : 'border-gray-100 dark:border-gray-800'
                            }`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-gray-900 dark:text-white">Service Reminder</h3>
                                <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-600 px-2 py-0.5 rounded-full font-bold">Approved</span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 italic">"Hi {'{{name}}'}, it's been 6 months since your last AC service..."</p>
                            <div className="mt-3 flex items-center gap-4">
                                <span className="text-[10px] text-gray-400 flex items-center gap-1"><span className="material-symbols-outlined text-xs">analytics</span> 92% Delivery</span>
                                <span className="text-[10px] text-gray-400 flex items-center gap-1"><span className="material-symbols-outlined text-xs">touch_app</span> 14% CTR</span>
                            </div>
                        </div>

                        <div 
                            onClick={() => setSelectedTemplate('holiday_promo')}
                            className={`bg-white dark:bg-surface-dark border p-4 rounded-2xl transition-all opacity-70 ${
                                selectedTemplate === 'holiday_promo' ? 'border-primary' : 'border-gray-100 dark:border-gray-800'
                            }`}
                        >
                        {/* Note: In real app, remove opacity-70 when selected, maybe. Keeping designer style for now but making it clickable. */}
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-gray-900 dark:text-white">Holiday Promo</h3>
                                <span className="text-[10px] bg-green-100 dark:bg-green-900/30 text-green-600 px-2 py-0.5 rounded-full font-bold">Approved</span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">"Season's greetings! Enjoy 20% off all maintenance packages..."</p>
                        </div>
                        
                         <div className="bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 p-4 rounded-2xl opacity-70">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-gray-900 dark:text-white">Invoice Follow-up</h3>
                                <span className="text-[10px] bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 px-2 py-0.5 rounded-full font-bold">Pending Meta Review</span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">"This is a courtesy reminder regarding invoice #{'{{id}}'}..."</p>
                        </div>
                    </div>
                </section>
            </main>

            <div className="absolute bottom-0 w-full bg-white/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 p-6 z-40">
                <div className="flex justify-between mb-4">
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Total Recipients</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">428 Contacts</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-400 uppercase">Estimated Cost</p>
                        <p className="text-lg font-bold text-primary">$12.84</p>
                    </div>
                </div>
                <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Type "EXECUTE" to confirm
                    </label>
                    <input 
                        type="text"
                        className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-xl px-4 py-3 text-sm font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-primary placeholder-gray-400 outline-none transition-all"
                        placeholder="EXECUTE"
                        value={confirmationText}
                        onChange={(e) => setConfirmationText(e.target.value)}
                        autoComplete="off"
                    />
                </div>
                <button 
                    disabled={confirmationText !== 'EXECUTE' || sending}
                    onClick={handleSend}
                    className={`w-full font-bold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
                        confirmationText === 'EXECUTE' && !sending
                        ? 'bg-primary hover:bg-primary-dark text-white shadow-blue-500/30' 
                        : 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                    }`}
                >
                    {sending ? (
                        <>
                            <span className="material-symbols-outlined animate-spin">refresh</span>
                            Starting Blast...
                        </>
                    ) : (
                        <>
                            <span className="material-symbols-outlined filled">send</span>
                            Send Broadcast
                        </>
                    )}
                </button>
                <p className="text-center text-[10px] text-gray-400 mt-4">Scheduled for immediate delivery via WhatsApp Business API</p>
            </div>
        </div>
    );
};

export default NewCampaignScreen;
