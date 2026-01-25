import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChatJobCard = ({ data }) => {
    const navigate = useNavigate();
    
    // Default values if data is missing (fallback for safety)
    const {
        customerName = "Unknown Customer",
        jobType = "Service",
        estimate = 0,
        address = "No location",
        status = "Draft"
    } = data || {};

    const formattedEstimate = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(estimate);

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">verified</span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">New Job {status}</span>
                </div>
                <button className="text-xs font-medium text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-1">
                    Edit <span className="material-icons-round text-[14px]">edit</span>
                </button>
            </div>
            <div className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">person</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Customer</p>
                        <p className="text-sm font-semibold text-slate-800 dark:text-white">{customerName}</p>
                    </div>
                </div>
                
                 <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">location_on</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                        <p className="text-sm text-slate-800 dark:text-white line-clamp-2">{address}</p>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-700/50">
                    <div>
                         <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Job Type</p>
                         <p className="text-sm font-medium text-slate-800 dark:text-white">{jobType}</p>
                    </div>
                    <div className="text-right">
                        <span className="text-sm text-slate-500 dark:text-slate-400 block">Total Estimate</span>
                        <span className="text-xl font-bold text-slate-900 dark:text-white">{formattedEstimate}</span>
                    </div>
                </div>
            </div>
            <div className="p-3 pt-0">
                <button onClick={() => navigate('/schedule')} className="w-full bg-primary hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                    <span>Confirm & Create Job</span>
                    <span className="material-icons-round text-lg">arrow_forward</span>
                </button>
            </div>
        </div>
    );
};

export default ChatJobCard;
