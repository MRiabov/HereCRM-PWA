import React, { useState, useEffect, useRef } from 'react';
import EditableField from '../EditableField';
import { api } from '../../../services/api';

const AddExpenseCard = ({ tool = 'AddExpenseTool', data, onExecute, isExecuted = false }) => {
    const [editableData, setEditableData] = useState({
        category: data?.category || 'General',
        date: data?.date || new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        amount: data?.amount || 0,
        description: data?.description || '',
        job_id: data?.job_id || null,
        job_title: data?.job_title || '' // For display purposes
    });

    const [jobSearchTerm, setJobSearchTerm] = useState('');
    const [jobs, setJobs] = useState([]);
    const [showJobDropdown, setShowJobDropdown] = useState(false);
    const [loadingJobs, setLoadingJobs] = useState(false);
    const dropdownRef = useRef(null);

    // Initial sync of job title if we have an ID but no title (rare case from tool, but good compliance)
    useEffect(() => {
        if (editableData.job_id && !editableData.job_title) {
            const fetchJob = async () => {
                try {
                    const job = await api.getJob(editableData.job_id);
                    if (job) {
                        setEditableData(prev => ({
                            ...prev,
                            job_title: job.title || job.description || `Job #${job.id}`
                        }));
                    }
                } catch (e) {
                    console.error("Failed to fetch job details", e);
                }
            };
            fetchJob();
        }
    }, [editableData.job_id]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowJobDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        // Debounce search
        const delayDebounceFn = setTimeout(async () => {
            if (jobSearchTerm.length >= 1) {
                setLoadingJobs(true);
                try {
                    const data = await api.listJobs({ search: jobSearchTerm });
                    // Handle structure where jobs might be grouped or flat
                    const flatJobs = Array.isArray(data) ? data.flatMap(group => group.jobs || []) : [];
                    setJobs(flatJobs.slice(0, 5)); // Limit to 5 results
                    setShowJobDropdown(true);
                } catch (error) {
                    console.error("Error searching jobs:", error);
                } finally {
                    setLoadingJobs(false);
                }
            } else {
                setJobs([]);
                setShowJobDropdown(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [jobSearchTerm]);

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: field === 'amount' ? parseFloat(value) || 0 : value 
        }));
    };

    const selectJob = (job) => {
        setEditableData(prev => ({
            ...prev,
            job_id: job.id,
            job_title: job.title || job.description || `Job #${job.id}`
        }));
        setJobSearchTerm('');
        setShowJobDropdown(false);
    };

    const clearJob = () => {
        setEditableData(prev => ({
            ...prev,
            job_id: null,
            job_title: ''
        }));
    };

    return (
        <div className="flex flex-col items-start gap-1 w-full mt-2">
            {!isExecuted && (
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase">System</span>
                </div>
            )}
            
            {/* Main Card */}
            <div className={`w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden ${isExecuted ? 'opacity-90' : ''}`}>
                {/* Header Section */}
                <div className="bg-primary/5 dark:bg-primary/10 p-4 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Expense Summary</span>
                        <span className="text-[10px] font-medium text-gray-400">ID: #EXP-{data.id || 'NEW'}</span>
                    </div>
                    <div className="mt-3 flex justify-between items-end">
                        <div>
                            <div className="flex items-baseline gap-0.5">
                                <span className="text-2xl font-bold text-gray-900 dark:text-white">$</span>
                                <EditableField 
                                    value={typeof editableData.amount === 'number' ? editableData.amount.toFixed(2) : editableData.amount}
                                    onChange={(val) => handleFieldChange('amount', val)}
                                    type="number"
                                    className="text-2xl font-bold text-gray-900 dark:text-white bg-transparent w-32"
                                />
                            </div>
                            <EditableField 
                                value={editableData.category}
                                onChange={(val) => handleFieldChange('category', val)}
                                className="text-xs font-semibold text-gray-500 uppercase bg-transparent w-full"
                            />
                        </div>
                        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${isExecuted ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                            {isExecuted ? 'Logged' : 'Draft'}
                        </div>
                    </div>
                </div>

                {/* Body Section */}
                <div className="p-4 space-y-4">
                    {/* Link to Job Section */}
                    <div className="relative" ref={dropdownRef}>
                        <label className="text-[10px] font-bold text-gray-400 uppercase mb-1 block">Link to Job</label>
                        {editableData.job_id ? (
                            <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl px-3 py-2 cursor-default">
                                <div className="flex items-center gap-2 overflow-hidden">
                                     <span className="material-symbols-outlined text-primary text-lg">work</span>
                                     <span className="text-sm font-bold text-primary truncate">{editableData.job_title}</span>
                                </div>
                                {!isExecuted && (
                                    <button onClick={clearJob} className="text-gray-400 hover:text-red-500">
                                        <span className="material-symbols-outlined text-sm">close</span>
                                    </button>
                                )}
                            </div>
                        ) : (
                             !isExecuted && (
                                <div className="flex items-center bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/20">
                                    <span className="material-symbols-outlined text-ios-gray text-lg mr-2">search</span>
                                    <input 
                                        className="bg-transparent border-none p-0 text-sm w-full focus:ring-0 text-gray-700 dark:text-gray-300 placeholder:text-gray-400" 
                                        placeholder="Search jobs or customer name..." 
                                        type="text"
                                        value={jobSearchTerm}
                                        onChange={(e) => setJobSearchTerm(e.target.value)}
                                        onFocus={() => jobSearchTerm && setShowJobDropdown(true)}
                                    />
                                    {loadingJobs && (
                                        <div className="animate-spin h-3 w-3 border-2 border-primary border-t-transparent rounded-full ml-2"></div>
                                    )}
                                </div>
                             )
                        )}
                        
                        {/* Job Dropdown */}
                        {showJobDropdown && jobs.length > 0 && !editableData.job_id && (
                            <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 rounded-xl shadow-lg z-10 max-h-48 overflow-y-auto">
                                {jobs.map(job => (
                                    <button
                                        key={job.id}
                                        onClick={() => selectJob(job)}
                                        className="w-full text-left px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-50 dark:border-gray-800 last:border-none flex flex-col gap-0.5"
                                    >
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                            {job.title || job.description || `Job #${job.id}`}
                                        </span>
                                        <span className="text-[10px] text-gray-500 dark:text-gray-400">
                                            {job.customer?.name} • {new Date(job.date || job.scheduled_at).toLocaleDateString()}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                        {showJobDropdown && jobs.length === 0 && jobSearchTerm && !loadingJobs && (
                             <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 rounded-xl shadow-lg z-10 p-3 text-center text-xs text-gray-500">
                                 No jobs found
                             </div>
                        )}
                    </div>

                    {/* Attach Receipt Button */}
                    <button 
                        onClick={() => onExecute && onExecute('AttachReceiptTool', editableData)}
                        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all shadow-lg ${
                            isExecuted 
                            ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 shadow-none cursor-default'
                            : 'bg-primary text-white shadow-primary/20 active:scale-[0.98]'
                        }`}
                        disabled={isExecuted}
                    >
                        <span className="material-symbols-outlined text-xl">photo_camera</span>
                        {isExecuted ? 'Receipt Attached' : 'Attach Receipt'}
                    </button>
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 dark:bg-gray-800/50 p-3 px-4 flex justify-between items-center">
                    <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
                        {editableData.date}, {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                    <button className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                        Full Details <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                    </button>
                </div>
            </div>

            {/* Action Buttons (Outside Card) */}
            {!isExecuted && (
                <div className="flex gap-2 pt-1 ml-1">
                    <button 
                         onClick={() => onExecute(tool, editableData)}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-xs font-semibold text-gray-600 dark:text-gray-300 shadow-sm active:bg-gray-50 dark:active:bg-gray-800 transition-colors"
                    >
                        <span className="material-symbols-outlined text-base">check</span>
                        Confirm Expense
                    </button>
                    <button 
                        onClick={() => onExecute('UndoTool', { tool: tool, data: data })}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-xs font-semibold text-red-500 shadow-sm active:bg-red-50 dark:active:bg-red-900/20 transition-colors"
                    >
                        <span className="material-symbols-outlined text-base">undo</span>
                        Undo
                    </button>
                </div>
            )}
        </div>
    );
};

export default AddExpenseCard;
