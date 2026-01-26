import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useUser } from '@clerk/clerk-react';

const LedgerScreen = () => {
    const navigate = useNavigate();
    const { user } = useUser();
    const [activeTab, setActiveTab] = useState('payroll'); // 'payroll' or 'expenses'
    const [expenses, setExpenses] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [expensesData, employeesData] = await Promise.all([
                    api.listExpenses(),
                    api.listEmployees()
                ]);
                setExpenses(expensesData);
                setEmployees(employeesData);
                if (employeesData.length === 0) {
                    setActiveTab('expenses');
                }
            } catch (error) {
                console.error('Error fetching ledger data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };
        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMenuOpen]);

    const totalPayroll = 4820.50; // Mock total
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const handleBack = () => {
        navigate(-1);
    };

    const handleMarkAsPaid = (employeeName) => {
        alert(`Marked payroll as paid for ${employeeName}`);
    };

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Header */}
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={handleBack} className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-primary/30 active:scale-95 transition-transform">
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Ledger</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Payroll & Expenses</p>
                    </div>
                </div>
                <div className="relative" ref={menuRef}>
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300 active:scale-95"
                    >
                        <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50 animate-dropdown origin-top-right">
                            <button 
                                onClick={() => navigate('/settings/quickbooks')}
                                className="w-full px-4 py-2.5 text-sm text-left flex items-center gap-3 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            >
                                <span className="material-symbols-outlined text-lg text-gray-400">account_balance</span>
                                QuickBooks Settings
                            </button>
                        </div>
                    )}
                </div>
            </header>

            {/* Summary Cards */}
            <section className="px-6 py-6 bg-surface-light dark:bg-surface-dark border-b border-gray-100 dark:border-gray-800">
                <div className={`grid ${employees.length > 0 ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
                    {employees.length > 0 && (
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                            <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Total Payroll</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">${totalPayroll.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                    )}
                    <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl">
                        <p className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider mb-1">Total Expenses</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                </div>
            </section>

            {/* Tabs */}
            <div className="px-6 py-4">
                <div className="bg-gray-200/50 dark:bg-gray-800 p-1 rounded-xl flex">
                    {employees.length > 0 && (
                        <button 
                            onClick={() => setActiveTab('payroll')}
                            className={`flex-1 py-1.5 text-sm font-semibold rounded-[0.5rem] transition-all ${activeTab === 'payroll' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            Payroll
                        </button>
                    )}
                    <button 
                        onClick={() => setActiveTab('expenses')}
                        className={`flex-1 py-1.5 text-sm font-semibold rounded-[0.5rem] transition-all ${activeTab === 'expenses' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                    >
                        Expenses
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 px-6 pb-32 overflow-y-auto no-scrollbar">
                {activeTab === 'payroll' ? (
                    <>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tight">Outstanding Balance</h3>
                            <span className="text-xs font-medium text-primary">View History</span>
                        </div>
                        <div className="space-y-3">
                            {employees.map((employee) => (
                                <div key={employee.id} className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center font-bold text-gray-600 dark:text-gray-300">
                                                {employee.name ? employee.name.split(' ').map(n => n[0]).join('') : '??'}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 dark:text-white">{employee.name || 'Unknown Employee'}</h4>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{employee.role}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-gray-900 dark:text-white">$1,250.00</p>
                                            <p className="text-[10px] text-green-600 dark:text-green-400 font-bold uppercase">Pending</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-4 border-y border-gray-50 dark:border-gray-800 py-3">
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Hours</p>
                                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">38.5 hrs <span className="text-xs font-normal text-gray-400">($25/hr)</span></p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">Commissions</p>
                                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">$287.50 <span className="text-xs font-normal text-gray-400">(5%)</span></p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleMarkAsPaid(employee.name || 'Employee')}
                                        className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                                    >
                                        <span className="material-symbols-outlined text-lg">check_circle</span>
                                        Mark as Paid
                                    </button>
                                </div>
                            ))}
                            {employees.length === 0 && !loading && (
                                <p className="text-center text-gray-500 py-8">No employees found.</p>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-tight">Recent Expenses</h3>
                        </div>
                        <div className="space-y-2">
                            {expenses.map((expense) => (
                                <div key={expense.id} className="flex items-center justify-between p-3 bg-white dark:bg-surface-dark rounded-xl border border-gray-50 dark:border-gray-800 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                                            expense.category === 'Fuel' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600' :
                                            expense.category === 'Materials' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                                            'bg-gray-100 dark:bg-gray-800 text-gray-600'
                                        }`}>
                                            <span className="material-symbols-outlined text-xl">
                                                {expense.category === 'Fuel' ? 'local_gas_station' :
                                                 expense.category === 'Materials' ? 'build' : 'receipt_long'}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold dark:text-white">{expense.description || expense.category}</p>
                                            <p className="text-[10px] text-gray-400">
                                                {expense.category} • {new Date(expense.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">-${expense.amount.toFixed(2)}</p>
                                </div>
                            ))}
                            {expenses.length === 0 && !loading && (
                                <p className="text-center text-gray-500 py-8">No expenses logged yet.</p>
                            )}
                        </div>
                    </>
                )}
            </main>

            {/* Floating Action Button */}
            <button 
                onClick={() => navigate(activeTab === 'expenses' ? '/expenses/new' : '/settings/invite')}
                className="absolute bottom-28 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white z-20 hover:bg-primary-dark transition-colors transform active:scale-95"
            >
                <span className="material-symbols-outlined text-3xl">add</span>
            </button>
        </div>
    );
};

export default LedgerScreen;
