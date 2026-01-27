import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfitabilityCard = ({ data }) => {
    const navigate = useNavigate();
    const {
        jobId = "500",
        jobTitle = "Kitchen Renovation",
        completionDate = "Oct 24, 2023",
        revenue = 450,
        expenses = 120,
        laborCost = 150,
        netProfit = 180
    } = data || {};

    const formatCurrency = (amount) => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);

    return (
        <div className="w-full bg-white dark:bg-surface-dark p-1 rounded-2xl rounded-tl-none shadow-soft border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 border-b border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Job Profitability</span>
                    <span className="text-[10px] font-bold text-primary bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">ID: #{jobId}</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 dark:text-white mt-1">{jobTitle}</h3>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">Completed: {completionDate}</p>
            </div>
            <div className="p-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Total Revenue</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(revenue)}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-red-500">
                    <span className="text-gray-600 dark:text-gray-300">Expenses</span>
                    <span className="font-semibold">-{formatCurrency(expenses)}</span>
                </div>
                <div className="flex justify-between items-center text-sm text-red-500 pb-3 border-b border-dashed border-gray-200 dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-300">Labor Cost</span>
                    <span className="font-semibold">-{formatCurrency(laborCost)}</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Net Profit</span>
                    <div className="bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-lg">
                        <span className="text-base font-bold text-green-600 dark:text-green-400">{formatCurrency(netProfit)}</span>
                    </div>
                </div>
            </div>
            <button 
                onClick={() => navigate('/ledger')}
                className="w-full py-3 text-center border-t border-gray-100 dark:border-gray-700 text-sm font-bold text-primary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
                View Full Ledger
            </button>
        </div>
    );
};

export default ProfitabilityCard;
