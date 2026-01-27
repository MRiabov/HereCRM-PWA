import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { api } from '../services/api';

const DEFAULT_TEMPLATES = {
    jobBooked: {
        name: 'Job Booked Confirmation',
        text: 'Hi {{customer.first_name}}, your appointment is confirmed for {{job.date}} at {{job.time}}. Reply YES to confirm or RESCHEDULE if you need to make changes.'
    },
    onMyWay: {
        name: 'Technician On My Way',
        text: 'Hi {{customer.first_name}}, {{technician.name}} is on the way to your property! Expected arrival time: {{arrival.time}}.'
    },
    jobCompleted: {
        name: 'Job Completed & Invoice',
        text: 'Hi {{customer.first_name}}, thanks for choosing {{business.name}}! Your job has been completed. You can view and pay your invoice here: {{invoice.link}}'
    },
    reviewRequest: {
        name: 'Review Request',
        text: 'Hi {{customer.first_name}}, we hope you were happy with our service! Would you mind taking 30 seconds to leave us a review? It helps a lot! {{review.link}}'
    }
};

const toMetaName = (name) => name.toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/_+/g, '_');

const MessageTemplateScreen = () => {
    const navigate = useNavigate();
    const { templateId } = useParams();
    const { settings, updateSettings } = useSettings();
    
    const [templateName, setTemplateName] = useState('New Template');
    const [messageText, setMessageText] = useState('Hi {{customer.first_name}}, ...');
    const [status, setStatus] = useState('DRAFT');
    const [isSaving, setIsSaving] = useState(false);
    const [showVariables, setShowVariables] = useState(false);
    const [backendTemplates, setBackendTemplates] = useState([]);
    const [rejectionReason, setRejectionReason] = useState(null);

    // Fetch backend templates on mount
    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const data = await api.listTemplates();
                setBackendTemplates(data);
            } catch (err) {
                console.error("Failed to fetch templates:", err);
            }
        };
        fetchTemplates();
        
        // Refresh every 5s if pending
        const interval = setInterval(async () => {
             // Only if we found a pending template currentl vieiwing
             // But simpler to just refresh list
             await fetchTemplates();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Determine which template source to use: Backend > Settings > Default
        
        let loaded = false;
        
        // 1. Try to find in backend templates
        // We need a way to link current view to backend template.
        // We use name normalization.
        
        let targetName = null;
        if (DEFAULT_TEMPLATES[templateId]) {
            targetName = DEFAULT_TEMPLATES[templateId].name;
        } else if (settings?.marketing_settings?.templates?.[templateId]) {
             targetName = settings.marketing_settings.templates[templateId].name;
        }

        if (targetName) {
            const metaName = toMetaName(targetName);
            const found = backendTemplates.find(t => t.name === metaName || t.name === targetName);
            
            if (found) {
                setTemplateName(found.name); // Keeps snake_case if from backend
                // Backend stores components, we need to reconstruct text or use what we successfully saved locally?
                // Reconstructing strict text from components is hard if we lost mapping.
                // However, 'settings' should have the latest draft text.
                // If backend status is APPROVED, we should probably lock editing or show backend content.
                // For simplified flow: We trust 'settings' for the TEXT content (Draft), 
                // and 'backend' for STATUS.
                
                setStatus(found.status);
                setRejectionReason(found.rejection_reason);
                loaded = true;
                
                // If text is empty in settings but exists in backend (edge case), we might want to use backend components
                // But parsing back is complex. We'll rely on settings being up to date.
            }
        }
        
        if (!loaded) {
            // 2. Try settings (Draft)
            const savedTemplates = settings?.marketing_settings?.templates || {};
            if (savedTemplates[templateId]) {
                setTemplateName(savedTemplates[templateId].name);
                setMessageText(savedTemplates[templateId].text);
                setStatus(savedTemplates[templateId].status || 'DRAFT');
            } 
            // 3. Fallback to defaults
            else if (DEFAULT_TEMPLATES[templateId]) {
                setTemplateName(DEFAULT_TEMPLATES[templateId].name);
                setMessageText(DEFAULT_TEMPLATES[templateId].text);
                setStatus('DRAFT');
            } else if (templateId === 'new') {
                setTemplateName('Service Appointment Reminder');
                setMessageText('Hi {{customer.first_name}}, this is a reminder for your {{job.type}} scheduled on {{job.date}} at {{job.time}}. \n\nSee you soon!');
                setStatus('DRAFT');
            }
        }
    }, [templateId, settings, backendTemplates]);

    // Variable groups defined here...
    const variableGroups = [
        {
            title: 'Customer',
            icon: 'person',
            variables: [
                { name: 'customer.name', label: 'Full Name' },
                { name: 'customer.first_name', label: 'First Name' },
                { name: 'customer.phone', label: 'Phone Number' },
                { name: 'customer.address', label: 'Address' },
            ]
        },
        {
            title: 'Job',
            icon: 'work',
            variables: [
                { name: 'job.type', label: 'Job Title/Type' },
                { name: 'job.date', label: 'Scheduled Date' },
                { name: 'job.time', label: 'Scheduled Time' },
                { name: 'job.total', label: 'Total Amount' },
            ]
        },
        {
            title: 'Business',
            icon: 'store',
            variables: [
                { name: 'business.name', label: 'Company Name' },
                { name: 'business.phone', label: 'Company Phone' },
            ]
        }
    ];

    const saveToSettings = async (newStatus) => {
        const currentMarketingSettings = settings?.marketing_settings || {};
        const currentTemplates = currentMarketingSettings.templates || {};
        
        await updateSettings({
            marketing_settings: {
                ...currentMarketingSettings,
                templates: {
                    ...currentTemplates,
                    [templateId]: {
                        name: templateName,
                        text: messageText,
                        status: newStatus || status
                    }
                }
            }
        });
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await saveToSettings('DRAFT');
            setStatus('DRAFT'); // Force local status to draft if only saving draft
        } catch (error) {
            console.error("Failed to save draft:", error);
            alert("Failed to save draft.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleSubmitForVerification = async () => {
        if (status === 'APPROVED') return;
        setIsSaving(true);
        try {
            // 1. Save draft first
            await saveToSettings('PENDING');
            
            // 2. Convert to Meta Components
            const metaName = toMetaName(templateName);
            let metaBodyText = messageText;
            const variables = [];
            
            // Replace {{var}} with {{1}}, {{2}} and collect variables
            let varIndex = 1;
            metaBodyText = metaBodyText.replace(/\{\{([a-zA-Z0-9._-]+)\}\}/g, (match, p1) => {
                variables.push(p1);
                return `{{${varIndex++}}}`;
            });

            // 3. Call API
            const category = 'UTILITY'; // Default or infer?
            
            const components = [
                {
                    type: "BODY",
                    text: metaBodyText,
                     example: {
                        body_text: [ variables.map(v => "example") ] // Dummy example for now
                    }
                }
            ];

            await api.createTemplate({
                name: metaName,
                category: category,
                components: components,
                language: 'en_US'
            });
            
            // 4. Force sync to get latest status (optional, but good)
            setStatus('PENDING');
            await api.syncTemplates();

        } catch (error) {
            console.error("Failed to submit template:", error);
            alert("Failed to submit template: " + (error.message || "Unknown error"));
            setStatus('DRAFT'); // Revert
        } finally {
            setIsSaving(false);
        }
    };

    const renderPreviewText = (text) => {
        if (!text) return null;
        
        // Updated regex to support dot notation {{variable.field}}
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
        <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark overflow-hidden">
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
                         <p className="text-[10px] text-gray-400 mt-1 ml-1">Meta name: {toMetaName(templateName)}</p>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Channel</label>
                        <div className="flex items-center gap-2 cursor-default opacity-80 w-full bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-base outline-none">
                            <span className="material-symbols-outlined text-green-500 filled text-xl">chat</span>
                            <span className="font-medium text-gray-900 dark:text-white">WhatsApp Business</span>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-1.5 ml-1">
                            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message Text</label>
                            <button 
                                onClick={() => setShowVariables(true)}
                                className="flex items-center gap-1 text-[10px] font-bold text-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 px-2 py-1 rounded-lg transition-colors"
                            >
                                <span className="material-symbols-outlined text-sm">data_object</span>
                                Available Variables
                            </button>
                        </div>

                        <textarea 
                            className="ios-input font-medium w-full bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-base min-h-[120px] focus:ring-2 focus:ring-primary focus:border-transparent transition-all" 
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                            placeholder="Enter your message template here..."
                            disabled={status === 'APPROVED' || status === 'PENDING'}
                        />
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex items-center justify-between mb-3 px-1">
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message Preview</label>
                        <span className="text-[10px] bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-300">Live</span>
                    </div>
                    <div className="bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat rounded-2xl p-6 shadow-inner border border-gray-200 dark:border-gray-800 min-h-[200px] flex flex-col justify-end">
                        <div className="self-start rounded-2xl rounded-tl-none p-3 shadow-sm max-w-[85%] relative bg-[#E7FEDF] dark:bg-[#054740]">
                            <p className="text-[15px] whitespace-pre-wrap leading-relaxed text-gray-800 dark:text-gray-100 relative z-10">
                                {renderPreviewText(messageText)}
                            </p>
                            <span className="text-[10px] text-gray-500 dark:text-gray-400 float-right mt-1 relative z-10">10:42 AM</span>
                             <div className="absolute -left-2 top-0 w-3 h-4 bg-[#E7FEDF] dark:bg-[#054740]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}></div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-soft mb-8">
                    <h3 className="font-bold text-sm mb-4 text-gray-900 dark:text-white">Meta Verification Status</h3>
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                status === 'APPROVED' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 
                                status === 'PENDING' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' :
                                status === 'REJECTED' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' :
                                'bg-gray-100 dark:bg-gray-900/30 text-gray-600'
                            }`}>
                                <span className="material-symbols-outlined filled">
                                    {status === 'APPROVED' ? 'check_circle' : 
                                     status === 'PENDING' ? 'schedule' : 
                                     status === 'REJECTED' ? 'cancel' : 'history_edu'}
                                </span>
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white capitalize">{status.toLowerCase()}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                    {status === 'APPROVED' ? 'Ready for broadcast' : 
                                     status === 'PENDING' ? 'Waiting for Meta review' : 
                                     status === 'REJECTED' ? 'Rejected by Meta' :
                                     'Draft template'}
                                </p>
                            </div>
                        </div>
                        <button className="text-primary text-sm font-semibold">View Logs</button>
                    </div>
                    
                    {status === 'REJECTED' && rejectionReason && (
                        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-xs text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
                            <strong>Reason:</strong> {rejectionReason}
                        </div>
                    )}
                    
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            onClick={handleSave}
                            disabled={isSaving || status === 'APPROVED' || status === 'PENDING'}
                            className="bg-surface-light dark:bg-surface-dark hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold py-4 rounded-xl border border-gray-200 dark:border-gray-700 transition-all transform active:scale-[0.98] disabled:opacity-50"
                        >
                            Save Draft
                        </button>
                        <button 
                            onClick={handleSubmitForVerification}
                            disabled={isSaving || status === 'APPROVED' || status === 'PENDING'}
                            className={`flex items-center justify-center gap-2 font-bold py-4 rounded-xl shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:shadow-none ${
                                status === 'APPROVED' ? 'bg-gray-200 dark:bg-gray-700 text-gray-500' : 'bg-primary text-white shadow-blue-500/30 hover:bg-primary-dark'
                            }`}
                        >
                            <span className="material-symbols-outlined text-xl">
                                {status === 'APPROVED' ? 'verified' : 'send'}
                            </span>
                            {status === 'APPROVED' ? 'Verified' : 'Submit'}
                        </button>
                    </div>
                </div>
            </main>

            {/* Variables Modal */}
            {showVariables && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
                    <div 
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                        onClick={() => setShowVariables(false)}
                    />
                    <div className="relative w-full max-w-lg bg-background-light dark:bg-background-dark rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Insert Variable</h2>
                            <button 
                                onClick={() => setShowVariables(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto no-scrollbar space-y-8">
                            {variableGroups.map((group) => (
                                <div key={group.title}>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="material-symbols-outlined text-primary text-xl filled">{group.icon}</span>
                                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">{group.title}</h3>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        {group.variables.map((variable) => (
                                            <button 
                                                key={variable.name}
                                                onClick={() => {
                                                    setMessageText(prev => prev + ` {{${variable.name}}}`);
                                                    setShowVariables(false);
                                                }}
                                                className="text-left p-4 rounded-2xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-md transition-all group"
                                            >
                                                <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                                                    {`{{${variable.name}}}`}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{variable.label}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MessageTemplateScreen;
