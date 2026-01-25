import React from 'react';

const ExportQueryCard = ({ data }) => {
    const {
        fileName = "leads_export_q3.csv",
        fileSize = "142 KB",
        errorCount = 1,
        errorMessage = "Invalid Phone Format",
        errorValue = "+1 23-456-7890x",
        errorRow = 14
    } = data || {};

    return (
        <div className="w-full max-w-[95%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-soft border border-red-100 dark:border-red-900/30 mt-2">
            <div className="bg-red-50 dark:bg-red-950/20 p-4 border-b border-red-100 dark:border-red-900/30">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-1">
                    <span className="material-symbols-outlined text-xl">error</span>
                    <h3 className="font-bold text-sm">Import Failed: {errorCount} invalid row found</h3>
                </div>
                <p className="text-[10px] text-red-600/70 dark:text-red-400/70 uppercase font-bold tracking-tight">Spec-007: Validation sequence interrupted.</p>
            </div>
            <div className="p-4 bg-white dark:bg-surface-dark">
                <div className="flex items-start gap-3 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 mb-4">
                    <span className="text-xs font-mono font-bold text-gray-400">{errorRow}</span>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{errorMessage}</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">Value: "{errorValue}"</p>
                    </div>
                </div>
                <div className="space-y-2">
                    <button className="w-full bg-red-500 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md">
                        <span className="material-symbols-outlined text-lg">build</span> Retry with Fix
                    </button>
                    <button className="w-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 py-3 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-700 flex items-center justify-center gap-2 active:scale-[0.98] transition-all">
                        <span className="material-symbols-outlined text-lg">download</span> Download Error Log
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExportQueryCard;
