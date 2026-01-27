import React from 'react';

const HelpCard = ({ data, onExecute }) => {
    const {
        originalPrompt = "Add job",
        failureReason = "was missing a customer name.",
        fixSuggestion = "\"Add job for [Name] at [Address]\"",
        tip = "You can also say \"Add job for Marcus\" to use a saved contact."
    } = data || {};

    return (
        <div className="w-full flex flex-col gap-4 mt-2">
            <div className="max-w-[90%] bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-800 p-4 rounded-2xl rounded-tl-none shadow-soft">
                <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-orange-500 text-lg">error</span>
                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tight">System Breakdown</span>
                </div>
                <p className="text-[15px] leading-relaxed mb-4 text-gray-700 dark:text-gray-200">
                    Your prompt <span className="font-mono bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm group-hover:bg-primary/10 transition-colors">"{originalPrompt}"</span> {failureReason}
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-primary p-3 rounded-r-xl mb-4">
                    <p className="text-[10px] font-bold text-primary mb-1 uppercase">To fix this, try:</p>
                    <p className="text-sm italic text-gray-600 dark:text-gray-300">
                        {fixSuggestion}
                    </p>
                </div>
                <button 
                    onClick={() => onExecute && onExecute('RetryTool', { suggestion: fixSuggestion })}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl text-sm font-bold active:scale-95 transition-transform shadow-glow"
                >
                    <span className="material-symbols-outlined text-lg">refresh</span> Try Again
                </button>
            </div>

            <div className="flex justify-center">
                <div className="bg-gray-100 dark:bg-gray-800/50 px-4 py-2 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 max-w-[90%]">
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 text-center italic leading-tight">
                        Tip: {tip}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default HelpCard;
