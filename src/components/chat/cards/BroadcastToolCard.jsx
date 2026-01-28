import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';
import EditableField from '../EditableField';

const BroadcastToolCard = ({ tool = 'MassEmailTool', data, onExecute, isExecuted = false }) => {
    const [recipientQuery, setRecipientQuery] = useState(data?.recipient_query || 'all');
    const [channel, setChannel] = useState(data?.channel || 'whatsapp');
    const [template, setTemplate] = useState('');
    const [subject, setSubject] = useState(data?.subject || '');
    const [body, setBody] = useState(data?.body || '');
    const [recipientCount, setRecipientCount] = useState(0);
    const [templates, setTemplates] = useState([]);
    const [isLoadingCount, setIsLoadingCount] = useState(false);
    const [preparedCampaign, setPreparedCampaign] = useState(data?.status === 'prepared' ? data : null);

    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const res = await api.listTemplates();
                setTemplates(res || []);
            } catch (error) {
                console.error('Failed to fetch templates:', error);
            }
        };
        fetchTemplates();
    }, []);

    useEffect(() => {
        const fetchCount = async () => {
            if (!recipientQuery) return;
            setIsLoadingCount(true);
            try {
                const res = await api.previewAudience(recipientQuery, channel);
                setRecipientCount(res.count || 0);
            } catch (error) {
                console.error('Failed to fetch recipient count:', error);
            } finally {
                setIsLoadingCount(false);
            }
        };

        const timer = setTimeout(fetchCount, 500);
        return () => clearTimeout(timer);
    }, [recipientQuery, channel]);

    // Handle incoming data updates (e.g. after MassEmailTool execution)
    useEffect(() => {
        if (data?.status === 'prepared' && data?.campaign_id) {
            setPreparedCampaign(data);
        }
    }, [data]);

    const handleTemplateChange = (e) => {
        const selectedId = e.target.value;
        setTemplate(selectedId);
        const selected = templates.find(t => t.id === parseInt(selectedId));
        if (selected) {
            // WhatsApp templates have components, but standard ones might just have body
            const bodyComponent = selected.components?.find(c => c.type === 'BODY');
            const bodyText = bodyComponent?.text || selected.body || '';
            setBody(bodyText);
            setSubject(selected.name || '');
        }
    };

    const handleConfirm = () => {
        const payload = {
            subject,
            body,
            recipient_query: recipientQuery,
            channel
        };
        onExecute('MassEmailTool', payload);
    };

    const handleBlast = () => {
        if (preparedCampaign?.campaign_id) {
            onExecute('ExecuteBlastTool', { campaign_id: preparedCampaign.campaign_id });
        }
    };

    if (isExecuted && preparedCampaign?.status === 'executed') {
        return (
            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
                <div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="material-icons-round text-green-500 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">rocket_launch</span>
                        <span className="text-xs font-bold text-green-600 dark:text-green-400 tracking-wide uppercase">Broadcast Sent</span>
                    </div>
                </div>
                <div className="p-4 space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        The campaign has been initiated and is being sent in the background.
                    </p>
                    <div className="bg-green-50 dark:bg-green-900/10 p-3 rounded-lg border border-green-100 dark:border-green-900/20">
                        <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                            <span className="material-icons-round text-lg">check_circle</span>
                            <span className="text-sm font-semibold">Campaign #{preparedCampaign.campaign_id} Active</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (preparedCampaign?.status === 'prepared') {
        return (
            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
                <div className="bg-gradient-to-r from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="material-icons-round text-blue-500 text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">campaign</span>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wide uppercase">Broadcast Prepared</span>
                    </div>
                </div>
                <div className="p-4 space-y-4">
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                            <span>Campaign ID</span>
                            <span>Recipients</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                            <span>#{preparedCampaign.campaign_id}</span>
                            <span>{preparedCampaign.recipient_count}</span>
                        </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                        Ready to launch. Click below to start the blast protocol.
                    </p>
                </div>
                <div className="p-3 pt-0">
                    <button 
                        onClick={handleBlast}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <span>Send it Now</span>
                        <span className="material-icons-round text-lg">rocket_launch</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">campaign</span>
                    <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">Mass Marketing</span>
                </div>
                <div className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full">
                    <span className={`material-icons-round text-xs ${isLoadingCount ? 'animate-spin' : ''} text-blue-600 dark:text-blue-400`}>
                        {isLoadingCount ? 'sync' : 'group'}
                    </span>
                    <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300">
                        {recipientCount} contacts
                    </span>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {/* Recipients */}
                <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recipients</label>
                    <EditableField 
                        value={recipientQuery} 
                        onChange={setRecipientQuery}
                        placeholder="e.g. all, Dublin customers..."
                        className="text-sm font-medium text-slate-900 dark:text-white"
                    />
                </div>

                {/* Channel & Template */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Channel</label>
                        <select 
                            value={channel}
                            onChange={(e) => setChannel(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-800/50 border-none rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 outline-none"
                        >
                            <option value="whatsapp">WhatsApp</option>
                            <option value="sms">SMS</option>
                            <option value="email">Email</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Template</label>
                        <select 
                            value={template}
                            onChange={handleTemplateChange}
                            className="w-full bg-slate-50 dark:bg-slate-800/50 border-none rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 outline-none"
                        >
                            <option value="">Select template...</option>
                            {templates.map(t => (
                                <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Message Content */}
                <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Subject / Internal Name</label>
                        <EditableField 
                            value={subject} 
                            onChange={setSubject}
                            placeholder="e.g. Monthly Newsletter"
                            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Message Body</label>
                        <EditableField 
                            value={body} 
                            onChange={setBody}
                            multiline
                            placeholder="Write your message here..."
                            className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                        />
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="p-3 pt-0">
                <button 
                    onClick={handleConfirm}
                    disabled={!body || !recipientQuery || isLoadingCount}
                    className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <span>Confirm Broadcast</span>
                    <span className="material-icons-round text-lg">check_circle</span>
                </button>
            </div>
        </div>
    );
};

export default BroadcastToolCard;
