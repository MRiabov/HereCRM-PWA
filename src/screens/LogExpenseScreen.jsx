import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LogExpenseScreen = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        vendor: '',
        date: '',
        amount: '',
        category: 'Materials',
        notes: '',
        receipt: null
    });

    const categories = ['Materials', 'Fuel', 'Tools', 'Travel', 'Other'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCategorySelect = (category) => {
        setFormData(prev => ({ ...prev, category }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logging expense:', formData);
        // TODO: Integrate with backend API
        navigate(-1);
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const handleCameraClick = () => {
        // TODO: Implement camera/file upload functionality
        console.log('Open camera for receipt');
    };

    return (
        <div className="absolute inset-0 bg-white dark:bg-background-dark flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md sticky top-0 z-20 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                    <button onClick={handleCancel} className="p-1 -ml-1 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Log Expense</h1>
                </div>
                <button onClick={handleCancel} className="text-primary font-semibold text-sm hover:opacity-80">
                    Cancel
                </button>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
                <form onSubmit={handleSubmit} className="p-6 space-y-8">
                    <section>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">Expense Details</label>
                        <div className="space-y-4">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                                    <span className="material-symbols-outlined text-xl">store</span>
                                </div>
                                <input 
                                    name="vendor"
                                    value={formData.vendor}
                                    onChange={handleInputChange}
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-primary focus:border-primary dark:text-white placeholder:text-gray-400 outline-none" 
                                    placeholder="Vendor Name" 
                                    type="text"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                                        <span className="material-symbols-outlined text-xl">calendar_today</span>
                                    </div>
                                    <input 
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-primary focus:border-primary dark:text-white placeholder:text-gray-400 outline-none" 
                                        placeholder="Jan 19, 2024" 
                                        type="text"
                                    />
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 font-bold">
                                        $
                                    </div>
                                    <input 
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-primary focus:border-primary dark:text-white placeholder:text-gray-400 outline-none" 
                                        placeholder="0.00" 
                                        step="0.01" 
                                        type="number"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">Category</label>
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
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">Notes</label>
                        <textarea 
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            className="w-full p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-primary focus:border-primary dark:text-white placeholder:text-gray-400 resize-none outline-none" 
                            placeholder="Add any additional details here..." 
                            rows="4"
                        ></textarea>
                    </section>

                    <section>
                        <button 
                            type="button"
                            onClick={handleCameraClick}
                            className="w-full py-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary mb-1 group-active:scale-90 transition-transform">
                                <span className="material-symbols-outlined text-3xl">photo_camera</span>
                            </div>
                            <span className="text-sm font-bold text-gray-700 dark:text-gray-200">Snap Receipt</span>
                            <span className="text-xs text-gray-400">Capture photo for your records</span>
                        </button>
                    </section>
                </form>
            </main>

            <div className="absolute bottom-0 w-full bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 p-6 z-30">
                <button 
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined">save</span>
                    Save Expense
                </button>
            </div>
        </div>
    );
};

export default LogExpenseScreen;
