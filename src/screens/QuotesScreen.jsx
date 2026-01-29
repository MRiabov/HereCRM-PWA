import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const QuotesScreen = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Pending');
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const tabs = ['Pending', 'Accepted', 'Expired'];

    useEffect(() => {
        const fetchQuotes = async () => {
            setLoading(true);
            try {
                const data = await api.listQuotes();
                setQuotes(data);
            } catch (err) {
                console.error("Failed to fetch quotes:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuotes();
    }, []);

    const getFilteredQuotes = () => {
        return quotes.filter(q => {
            if (activeTab === 'Pending') return q.status === 'DRAFT' || q.status === 'SENT';
            if (activeTab === 'Accepted') return q.status === 'ACCEPTED';
            if (activeTab === 'Expired') return q.status === 'EXPIRED' || q.status === 'REJECTED';
            return false;
        });
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            DRAFT: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
            SENT: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
            ACCEPTED: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
            REJECTED: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
            EXPIRED: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
        };
        return (
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${styles[status] || styles.DRAFT}`}>
                {status}
            </span>
        );
    };

    const QuoteCard = ({ quote }) => (
        <div 
            onClick={() => navigate(`/quotes/${quote.id}`)}
            className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex justify-between items-center active:scale-[0.98] transition-all cursor-pointer"
        >
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">request_quote</span>
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 leading-tight">{quote.title || "No Title"}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                         <p className="text-xs text-gray-500">{quote.customer_name || quote.customer?.name || "Unknown Client"}</p>
                         <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                         <StatusBadge status={quote.status} />
                    </div>
                </div>
            </div>
            <div className="text-right">
                <p className="font-bold text-gray-900 dark:text-white">${(quote.total_amount || 0).toFixed(2)}</p>
                <span className="text-[10px] text-gray-400 font-mono">#{quote.quote_number || `QT-${quote.id}`}</span>
            </div>
        </div>
    );

    return (
        <div className="absolute inset-0 flex flex-col bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-lg sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-glow">
                        <span className="material-symbols-outlined">request_quote</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Quotes</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Proposal Manager</p>
                    </div>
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
                                    ? 'bg-white dark:bg-surface-dark shadow-sm border border-primary text-primary'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-transparent'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="px-4 space-y-3">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 opacity-50">
                            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-sm font-medium">Loading proposals...</p>
                        </div>
                    ) : getFilteredQuotes().length > 0 ? (
                        getFilteredQuotes().map(quote => (
                            <QuoteCard key={quote.id} quote={quote} />
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                            <span className="material-symbols-outlined text-4xl mb-2 opacity-20">inventory_2</span>
                            <p className="text-sm">No {activeTab.toLowerCase()} quotes found</p>
                        </div>
                    )}
                </div>
            </main>

            <button onClick={() => navigate('/quotes/new')} className="fixed bottom-28 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center text-white z-40 hover:bg-primary-dark transition-colors transform active:scale-95 sm:right-[calc(50%-12rem+1.5rem)]">
                <span className="material-symbols-outlined text-3xl">add_card</span>
            </button>
        </div>
    );
};

export default QuotesScreen;
