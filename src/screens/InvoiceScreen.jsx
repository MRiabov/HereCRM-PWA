
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';

const InvoiceScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { settings } = useSettings();
    const [invoice, setInvoice] = useState(null);
    const [invoicesList, setInvoicesList] = useState([]); // For list view
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                if (id) {
                    const data = await api.getInvoice(id);
                    setInvoice(data);
                } else {
                     const data = await api.listInvoices();
                     setInvoicesList(data);
                }
            } catch (err) {
                console.error("Failed to fetch invoice data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) {
         return (
             <div className="absolute inset-0 bg-background-light dark:bg-background-dark flex items-center justify-center">
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
             </div>
         );
    }
    
    if (error) {
        return (
             <div className="absolute inset-0 bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-6 text-center">
                <p className="text-red-500 font-bold mb-2">Error loading invoice</p>
                <p className="text-sm text-gray-500 mb-4">{error}</p>
                <button onClick={() => navigate(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg">Go Back</button>
            </div>
        );
    }

    // LIST VIEW (if no ID)
    if (!id && invoicesList.length >= 0) {
         return (
            <div className="absolute inset-0 bg-background-light dark:bg-background-dark flex flex-col">
                <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                         <button onClick={() => navigate(-1)} className="p-1 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">arrow_back_ios_new</span>
                        </button>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Invoices</h1>
                    </div>
                </header>
                <main className="flex-1 px-4 py-6 overflow-y-auto no-scrollbar space-y-4">
                     {invoicesList.length === 0 ? (
                         <div className="text-center text-gray-500 mt-10">No invoices found.</div>
                     ) : (
                         invoicesList.map(inv => (
                             <div key={inv.id} onClick={() => navigate(`/invoices/${inv.id}`)} className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow">
                                 <div>
                                     <p className="font-bold text-gray-900 dark:text-white">#{inv.invoice_number}</p>
                                     <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(inv.issued_at).toLocaleDateString()}</p>
                                 </div>
                                 <div className="text-right">
                                     <p className="font-bold text-gray-900 dark:text-white">${inv.total_amount}</p>
                                     <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${inv.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                         {inv.status}
                                     </span>
                                 </div>
                             </div>
                         ))
                     )}
                </main>
            </div>
         )
    }

    // DETAIL VIEW (if ID present and invoice loaded)
    const { customer = {} } = invoice;
    const items = invoice.items || [];
    
    return (
        <div className="absolute inset-0 bg-background-light dark:bg-background-dark flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => navigate(-1)}
                        className="p-1 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                        <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">arrow_back_ios_new</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Invoice #{invoice.invoice_number}</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium capitalize">{invoice.status} • {new Date(invoice.issued_at).toLocaleDateString()}</p>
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
                            <p className="text-xs text-gray-400">#{invoice.invoice_number}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div>
                            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Bill To</p>
                            <p className="text-sm font-bold text-gray-900">{customer.name || 'Unknown'}</p>
                            <p className="text-[11px] text-gray-500 leading-tight">
                                {[customer.street, customer.city, customer.zip].filter(Boolean).join(', ')} <br/>
                                {customer.phone}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Date Issued</p>
                            <p className="text-sm font-medium text-gray-900">{new Date(invoice.issued_at).toLocaleDateString()}</p>
                            <p className="text-[10px] text-gray-400 uppercase font-bold mt-2 mb-1">Due Date</p>
                            <p className="text-sm font-medium text-gray-900">{new Date(invoice.due_date).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 mb-6">
                        <div className="flex text-[10px] font-bold text-gray-400 uppercase mb-3 px-1">
                            <div className="flex-1">Description</div>
                            <div className="w-12 text-center">Qty</div>
                            <div className="w-20 text-right">Total</div>
                        </div>
                        <div className="space-y-4">
                            {items.map((item, idx) => (
                                <div key={idx} className="flex text-sm px-1">
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900">{item.description}</p>
                                    </div>
                                    <div className="w-12 text-center font-medium text-gray-900">{item.quantity}</div>
                                    <div className="w-20 text-right font-bold text-gray-900">${item.amount}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4 flex justify-end">
                        <div className="w-32 space-y-1">
                            {(() => {
                                const rate = settings?.default_tax_rate || 0;
                                const inclusive = settings?.workflow_tax_inclusive ?? true;
                                const rawAmount = invoice.total_amount || 0;

                                let subtotal, tax, total;

                                if (rate === 0) {
                                    subtotal = rawAmount;
                                    tax = 0;
                                    total = rawAmount;
                                } else if (inclusive) {
                                    subtotal = rawAmount / (1 + rate);
                                    tax = rawAmount - subtotal;
                                    total = rawAmount;
                                } else {
                                    subtotal = rawAmount;
                                    tax = rawAmount * rate;
                                    total = subtotal + tax;
                                }

                                return (
                                    <>
                                        <div className="flex justify-between text-xs text-gray-500">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toFixed(2)}</span>
                                        </div>
                                        {tax > 0 && (
                                            <div className="flex justify-between text-xs text-gray-500">
                                                <span>Tax ({(rate * 100).toFixed(0)}%)</span>
                                                <span>${tax.toFixed(2)}</span>
                                            </div>
                                        )}
                                        <div className="flex justify-between text-base font-black text-gray-900 pt-1">
                                            <span>Total</span>
                                            <span>${total.toFixed(2)}</span>
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>

                    <div className="mt-8">
                        {settings.payment_link ? (
                            <>
                                <button 
                                    onClick={() => window.open(settings.payment_link, '_blank', 'noopener,noreferrer')}
                                    className="w-full bg-[#635BFF] text-white rounded-lg py-3 px-4 flex items-center justify-center gap-2 font-bold text-sm active:scale-[0.98] transition-all hover:bg-opacity-90"
                                >
                                    <span className="material-symbols-outlined text-xl">payments</span>
                                    Pay Now
                                </button>
                                <p className="text-[9px] text-center text-gray-400 mt-2">Powered by your payment provider</p>
                            </>
                        ) : (
                            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3 text-center">
                                <p className="text-[10px] text-gray-500 dark:text-gray-400 italic">No payment link configured by business owner.</p>
                            </div>
                        )}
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
