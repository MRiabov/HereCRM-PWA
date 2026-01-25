import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';

const ClientProfileScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [customer, setCustomer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCustomer = async () => {
            if (!id) {
                // Handle case where no ID is provided (maybe demo mode or redirect)
                setLoading(false);
                return;
            }

            try {
                const data = await api.getCustomer(id);
                setCustomer(data);
            } catch (err) {
                console.error("Failed to fetch customer:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCustomer();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col h-full bg-background-light dark:bg-background-dark items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col h-full bg-background-light dark:bg-background-dark items-center justify-center">
                <div className="text-red-500 text-center px-4">
                    <p className="font-bold mb-2">Error loading profile</p>
                    <p>{error}</p>
                    <button onClick={() => navigate(-1)} className="mt-4 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg">Go Back</button>
                </div>
            </div>
        );
    }

    // Fallback if no ID and no customer loaded (e.g. accessed /clients directly without ID)
    // For now we just show the hardcoded view or a placeholder if really needed, but better to show a "Select Client" message or similar.
    // However, to keep the UI looking good as per previous state if accessed directly, we might want to keep the hardcoded one as "Demo" 
    // BUT the task is to connect to real API. So let's show a "Client not found" or similar if no ID.
    
    if (!id && !customer) {
         return (
             // Reuse structure but show generic
            <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
                <Header 
                    title="Client Details" 
                    backButton={true} 
                />
                <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full flex items-center justify-center text-gray-500">
                    Please select a client from the pipeline.
                </main>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <Header 
                title="Client Details" 
                backButton={true}
                rightAction={
                    <button 
                        onClick={() => navigate(`/customers/${id}/edit`)}
                        className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-primary transition-colors font-medium text-sm">
                        Edit
                    </button>
                }
            />
            <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full overflow-y-auto no-scrollbar">
                <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center mb-3 text-2xl font-bold text-primary border-2 border-white dark:border-gray-700 shadow-md">
                        {customer.name ? customer.name.substring(0, 2).toUpperCase() : 'NA'}
                    </div>
                    <h2 className="text-xl font-bold mb-1">{customer.name}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 text-center px-4">
                        {[customer.street, customer.city].filter(Boolean).join(', ')}
                    </p>
                    <div className="flex items-center justify-center space-x-6 w-full">
                        <button 
                            onClick={() => customer.phone ? window.open(`tel:${customer.phone}`, '_self') : alert("No phone number available")} 
                            className="flex flex-col items-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                <span className="material-icons-round text-xl">call</span>
                            </div>
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">call</span>
                        </button>
                        <button 
                            onClick={() => navigate(`/chat/${id}`)} 
                            className="flex flex-col items-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                <span className="material-icons-round text-xl">message</span>
                            </div>
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">message</span>
                        </button>
                        <button 
                            onClick={() => customer.email ? window.open(`mailto:${customer.email}`, '_self') : alert("No email available")} 
                            className="flex flex-col items-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                <span className="material-icons-round text-xl">email</span>
                            </div>
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">email</span>
                        </button>
                        <button 
                            onClick={() => {
                                const address = [customer.street, customer.city].filter(Boolean).join(', ');
                                if (address) {
                                    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
                                } else {
                                    alert("No address available");
                                }
                            }} 
                            className="flex flex-col items-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center mb-1 group-active:scale-95 transition-transform">
                                <span className="material-icons-round text-xl">map</span>
                            </div>
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">map</span>
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Pipeline Stage</div>
                        <div className="text-lg font-bold text-gray-900 dark:text-white uppercase text-sm">{customer.pipeline_stage}</div>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Details</div>
                         <div className="text-sm font-bold text-gray-900 dark:text-white truncate" title={customer.email}>{customer.email || 'No Email'}</div>
                    </div>
                </div>
                
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">Job History</h3>
                    <button onClick={() => navigate(`/chat/${id}`)} className="text-xs font-medium text-primary bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                        + New Job
                    </button>
                </div>
                
                {/* Job history is currently mocked as API doesn't support fetching jobs per customer yet easily */}
                <div className="text-center py-8 text-gray-400 text-sm">
                    No job history available.
                </div>
            </main>
        </div>
    );
};

export default ClientProfileScreen;
