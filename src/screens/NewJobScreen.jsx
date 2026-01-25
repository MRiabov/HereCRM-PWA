import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NewJobScreen = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        propertyAddress: '',
        phone: '',
        email: '',
        jobTitle: '',
        instructions: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        console.log('Creating job:', formData);
        // TODO: Integrate with backend API
        navigate(-1);
    };

    const handleClose = () => {
        navigate(-1);
    };

    return (
        <div className="w-full h-full bg-white dark:bg-background-dark flex flex-col">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between sticky top-0 z-20 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-4">
                    <button onClick={handleClose} className="p-1 -ml-1 text-gray-900 dark:text-white">
                        <span className="material-symbols-outlined text-2xl font-light">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">New job</h1>
                </div>
            </header>

            <main className="flex-1 px-6 pt-6 pb-32 overflow-y-auto no-scrollbar">
                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Client info</h2>
                    <div className="space-y-4">
                        <button className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-input-border dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <span className="material-symbols-outlined text-success-green">search</span>
                            <span className="text-success-green font-medium">Select Existing Client</span>
                        </button>
                        
                        <div className="flex gap-4 items-start pt-2">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">contact_page</span>
                            </div>
                            <div className="flex-1 space-y-4">
                                <input 
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="First name" 
                                    type="text"
                                />
                                <input 
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="Last name" 
                                    type="text"
                                />
                            </div>
                        </div>
                        
                        <div className="flex gap-4 items-start">
                            <div className="pt-3.5">
                                <span className="material-symbols-outlined text-gray-400">location_on</span>
                            </div>
                            <div className="flex-1">
                                <input 
                                    name="propertyAddress"
                                    value={formData.propertyAddress}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                                    placeholder="Property address" 
                                    type="text"
                                />
                            </div>
                        </div>
                        
                        <button className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity">
                            <span className="material-symbols-outlined text-gray-400">call</span>
                            <span className="text-success-green font-medium">Add Phone Number</span>
                        </button>
                        
                        <button className="flex items-center gap-4 py-2 hover:opacity-80 transition-opacity">
                            <span className="material-symbols-outlined text-gray-400">mail</span>
                            <span className="text-success-green font-medium">Add Email</span>
                        </button>
                    </div>
                </div>

                <div className="h-1 bg-gray-50 dark:bg-gray-900 -mx-6 mb-8"></div>

                <div className="mb-8">
                    <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Overview</h2>
                    <div className="space-y-4">
                        <input 
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-gray-900 dark:text-white" 
                            placeholder="Job title" 
                            type="text"
                        />
                        <textarea 
                            name="instructions"
                            value={formData.instructions}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3.5 rounded-xl border border-input-border dark:border-gray-700 bg-white dark:bg-surface-dark focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none text-gray-900 dark:text-white" 
                            placeholder="Instructions" 
                            rows="3"
                        ></textarea>
                    </div>
                </div>
            </main>

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white dark:from-background-dark dark:via-background-dark to-transparent pt-10">
                <button 
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]"
                >
                    Create Job
                </button>
            </div>
        </div>
    );
};

export default NewJobScreen;
