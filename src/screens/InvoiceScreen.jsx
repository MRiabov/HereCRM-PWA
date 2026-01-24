import React from 'react';
import { useNavigate } from 'react-router-dom';

const InvoiceScreen = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => navigate(-1)}
                        className="p-1 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">arrow_back_ios_new</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Invoice #INV-2024-001</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Draft • January 19, 2024</p>
                    </div>
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-2xl">more_vert</span>
                </button>
            </header>

            <main className="flex-1 px-4 py-6 overflow-y-auto no-scrollbar space-y-6 pb-24">
                {/* Invoice Card */}
                <div className="bg-white text-gray-900 rounded-xl shadow-soft p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <div className="w-12 h-12 bg-[#0066FF] rounded-xl flex items-center justify-center text-white mb-3">
                                <span className="material-symbols-outlined text-2xl">home_repair_service</span>
                            </div>
                            <h2 className="font-bold text-lg text-gray-900">QuickFix HVAC</h2>
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Quality Service Guaranteed</p>
                        </div>
                        <div className="text-right">
                            <h3 className="text-2xl font-black text-[#0066FF]">INVOICE</h3>
                            <p className="text-xs text-gray-400">#INV-2024-001</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div>
                            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Bill To</p>
                            <p className="text-sm font-bold text-gray-900">Bob Jones</p>
                            <p className="text-[11px] text-gray-500 leading-tight">
                                500 W 23rd St<br />
                                New York, NY 10011
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Date Issued</p>
                            <p className="text-sm font-medium text-gray-900">Jan 19, 2024</p>
                            <p className="text-[10px] text-gray-400 uppercase font-bold mt-2 mb-1">Due Date</p>
                            <p className="text-sm font-medium text-gray-900">Jan 26, 2024</p>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mb-6">
                        <div className="flex text-[10px] font-bold text-gray-400 uppercase mb-3 px-1">
                            <div className="flex-1">Description</div>
                            <div className="w-12 text-center">Qty</div>
                            <div className="w-20 text-right">Total</div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex text-sm px-1">
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Furnace Repair</p>
                                    <p className="text-[11px] text-gray-500">Includes part replacement and diagnostic</p>
                                </div>
                                <div className="w-12 text-center font-medium text-gray-900">1</div>
                                <div className="w-20 text-right font-bold text-gray-900">$280.00</div>
                            </div>
                            <div className="flex text-sm px-1">
                                <div className="flex-1">
                                    <p className="font-bold text-gray-900">Labor Charge</p>
                                    <p className="text-[11px] text-gray-500">Fixed rate (1.5 hours)</p>
                                </div>
                                <div className="w-12 text-center font-medium text-gray-900">1</div>
                                <div className="w-20 text-right font-bold text-gray-900">$120.00</div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 flex justify-end">
                        <div className="w-32 space-y-1">
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>Subtotal</span>
                                <span>$400.00</span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>Tax (8.8%)</span>
                                <span>$35.20</span>
                            </div>
                            <div className="flex justify-between text-base font-black text-gray-900 pt-1">
                                <span>Total</span>
                                <span>$435.20</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <button className="w-full bg-[#635BFF] text-white rounded-lg py-3 px-4 flex items-center justify-center gap-2 font-bold text-sm active:scale-[0.98] transition-all hover:bg-opacity-90">
                            <span className="material-symbols-outlined text-xl">payments</span>
                            Pay Now
                        </button>
                        <p className="text-[9px] text-center text-gray-400 mt-2">Powered by Stripe</p>
                    </div>
                </div>

                {/* Share Actions */}
                <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest px-2">Share With Customer</p>
                    <div className="grid grid-cols-2 gap-3">
                        <button className="bg-[#25D366] text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-lg shadow-green-500/20 active:scale-95 transition-transform hover:opacity-90">
                            <span className="material-symbols-outlined text-3xl">chat</span>
                            <span className="text-sm font-bold">WhatsApp</span>
                        </button>
                        <button className="bg-[#0066FF] text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-transform hover:opacity-90">
                            <span className="material-symbols-outlined text-3xl">mail</span>
                            <span className="text-sm font-bold">Email</span>
                        </button>
                    </div>
                    <button className="w-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 py-4 rounded-2xl flex items-center justify-center gap-3 text-gray-700 dark:text-white font-bold active:scale-[0.98] transition-transform hover:bg-gray-50 dark:hover:bg-gray-800">
                        <span className="material-symbols-outlined">download</span>
                        Download PDF
                    </button>
                </div>
            </main>
        </div>
    );
};

export default InvoiceScreen;
