import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';

const ConvertRequestCard = ({ tool, data, onExecute, isExecuted = false }) => {
    const [action, setAction] = useState(data?.action === 'quote' ? 'quote' : 'schedule');
    const [assignedTo, setAssignedTo] = useState(data?.assigned_to || '');
    const [price, setPrice] = useState(data?.price || '');
    const [employees, setEmployees] = useState([]);
    const [loadingEmployees, setLoadingEmployees] = useState(false);

    useEffect(() => {
        const fetchEmployees = async () => {
            setLoadingEmployees(true);
            try {
                const empList = await api.listEmployees();
                setEmployees(empList);
            } catch (err) {
                console.error('Failed to fetch employees:', err);
            } finally {
                setLoadingEmployees(false);
            }
        };
        fetchEmployees();
    }, []);

    const handleConfirm = () => {
        onExecute(tool, {
            ...data,
            action: action,
            assigned_to: assignedTo ? parseInt(assignedTo) : undefined,
            price: price ? parseFloat(price) : undefined
        });
    };

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
                        {isExecuted ? 'check_circle' : 'transform'}
                    </span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">
                        {isExecuted ? 'Request Converted' : 'Convert Request'}
                    </span>
                </div>
            </div>

            <div className={`p-4 space-y-4 ${isExecuted ? 'opacity-80 pointer-events-none' : ''}`}>
                {/* Request Summary */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700">
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Request Summary</p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed italic">
                        "{data?.query || 'No summary available'}"
                    </p>
                </div>

                {/* Conversion Type Toggle */}
                <div className="space-y-2">
                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Convert to</p>
                    <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                        <button
                            onClick={() => setAction('quote')}
                            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                                action === 'quote'
                                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                            }`}
                        >
                            <span className="material-icons-round text-sm">request_quote</span>
                            QUOTE
                        </button>
                        <button
                            onClick={() => setAction('schedule')}
                            className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                                action === 'schedule'
                                    ? 'bg-white dark:bg-slate-700 text-primary shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                            }`}
                        >
                            <span className="material-icons-round text-sm">engineering</span>
                            JOB
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Assign To */}
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Assign To</p>
                        <div className="relative">
                            <select
                                value={assignedTo}
                                onChange={(e) => setAssignedTo(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                            >
                                <option value="">Select Professional</option>
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                                ))}
                            </select>
                            <span className="material-icons-round absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">
                                expand_more
                            </span>
                        </div>
                    </div>

                    {/* Initial Value */}
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Initial Value</p>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">$</span>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="0.00"
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-7 pr-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-semibold"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Action */}
            <div className="p-3 pt-0">
                <button
                    onClick={handleConfirm}
                    disabled={isExecuted}
                    className={`w-full font-bold py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] ${
                        isExecuted
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 shadow-none border border-emerald-100 dark:border-emerald-800/50'
                            : 'bg-primary hover:bg-blue-600 text-white hover:shadow-lg'
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>CONVERSION CONFIRMED</span>
                            <span className="material-icons-round">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>CONFIRM CONVERSION</span>
                            <span className="material-icons-round">auto_awesome</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ConvertRequestCard;
