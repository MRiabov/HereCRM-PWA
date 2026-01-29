import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const LogExpenseScreen = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [jobsLoading, setJobsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [formData, setFormData] = useState({
        vendor: '',
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: 'Materials',
        notes: '',
        jobId: '',
        receipt: null,
        receiptPreview: null
    });
    const fileInputRef = useRef(null);

    const categories = ['Materials', 'Fuel', 'Tools', 'Travel', 'Other'];

    useEffect(() => {
        const fetchJobs = async () => {
            setJobsLoading(true);
            try {
                const data = await api.listJobs();
                // flatten jobs from different dates
                const allJobs = data.flatMap(d => d.jobs);
                setJobs(allJobs);
            } catch (err) {
                console.error("Failed to fetch jobs:", err);
            } finally {
                setJobsLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCategorySelect = (category) => {
        setFormData(prev => ({ ...prev, category }));
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();
        
        if (!formData.amount || isNaN(parseFloat(formData.amount))) {
            setError('Please enter a valid amount');
            return;
        }

        setLoading(true);
        setError(null);
        
        try {
            await api.createExpense({
                amount: parseFloat(formData.amount),
                category: formData.category,
                description: formData.notes,
                vendor: formData.vendor,
                job_id: formData.jobId ? parseInt(formData.jobId) : null,
                date: formData.date ? new Date(formData.date).toISOString() : null
            });
            navigate(-1);
        } catch (err) {
            console.error('Error saving expense:', err);
            setError(err.message || 'Failed to save expense');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const handleCameraClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({
                    ...prev,
                    receipt: file,
                    receiptPreview: reader.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const removeReceipt = (e) => {
        e.stopPropagation();
        setFormData(prev => ({
            ...prev,
            receipt: null,
            receiptPreview: null
        }));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="form-screen">
            <header className="form-header">
                <div className="flex items-center gap-4">
                    <button onClick={handleCancel} className="p-1 -ml-1 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Log Expense</h1>
                </div>
            </header>

            <main className="form-main no-scrollbar">
                {error && (
                    <div className="mx-6 mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-xl text-sm">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <section>
                        <label className="form-section-title">Expense Details</label>
                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                                    <span className="material-icons-round text-xl">store</span>
                                </div>
                                <input 
                                    id="expense-vendor"
                                    name="vendor"
                                    value={formData.vendor}
                                    onChange={handleInputChange}
                                    className="form-input pl-12" 
                                    style={{ paddingLeft: '3rem' }}
                                    placeholder="Vendor Name" 
                                    type="text"
                                    autoComplete="off"
                                    aria-label="Vendor"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative">
                                    <input 
                                        id="expense-date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="form-input" 
                                        type="date"
                                        aria-label="Date"
                                    />
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 font-bold">
                                        $
                                    </div>
                                    <input 
                                        id="expense-amount"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        className="form-input pl-10" 
                                        style={{ paddingLeft: '2.5rem' }}
                                        placeholder="0.00" 
                                        step="0.01" 
                                        type="number"
                                        autoComplete="off"
                                        aria-label="Amount"
                                    />
                                </div>
                            </div>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                                    <span className="material-icons-round text-xl">construction</span>
                                </div>
                                <select 
                                    id="expense-job"
                                    name="jobId"
                                    value={formData.jobId}
                                    onChange={handleInputChange}
                                    className="form-input pl-12" 
                                    style={{ paddingLeft: '3rem' }}
                                    disabled={jobsLoading}
                                    aria-label="Job"
                                >
                                    <option value="">General Expense (No Job)</option>
                                    {jobs.map(job => (
                                        <option key={job.id} value={job.id}>
                                            Job #{job.id} - {job.customer?.name || 'Unknown'} ({job.description || 'No description'})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </section>

                    <section>
                        <label className="form-section-title">Category</label>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(category => (
                                <button 
                                    key={category}
                                    type="button"
                                    onClick={() => handleCategorySelect(category)}
                                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                                        formData.category === category
                                            ? 'bg-primary text-white shadow-md'
                                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </section>

                    <section>
                        <label className="form-section-title">Notes</label>
                        <textarea 
                            id="expense-notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            autoComplete="off"
                            className="form-textarea" 
                            placeholder="Add any additional details here..." 
                            rows="4"
                            aria-label="Notes"
                        ></textarea>
                    </section>

                    <section>
                        <input 
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            capture="environment"
                            className="hidden"
                        />
                        <div 
                            onClick={handleCameraClick}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && handleCameraClick()}
                            className="w-full py-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group relative overflow-hidden cursor-pointer"
                        >
                            {formData.receiptPreview ? (
                                <div className="absolute inset-0 w-full h-full">
                                    <img 
                                        src={formData.receiptPreview} 
                                        alt="Receipt Preview" 
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="flex flex-col items-center gap-2 text-white">
                                            <span className="material-icons-round text-3xl">photo_camera</span>
                                            <span className="text-sm font-bold">Change Receipt</span>
                                        </div>
                                    </div>
                                    <button 
                                        type="button"
                                        onClick={removeReceipt}
                                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors z-10"
                                    >
                                        <span className="material-icons-round text-sm">close</span>
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary mb-1 group-active:scale-90 transition-transform">
                                        <span className="material-icons-round text-3xl">photo_camera</span>
                                    </div>
                                    <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Snap Receipt</span>
                                    <span className="text-xs text-gray-400">Capture photo for your records</span>
                                </>
                            )}
                        </div>
                    </section>
                </form>
            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className={`form-button-primary ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                    <span className="material-icons-round">{loading ? 'sync' : 'save'}</span>
                    {loading ? 'Saving...' : 'Save Expense'}
                </button>
            </div>
        </div>
    );
};

export default LogExpenseScreen;
