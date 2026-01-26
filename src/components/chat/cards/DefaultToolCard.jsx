import React from 'react';

const DefaultToolCard = ({ tool, data, onExecute }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">settings</span>
                    <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">{tool.replace('Tool', '')}</span>
                </div>
            </div>
            <div className="p-4 space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                    This tool ({tool}) is ready to be executed with the following data:
                </p>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                    <pre className="text-xs overflow-auto max-h-40">
                        {JSON.stringify(data, null, 2)}
                    </pre>
                </div>
            </div>
            <div className="p-3 pt-0">
                <button 
                    onClick={() => onExecute(tool, data)}
                    className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                    <span>Execute {tool.replace('Tool', '')}</span>
                    <span className="material-icons-round text-lg">play_arrow</span>
                </button>
            </div>
        </div>
    );
};

export default DefaultToolCard;
