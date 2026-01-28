import React, { useState } from 'react';
import EditableField from '../EditableField';

/**
 * SendStatusCard - A custom UI card for sending status updates to customers.
 * Based on designer files and mapped to SendStatusTool.
 */
const SendStatusCard = ({ data, onExecute, isExecuted = false }) => {
    const [selectedTemplate, setSelectedTemplate] = useState('on_way');
    const [eta, setEta] = useState(data?.etaMinutes || 30);
    const [customerName, setCustomerName] = useState(data?.customer_name || data?.query || "Margaret Ann");
    const [customerPhone, setCustomerPhone] = useState(data?.customer_phone || "+1 555-0123");
    const [sendViaSms, setSendViaSms] = useState(true);

    const templates = [
        { id: 'on_way', label: 'On my way' },
        { id: 'running_late', label: 'Running late' },
        { id: 'finish_job', label: 'Job Finished' },
    ];

    const handleSend = () => {
        let message = "";
        if (selectedTemplate === 'running_late') {
            message = `Running ${eta} mins late`;
        } else if (selectedTemplate === 'on_way') {
            message = `On my way. ETA: ${eta} mins`;
        } else if (selectedTemplate === 'finish_job') {
            message = "Job finished!";
        }

        if (onExecute) {
            onExecute('SendStatusTool', {
                query: customerName || customerPhone,
                status_type: selectedTemplate,
                message_content: message,
                customer_phone: customerPhone
            });
        }
    };

    return (
        <div className="bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-2xl shadow-soft overflow-hidden w-full mt-2">
            <div className="bg-gray-50 dark:bg-gray-800/80 px-4 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">send_to_mobile</span>
                    <span className="text-gray-900 dark:text-white font-bold text-sm tracking-wide uppercase">Send Status Update</span>
                </div>
            </div>
            
            <div className="p-4 flex flex-col gap-5">
                {/* Templates */}
                <div>
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block px-1">Choose Template</label>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {templates.map(t => (
                            <button
                                key={t.id}
                                disabled={isExecuted}
                                onClick={() => setSelectedTemplate(t.id)}
                                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                                    selectedTemplate === t.id
                                        ? 'bg-primary/10 border-primary text-primary shadow-sm'
                                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                                } ${isExecuted ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ETA Slider */}
                {selectedTemplate !== 'finish_job' && (
                    <div>
                        <div className="flex justify-between items-center mb-2 px-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ETA (Minutes)</label>
                            <span className="text-sm font-bold text-primary">{eta} mins</span>
                        </div>
                        <div className="px-2">
                            <input
                                className="w-full"
                                max="60"
                                min="15"
                                step="15"
                                type="range"
                                value={eta}
                                disabled={isExecuted}
                                onChange={(e) => setEta(parseInt(e.target.value))}
                            />
                            <div className="flex justify-between mt-2 px-1">
                                <span className="text-[10px] text-gray-400 font-medium">15</span>
                                <span className="text-[10px] text-gray-400 font-medium">30</span>
                                <span className="text-[10px] text-gray-400 font-medium">45</span>
                                <span className="text-[10px] text-gray-400 font-medium">60</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Customer Info */}
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-500">
                        <span className="material-symbols-outlined">person</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-1">
                            <EditableField 
                                value={customerName}
                                onChange={(val) => !isExecuted && setCustomerName(val)}
                                className="text-xs font-bold text-gray-900 dark:text-white"
                            />
                        </div>
                        <EditableField 
                            value={customerPhone}
                            onChange={(val) => !isExecuted && setCustomerPhone(val)}
                            className="text-[11px] text-gray-500"
                        />
                    </div>
                    <span className="material-symbols-outlined text-gray-400 text-sm">edit</span>
                </div>

                {/* Toggle - Send via SMS */}
                <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-gray-400 text-lg">textsms</span>
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">Send via SMS/WhatsApp</span>
                    </div>
                    <button 
                        disabled={isExecuted}
                        onClick={() => setSendViaSms(!sendViaSms)}
                        className={`w-10 h-6 rounded-full relative flex items-center p-1 transition-colors ${sendViaSms ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'} ${isExecuted ? 'opacity-50' : ''}`}
                    >
                        <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${sendViaSms ? 'ml-auto' : 'ml-0'}`}></div>
                    </button>
                </div>

                {/* Send Button */}
                <button 
                    disabled={isExecuted}
                    onClick={handleSend}
                    className={`w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] ${isExecuted ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
                >
                    <span className="material-symbols-outlined text-xl">send</span>
                    {isExecuted ? 'Update Sent' : 'Send Update'}
                </button>
            </div>
        </div>
    );
};

export default SendStatusCard;
