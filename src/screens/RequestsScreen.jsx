import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const RequestsScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('All');
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const tabs = ['All', 'New', 'Medium', 'High'];

    useEffect(() => {
        const fetchRequests = async () => {
            setLoading(true);
            try {
                let params = {};
                if (activeTab === 'New') params.status = 'New'; 
                // Using Urgency for filters as per potential usage pattern, 
                // but usually tabs are for status. 
                // Let's filter by Urgency if tab is Medium/High or Status if New.
                // However, API supports `status` and `urgency`.
                
                // Let's simplified tabs for now: All, New (Status), Urgent (High Urgency)
                
                const data = await api.listRequests(params);
                // Client side filtering for tabs to avoid complex API logic for now if not fully supported
                setRequests(data);
            } catch (err) {
                console.error("Failed to load requests:", err);
                setError("Failed to load requests");
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    const filteredRequests = requests.filter(req => {
        if (activeTab === 'All') return true;
        if (activeTab === 'New') return req.status === 'New'; 
        if (activeTab === 'Medium') return req.urgency === 'Medium';
        if (activeTab === 'High') return req.urgency === 'High';
        return true;
    });

    const getUrgencyColor = (urgency) => {
        switch(urgency) {
            case 'High': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            case 'Medium': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            case 'Low': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    return (
        <div className="absolute inset-0 flex flex-col bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-lg sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-glow">
                        <span className="material-symbols-outlined">assignment</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Requests</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Incoming Work</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">search</span>
                    </button>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300">
                        <span className="material-symbols-outlined">filter_list</span>
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
                <div className="flex px-4 pt-6 pb-4 gap-2 sticky top-0 bg-background-light dark:bg-background-dark z-30">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2 px-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                                activeTab === tab
                                    ? 'bg-white dark:bg-surface-dark shadow-sm border border-amber-500 text-amber-500'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-transparent'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="px-4 space-y-4">
                    {loading ? (
                        <div className="flex justify-center py-10">
                            <span className="material-symbols-outlined animate-spin text-gray-400">refresh</span>
                        </div>
                    ) : (
                        <>
                            {filteredRequests.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                                    <span className="material-symbols-outlined text-4xl mb-2">assignment_turn_in</span>
                                    <p>No requests found</p>
                                </div>
                            ) : (
                                filteredRequests.map(req => (
                                    <div 
                                        key={req.id}
                                        onClick={() => navigate(`/requests/new?requestId=${req.id}`)}
                                        className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-700 cursor-pointer active:scale-[0.99] transition-transform"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getUrgencyColor(req.urgency)}`}>
                                                {req.urgency} Urgency
                                            </span>
                                            <span className="text-xs font-medium text-gray-400">
                                                {new Date(req.created_at || Date.now()).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">{req.description || 'No Description'}</h2>
                                        
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-600 dark:text-gray-300">
                                                {req.customer?.first_name?.[0] || req.customer_details?.name?.[0] || '?'}
                                            </div>
                                            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium truncate">
                                                {req.customer 
                                                    ? `${req.customer.first_name} ${req.customer.last_name}` 
                                                    : req.customer_details?.name || 'Unknown Customer'}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                                            <span className="material-symbols-outlined text-sm">location_on</span>
                                            <span className="truncate">{req.customer?.street || req.customer_details?.address || 'No Address'}</span>
                                        </div>
                                        
                                        {req.expected_value && (
                                            <div className="mt-3 pt-3 border-t border-gray-50 dark:border-gray-800 flex justify-between items-center">
                                                <span className="text-xs font-bold text-gray-400 uppercase">Est. Value</span>
                                                <span className="text-sm font-black text-gray-900 dark:text-white">${req.expected_value}</span>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </>
                    )}
                </div>
            </main>

            <button onClick={() => navigate('/requests/new')} className="fixed bottom-28 right-6 w-14 h-14 bg-amber-500 rounded-full shadow-lg shadow-amber-500/40 flex items-center justify-center text-white z-40 hover:bg-amber-600 transition-colors transform active:scale-95 sm:right-[calc(50%-12rem+1.5rem)]">
                <span className="material-symbols-outlined text-3xl">add</span>
            </button>
        </div>
    );
};

export default RequestsScreen;
