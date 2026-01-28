import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const NewServiceScreen = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        default_price: '',
        estimated_duration: 60
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: name === 'default_price' || name === 'estimated_duration' ? (value === '' ? '' : parseFloat(value)) : value 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || formData.default_price === '') {
            alert('Please fill in required fields');
            return;
        }

        setLoading(true);
        try {
            await api.createService(formData);
            navigate('/catalog');
        } catch (error) {
            console.error('Error creating service:', error);
            alert('Failed to create service: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="form-screen">
            <header className="form-header">
                <div className="flex items-center gap-4">
                    <button onClick={handleCancel} className="p-1 -ml-1 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">New Service</h1>
                </div>
            </header>

            <main className="form-main no-scrollbar">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <section>
                        <label className="form-section-title">Service Details</label>
                        <div className="space-y-4">
                            <div>
                                <label className="form-label" htmlFor="service-name">Service Name *</label>
                                <input 
                                    id="service-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    autoComplete="off"
                                    className="form-input" 
                                    placeholder="e.g. Window Cleaning" 
                                    type="text"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="form-label" htmlFor="service-price">Price ($) *</label>
                                    <input 
                                        id="service-price"
                                        name="default_price"
                                        value={formData.default_price}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                        className="form-input" 
                                        placeholder="0.00" 
                                        step="0.01" 
                                        type="number"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Duration (min)</label>
                                    <input 
                                        name="estimated_duration"
                                        value={formData.estimated_duration}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                        className="form-input" 
                                        placeholder="60" 
                                        type="number"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <label className="form-label">Description</label>
                        <textarea 
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            className="form-textarea" 
                            placeholder="Add details about what this service includes..." 
                            rows="4"
                        ></textarea>
                    </section>
                </form>
            </main>

            <div className="form-footer">
                <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className="form-button-primary"
                >
                    {loading ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-white"></div>
                    ) : (
                        <span className="material-symbols-outlined">save</span>
                    )}
                    Save Service
                </button>
            </div>
        </div>
    );
};

export default NewServiceScreen;
