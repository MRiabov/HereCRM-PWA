import React from 'react';

const AddJobCard = ({ data }) => {
    const {
        customerName = "Unknown Customer",
        service = "Fixed Faucet",
        location = "42 Wallaby Way",
        total = 80,
    } = data || {};

    const formattedTotal = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(total);

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">verified</span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">New Job Draft</span>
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
                        <span className="material-icons-round text-lg">build</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Service</p>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">{service}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">location_on</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                        <p className="text-sm font-medium text-slate-800 dark:text-white">{location}</p>
                    </div>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-700/50 my-2"></div>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Total Estimate</span>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">{formattedTotal}</span>
                </div>
            </div>
            <div className="p-3 pt-0">
                <button className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                    <span>Confirm & Create Job</span>
                    <span className="material-icons-round text-lg">arrow_forward</span>
                </button>
            </div>
        </div>
    );
};

export default AddJobCard;
