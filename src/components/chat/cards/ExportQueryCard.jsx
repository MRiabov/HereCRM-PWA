import React from 'react';

const ExportQueryCard = ({ data, isExecuted = false }) => {
    const {
        fileName = "export.csv",
        fileSize = "0 KB",
        count = 0,
        downloadUrl = "#"
    } = data || {};

    return (
        <div className="w-full max-w-[95%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-soft border border-gray-100 dark:border-gray-800 mt-2">
            <div className="bg-primary/5 dark:bg-primary/10 p-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2 text-primary mb-1">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                    <h3 className="font-bold text-sm">Export Ready</h3>
                </div>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-tight">Your data has been compiled successfully.</p>
            </div>
            <div className="p-4 bg-white dark:bg-surface-dark">
                <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">description</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">{fileName}</p>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{fileSize} • {count} records</p>
                    </div>
                </div>
                <div className="space-y-2">
                    <a 
                        href={downloadUrl}
                        download
                        className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md"
                    >
                        <span className="material-symbols-outlined text-lg">download</span> Download CSV
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ExportQueryCard;
