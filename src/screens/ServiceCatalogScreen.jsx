import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const ServiceCatalogScreen = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await api.listServices();
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    const filteredServices = services.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (s.description && s.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                        <span className="material-icons-round">chevron_left</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Service Catalog</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Pricing & Units</p>
                    </div>
                </div>
                <button className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300">
                    <span className="material-icons-round text-xl">more_vert</span>
                </button>
            </header>

            <div className="px-6 py-4 bg-surface-light/40 dark:bg-surface-dark/40 border-b border-gray-200 dark:border-gray-800">
                <div className="relative group">
                    <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">search</span>
                    <input 
                        className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                        placeholder="Search services..." 
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="mt-4 flex gap-2">
                    <button 
                        onClick={() => navigate('/catalog/new')}
                        className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 px-4 rounded-xl shadow-soft flex items-center justify-center gap-2 text-sm transition-all active:scale-[0.98]"
                    >
                        <span className="material-icons-round text-lg">add_circle</span>
                        Add New Service
                    </button>
                    <button className="w-11 h-11 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center text-gray-500">
                        <span className="material-icons-round">filter_list</span>
                    </button>
                </div>
            </div>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
                <div className="px-6 py-4">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Services</h2>
                    {loading ? (
                        <div className="flex justify-center py-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary/30 border-t-primary"></div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredServices.map(service => (
                                <ServiceItem 
                                    key={service.id}
                                    icon="build" 
                                    title={service.name}
                                    price={`$${service.default_price.toFixed(2)}`}
                                    unit={service.estimated_duration ? `/ ${service.estimated_duration} min` : ''}
                                    iconColor="text-primary" 
                                    iconBg="bg-blue-50 dark:bg-blue-900/20" 
                                />
                            ))}
                            {!loading && filteredServices.length === 0 && (
                                <div className="text-center py-10 text-gray-500">
                                    No services found. Click "Add New Service" to get started.
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

const ServiceItem = ({ icon, title, price, unit, iconColor, iconBg }) => (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between group active:scale-[0.98] transition-transform">
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center ${iconColor}`}>
                <span className="material-icons-round">{icon}</span>
            </div>
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{price} <span className="text-gray-400">{unit}</span></p>
            </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-primary transition-colors">
            <span className="material-icons-round">edit</span>
        </button>
    </div>
);

export default ServiceCatalogScreen;
