import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api';

const NewInvoiceScreen = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preSelectedJobId = searchParams.get('jobId');

    const [step, setStep] = useState(preSelectedJobId ? 'details' : 'select-job');
    const [selectedJob, setSelectedJob] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loadingJobs, setLoadingJobs] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState(null);

    const filteredJobs = jobs.filter(job => {
        const search = searchTerm.toLowerCase();
        const titleMatch = (job.title || job.description || '').toLowerCase().includes(search);
        const customerMatch = job.customer?.name?.toLowerCase().includes(search);
        return titleMatch || customerMatch;
    });
    
    // Invoice Form Data
    const [invoiceData, setInvoiceData] = useState({
        invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
        issuedAt: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // +14 days
        notes: ''
    });

    const [lineItems, setLineItems] = useState([]);

    // Load jobs for selection
    const fetchJobs = async () => {
        setLoadingJobs(true);
        setError(null);
        try {
            // Use empty search to fetch all jobs (bypassing "today only" default)
            const data = await api.listJobs({ search: '' }); 
            const flatJobs = Array.isArray(data) ? data.flatMap(group => group.jobs || []) : [];
            
            // Prioritize completed jobs for invoicing
            const sortedJobs = [...flatJobs].sort((a, b) => {
                if (a.status === 'COMPLETED' && b.status !== 'COMPLETED') return -1;
                if (a.status !== 'COMPLETED' && b.status === 'COMPLETED') return 1;
                return new Date(b.date || b.scheduled_at) - new Date(a.date || a.scheduled_at);
            });
            
            setJobs(sortedJobs); 
        } catch (err) {
            console.error("Failed to load jobs:", err);
            setError("Failed to load your jobs. Please check your connection and try again.");
        } finally {
            setLoadingJobs(false);
        }
    };

    useEffect(() => {
        if (step === 'select-job') {
            fetchJobs();
        }
    }, [step]);

    // Load specific job details if pre-selected or selected from list
    useEffect(() => {
        if (step === 'details' && selectedJob) {
            // Map backend line_items to frontend lineItems (unit_price -> unitPrice)
            const items = selectedJob.line_items || selectedJob.items || [];
            setLineItems(items.map(item => ({
                ...item,
                unitPrice: item.unit_price || item.unitPrice || 0
            })));
        }
    }, [step, selectedJob]);


    const handleJobSelect = (job) => {
        setSelectedJob(job);
        setStep('details');
    };

    const handleBack = () => {
        if (step === 'details' && !preSelectedJobId) {
            setStep('select-job');
        } else {
            navigate(-1);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setInvoiceData(prev => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...lineItems];
        newItems[index] = { ...newItems[index], [field]: value };
        setLineItems(newItems);
    };

    const handleAddItem = () => {
        setLineItems([...lineItems, { description: '', quantity: 1, unitPrice: 0 }]);
    };

    const handleRemoveItem = (index) => {
        const newItems = lineItems.filter((_, i) => i !== index);
        setLineItems(newItems);
    };

    const calculateTotal = () => {
        return lineItems.reduce((sum, item) => {
            const qty = parseFloat(item.quantity) || 0;
            const price = parseFloat(item.unitPrice) || 0;
            return sum + (qty * price);
        }, 0);
    };

    const handleSubmit = async () => {
        try {
            await api.createInvoice({
                job_id: selectedJob.id,
                force_regenerate: true,
                invoice_number: invoiceData.invoiceNumber,
                issued_at: invoiceData.issuedAt ? `${invoiceData.issuedAt}T00:00:00` : null,
                due_date: invoiceData.dueDate ? `${invoiceData.dueDate}T00:00:00` : null,
                notes: invoiceData.notes,
                items: lineItems.map(item => ({
                    description: item.description,
                    quantity: parseFloat(item.quantity) || 0,
                    unit_price: parseFloat(item.unitPrice) || 0,
                    service_id: item.service_id || item.serviceId
                }))
            });
            navigate('/invoices'); 
        } catch (err) {
            console.error("Failed to create invoice:", err);
            alert("Error creating invoice: " + err.message);
        }
    };

    if (step === 'select-job') {
        return (
            <div className="form-screen">
                <header className="form-header flex-col items-stretch">
                    <div className="flex items-center gap-4 mb-4">
                        <button onClick={handleBack} className="p-1 -ml-1 text-gray-900 dark:text-white">
                            <span className="material-symbols-outlined text-2xl font-light">close</span>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Select Job to Invoice</h1>
                    </div>
                    
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                        <input
                            type="text"
                            placeholder="Search jobs or customers..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoComplete="off"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                        />
                    </div>
                </header>
                <main className="form-main no-scrollbar py-6 overflow-y-auto">
                    {loadingJobs ? (
                         <div className="flex justify-center mt-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
                    ) : error ? (
                        <div className="p-6 text-center">
                            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-2xl border border-red-100 dark:border-red-900/30 mb-4">
                                <span className="material-symbols-outlined text-4xl mb-2">error</span>
                                <p className="font-bold">{error}</p>
                            </div>
                            <button 
                                onClick={fetchJobs}
                                className="bg-primary text-white px-6 py-2 rounded-xl font-bold active:scale-95 transition-transform"
                            >
                                Retry
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-500 mb-4 px-2">Choose a completed job to generate an invoice for.</p>
                            {filteredJobs.length === 0 ? (
                                <div className="text-center py-10 text-gray-400">
                                    <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                                    <p>No jobs found matching "{searchTerm}"</p>
                                </div>
                            ) : (
                                filteredJobs.map(job => (
                                    <button 
                                        key={job.id} 
                                        onClick={() => handleJobSelect(job)}
                                        className="w-full text-left bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-colors group"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{job.title || job.description}</h3>
                                            <span className="text-xs font-bold px-2 py-1 rounded bg-green-100 text-green-700 uppercase tracking-wide">{job.status}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
                                            <span className="material-symbols-outlined text-base">person</span>
                                            {job.customer?.name}
                                        </div>
                                        <div className="flex justify-between items-center text-sm pt-3 border-t border-gray-50 dark:border-gray-700">
                                            <span className="text-gray-500">{job.scheduled_at ? new Date(job.scheduled_at).toLocaleDateString() : 'Unscheduled'}</span>
                                            <span className="font-bold text-gray-900 dark:text-white">${(job.value || 0).toFixed(2)}</span>
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    )}
                </main>
            </div>
        );
    }

    return (
        <div className="form-screen">
            <header className="form-header">
                <div className="flex items-center gap-4">
                    <button onClick={handleBack} className="p-1 -ml-1 text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined text-2xl font-light">arrow_back</span>
                    </button>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">New Invoice</h1>
                        <p className="text-xs text-gray-500">For: {selectedJob?.title || selectedJob?.description}</p>
                    </div>
                </div>
            </header>

            <main className="form-main no-scrollbar">
                
                {/* Customer Summary */}
                <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl flex justify-between items-center">
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Bill To</p>
                        <p className="font-bold text-gray-900 dark:text-white">{selectedJob?.customer?.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{selectedJob?.customer?.address}</p>
                    </div>
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">person</span>
                    </div>
                </div>

                <div className="h-1 bg-gray-50 dark:bg-gray-900 -mx-6 mb-8"></div>

                <div className="mb-8">
                    <h2 className="form-section-title">Invoice Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 mb-1 block">Invoice #</label>
                            <input 
                                name="invoiceNumber"
                                value={invoiceData.invoiceNumber}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input"
                            />
                        </div>
                         <div>
                            <label className="text-xs font-bold text-gray-500 mb-1 block">Issued Date</label>
                            <input 
                                type="date"
                                name="issuedAt"
                                value={invoiceData.issuedAt}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input"
                            />
                        </div>
                        <div className="col-span-2">
                             <label className="text-xs font-bold text-gray-500 mb-1 block">Due Date</label>
                            <input 
                                type="date"
                                name="dueDate"
                                value={invoiceData.dueDate}
                                onChange={handleInputChange}
                                autoComplete="off"
                                className="form-input"
                            />
                        </div>
                    </div>
                </div>

                <div className="h-1 bg-gray-50 dark:bg-gray-900 -mx-6 mb-8"></div>

                {/* Line Items */}
                <div className="mb-8">
                    <h2 className="form-section-title">Line Items</h2>
                    <div className="space-y-4">
                        {lineItems.map((item, idx) => (
                            <div key={idx} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                                <div className="flex justify-between items-start mb-3 gap-3">
                                    <div className="flex-1">
                                        <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Description</label>
                                        <input
                                            value={item.description}
                                            onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                                            placeholder="Item description"
                                            className="form-input text-sm"
                                        />
                                    </div>
                                    <button
                                        onClick={() => handleRemoveItem(idx)}
                                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors mt-3"
                                        title="Remove Item"
                                    >
                                        <span className="material-symbols-outlined text-xl">delete</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Qty</label>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                                            className="form-input text-sm"
                                            placeholder="1"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] uppercase font-bold text-gray-500 mb-1 block">Unit Price</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">$</span>
                                            <input
                                                type="number"
                                                value={item.unitPrice}
                                                onChange={(e) => handleItemChange(idx, 'unitPrice', e.target.value)}
                                                className="form-input text-sm pl-6"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-end mt-3 pt-2 border-t border-gray-200 dark:border-gray-700 border-dashed">
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                                        ${((parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={handleAddItem}
                            className="w-full py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-500 font-bold text-sm hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">add</span>
                            Add Line Item
                        </button>

                        <div className="flex justify-between items-center pt-4 mt-2 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                            <span className="text-2xl font-black text-primary">${calculateTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                 <div className="mb-8">
                    <h2 className="form-section-title">Notes</h2>
                    <textarea 
                        name="notes"
                        value={invoiceData.notes}
                        onChange={handleInputChange}
                        autoComplete="off"
                        className="form-textarea" 
                        placeholder="Add notes for the customer..." 
                        rows="3"
                    ></textarea>
                </div>

            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    className="form-button-primary"
                >
                    <span className="material-symbols-outlined">send</span>
                    Generate & Send Invoice
                </button>
            </div>
        </div>
    );
};

export default NewInvoiceScreen;
