import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';

const RequestsScreen = () => {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchRequests = async () => {
            setLoading(true);
            try {
                const data = await api.listRequests();
                setRequests(data);
            } catch (err) {
                console.error("Failed to fetch requests:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, []);

    const filteredRequests = requests.filter(req => {
        const search = searchTerm.toLowerCase();
        return (
            (req.description || '').toLowerCase().includes(search) ||
            (req.customer?.name || '').toLowerCase().includes(search) ||
            (req.customer_details?.name || '').toLowerCase().includes(search)
        );
    });

    const getUrgencyColor = (urgency) => {
        switch (urgency?.toLowerCase()) {
            case 'high': return 'text-red-600 bg-red-50 dark:bg-red-900/20';
            case 'medium': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/20';
            case 'low': return 'text-blue-600 bg-blue-50 dark:bg-blue-900/20';
            default: return 'text-gray-600 bg-gray-50 dark:bg-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="bg-background-light dark:bg-background-dark h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <Header 
                title="Service Requests" 
                subtitle="Manage inquiries & leads"
                icon="assignment"
            />

            <div className="px-6 py-4">
                <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                    <input
                        type="text"
                        placeholder="Search requests..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                </div>
            </div>

            <main className="flex-1 overflow-y-auto px-6 pb-24 no-scrollbar">
                {error && <div className="text-red-500 mb-4">{error}</div>}
                
                <div className="space-y-4">
                    {filteredRequests.length > 0 ? (
                        filteredRequests.map((req) => (
                            <div 
                                key={req.id}
                                onClick={() => navigate(`/requests/new?requestId=${req.id}`)}
                                className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-primary/30 transition-all"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-gray-900 dark:text-white">
                                        {req.customer?.name || req.customer_details?.name || 'New Inquiry'}
                                    </h3>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${getUrgencyColor(req.urgency)}`}>
                                        {req.urgency}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3 italic">
                                    "{req.description}"
                                </p>
                                <div className="flex justify-between items-center pt-3 border-t border-gray-50 dark:border-gray-700">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                        {new Date(req.created_at).toLocaleDateString()}
                                    </div>
                                    {req.expected_value && (
                                        <div className="text-sm font-bold text-success-green">
                                            Est. ${req.expected_value.toFixed(2)}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <span className="material-symbols-outlined text-4xl mb-2">inbox</span>
                            <p>No requests found</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default RequestsScreen;