import React from 'react';

const QuoteReadyCard = ({ data }) => {
    const {
        quoteId = "Q-8821",
        customerName = "Margaret Thompson",
        customerType = "Residential Property",
        total = 100,
        itemsSummary = "1x Window Cleaning"
    } = data || {};

    const formatCurrency = (amount) => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 border-b border-blue-100 dark:border-blue-800/50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                    <span className="material-symbols-outlined text-xl">description</span>
                    <span className="text-sm font-bold">Quote Generated</span>
                </div>
                <span className="text-[10px] font-bold text-primary bg-white dark:bg-surface-dark px-2 py-0.5 rounded shadow-sm">#{quoteId}</span>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm">{customerName}</h3>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-medium">{customerType}</p>
                    </div>
                    <div className="text-right">
                        <span className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrency(total)}</span>
                    </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-2.5 rounded-xl mb-4">
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-600 dark:text-gray-400">{itemsSummary}</span>
                        <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(total)}</span>
                    </div>
                </div>
                <div className="flex gap-2 mb-3">
                    <button className="flex-1 bg-[#25D366] text-white py-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-md">
                        Send via WhatsApp
                    </button>
                    <button className="flex-1 bg-primary text-white py-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-md">
                        Email Quote
                    </button>
                </div>
                <button className="w-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 py-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-2 border border-gray-100 dark:border-gray-700 active:bg-gray-100 transition-colors">
                    <span className="material-symbols-outlined text-sm">edit</span> Edit Line Items
                </button>
            </div>
        </div>
    );
};

export default QuoteReadyCard;
