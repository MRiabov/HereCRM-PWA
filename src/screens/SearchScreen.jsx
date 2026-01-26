import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { api } from '../services/api';

import ProfileButton from '../components/ProfileButton';

const SearchScreen = () => {
    const navigate = useNavigate();
    const { user } = useUser();
    const [searchParams] = useSearchParams();
    const selectMode = searchParams.get('selectMode'); // e.g., 'customer'
    const returnTo = searchParams.get('returnTo');

    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState(selectMode === 'customer' ? 'Customers' : 'All');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isAtLeastManager = userRole === 'OWNER' || userRole === 'MANAGER';

    const allFilters = ['All', 'Customers', 'Jobs', 'Invoices', 'Quotes', 'Addresses', 'Expenses'];
    const filters = allFilters.filter(f => {
        if (['Invoices', 'Quotes', 'Expenses'].includes(f) && !isAtLeastManager) return false;
        return true;
    });

    useEffect(() => {
        let isStale = false;

        const fetchResults = async () => {
            setLoading(true);
            try {
                const queryParams = { search: searchQuery };
                const promises = [];

                // 1. Customers
                if (activeFilter === 'All' || activeFilter === 'Customers') {
                    promises.push(
                        api.listCustomers(queryParams).then(res => {
                            const data = Array.isArray(res) ? res : (res.customers || []);
                            const mapped = data.map(c => ({
                                type: 'customer',
                                id: c.id,
                                title: c.name,
                                subtitle: 'Customer',
                                icon: 'person',
                                iconBg: 'bg-slate-100 dark:bg-slate-800',
                                iconColor: 'text-slate-700 dark:text-slate-300',
                                data: c
                            }));
                            return activeFilter === 'Customers' ? mapped : mapped.slice(0, 10);
                        }).catch(e => {
                            console.error("Error fetching customers", e);
                            return [];
                        })
                    );
                }

                // 2. Jobs
                if (activeFilter === 'All' || activeFilter === 'Jobs') {
                    promises.push(
                        api.listJobs({ search: searchQuery }).then(res => {
                            const data = Array.isArray(res) ? res.flatMap(group => group.jobs || []) : [];
                            const mapped = data.map(j => ({
                                type: 'job',
                                id: j.id,
                                title: j.description || `Job #${j.id}`,
                                subtitle: j.customer?.name || 'Unknown Customer',
                                icon: 'construction',
                                iconBg: 'bg-green-50 dark:bg-green-900/20',
                                iconColor: 'text-green-700 dark:text-green-400',
                                data: j
                            }));
                            return activeFilter === 'Jobs' ? mapped : mapped.slice(0, 10);
                        }).catch(e => {
                            console.error("Error fetching jobs", e);
                            return [];
                        })
                    );
                }

                // 3. Invoices
                if (isAtLeastManager && (activeFilter === 'All' || activeFilter === 'Invoices')) {
                    promises.push(
                        api.listInvoices(queryParams).then(res => {
                            const data = Array.isArray(res) ? res : (res.invoices || []);
                            const mapped = data.map(i => ({
                                type: 'invoice',
                                id: i.id,
                                title: `Invoice #${i.id}`,
                                subtitle: i.customer_name || 'Unknown Customer',
                                icon: 'description',
                                iconBg: 'bg-blue-50 dark:bg-blue-900/20',
                                iconColor: 'text-blue-700 dark:text-blue-400',
                                data: i
                            }));
                            return activeFilter === 'Invoices' ? mapped : mapped.slice(0, 10);
                        }).catch(e => {
                            console.error("Error fetching invoices", e);
                            return [];
                        })
                    );
                }

                // 4. Quotes
                if (isAtLeastManager && (activeFilter === 'All' || activeFilter === 'Quotes')) {
                    promises.push(
                        api.listQuotes(queryParams).then(res => {
                            const data = Array.isArray(res) ? res : (res.quotes || []);
                            const mapped = data.map(q => ({
                                type: 'quote',
                                id: q.id,
                                title: `Quote #${q.id}`,
                                subtitle: q.customer?.name || 'Unknown Customer',
                                icon: 'square_foot',
                                iconBg: 'bg-red-100 dark:bg-red-900/30',
                                iconColor: 'text-red-700 dark:text-red-400',
                                data: q
                            }));
                            return activeFilter === 'Quotes' ? mapped : mapped.slice(0, 10);
                        }).catch(e => {
                            console.error("Error fetching quotes", e);
                            return [];
                        })
                    );
                }

                // 5. Addresses
                if (activeFilter === 'All' || activeFilter === 'Addresses') {
                    promises.push(
                        api.listAddresses(queryParams).then(res => {
                            const data = Array.isArray(res) ? res : [];
                            const mapped = data.map(a => ({
                                type: 'address',
                                id: a.id,
                                title: a.address,
                                subtitle: a.customer,
                                icon: 'home',
                                iconBg: 'bg-slate-100 dark:bg-slate-800',
                                iconColor: 'text-slate-700 dark:text-slate-300',
                                data: a
                            }));
                            return activeFilter === 'Addresses' ? mapped : mapped.slice(0, 5);
                        }).catch(e => {
                            console.error("Error fetching addresses", e);
                            return [];
                        })
                    );
                }

                // 6. Expenses
                if (isAtLeastManager && (activeFilter === 'All' || activeFilter === 'Expenses')) {
                    promises.push(
                        api.listExpenses(queryParams).then(res => {
                            const data = Array.isArray(res) ? res : (res.expenses || []);
                            const mapped = data.map(e => ({
                                type: 'expense',
                                id: e.id,
                                title: `${e.category}: $${e.amount.toFixed(2)}`,
                                subtitle: e.description || 'No description',
                                icon: 'payments',
                                iconBg: 'bg-orange-50 dark:bg-orange-900/20',
                                iconColor: 'text-orange-700 dark:text-orange-400',
                                data: e
                            }));
                            return activeFilter === 'Expenses' ? mapped : mapped.slice(0, 5);
                        }).catch(e => {
                            console.error("Error fetching expenses", e);
                            return [];
                        })
                    );
                }

                const allResults = await Promise.all(promises);
                if (isStale) return;

                const combinedResults = allResults.flat();
                setResults(combinedResults);

            } catch (error) {
                if (isStale) return;
                console.error("Global search error:", error);
            } finally {
                if (!isStale) setLoading(false);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchResults();
        }, 300); // Debounce

        return () => {
            isStale = true;
            clearTimeout(timeoutId);
        };
    }, [searchQuery, activeFilter, isAtLeastManager]);

    const handleItemClick = (item) => {
        if (selectMode === 'customer' && item.type === 'customer') {
            const separator = returnTo.includes('?') ? '&' : '?';
            navigate(`${returnTo}${separator}customerId=${item.id}`);
            return;
        }

        switch(item.type) {
            case 'customer':
                navigate(`/clients/${item.id}`);
                break;
            case 'job':
                navigate(`/schedule`); // Ideally specific job view if available
                break;
            case 'invoice':
                if (isAtLeastManager) navigate(`/invoices/${item.id}`);
                break;
            case 'quote':
                if (isAtLeastManager) navigate(`/quotes`);
                break;
            case 'address':
                // navigate to map or client profile
                break;
            case 'expense':
                if (isAtLeastManager) navigate(`/finance`); // Or specifically expenses view if exists
                break;

            default:
                break;
        }
    };

    return (
        <div className="w-full h-full bg-background-light dark:bg-background-dark min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
            <header className="pt-12 pb-4 px-4 bg-surface-light dark:bg-surface-dark sticky top-0 z-20">
                <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex-1">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-400 text-2xl">search</span>
                        <input 
                            autoComplete="off"
                            className="w-full bg-search-bg dark:bg-gray-800 border-2 border-slate-400 dark:border-gray-600 rounded-2xl py-3.5 pl-12 pr-4 text-xl font-medium text-slate-800 dark:text-white focus:outline-none focus:border-primary transition-colors" 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search..."
                        />
                    </div>
                    <ProfileButton />
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {filters.map(filter => (
                        <button 
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap shadow-sm transition-colors ${
                                activeFilter === filter 
                                    ? 'bg-primary text-white' 
                                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-medium'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </header>

            <main className="flex-1 px-4 py-4 overflow-y-auto no-scrollbar pb-32">
                <div className="space-y-3">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                             <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    ) : results.length > 0 ? (
                        results.map((item, index) => {
                            const handleStatusChange = async (e, newStage) => {
                                e.stopPropagation();
                                try {
                                    await api.updateCustomer(item.id, { pipeline_stage: newStage });
                                    // Update local results state
                                    const updatedResults = results.map(r => {
                                        if (r.type === 'customer' && r.id === item.id) {
                                            const newData = { ...r.data, pipeline_stage: newStage };
                                            return { ...r, data: newData };
                                        }
                                        return r;
                                    });
                                    setResults(updatedResults);
                                } catch (err) {
                                    console.error("Failed to update status:", err);
                                    alert("Failed to update status: " + err.message);
                                }
                            };

                            const getBadgeStyle = (stage) => {
                                switch(stage) {
                                    case 'not_contacted': return 'text-blue-600 dark:text-blue-400';
                                    case 'contacted': return 'text-blue-500 dark:text-blue-400';
                                    case 'converted_once': return 'text-green-600 dark:text-green-400';
                                    case 'converted_recurrent': return 'text-purple-600 dark:text-purple-400';
                                    case 'not_interested': return 'text-orange-600 dark:text-orange-400';
                                    case 'lost': return 'text-gray-500 dark:text-gray-400';
                                    default: return 'text-gray-500 dark:text-gray-400';
                                }
                            };

                            return (
                                <div 
                                    key={`${item.type}-${item.id}-${index}`}
                                    onClick={() => handleItemClick(item)}
                                    className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all cursor-pointer group"
                                >
                                    <div className={`flex items-center justify-center rounded-2xl w-14 h-14 transition-all duration-200 ${item.iconBg} ${item.iconColor}`}>
                                        <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white leading-tight truncate">{item.title}</h3>
                                            {item.type === 'customer' && (
                                                <div className="relative group/status" onClick={(e) => e.stopPropagation()}>
                                                    <select 
                                                        value={item.data.pipeline_stage}
                                                        onChange={(e) => handleStatusChange(e, e.target.value)}
                                                        className={`appearance-none bg-none bg-transparent text-base md:text-[10px] font-bold pl-0 pr-4 py-0 rounded-[2px] uppercase cursor-pointer focus:outline-none transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700 ${getBadgeStyle(item.data.pipeline_stage)}`}
                                                        style={{ backgroundImage: 'none' }}
                                                    >
                                                        <option value="not_contacted">Not Contacted</option>
                                                        <option value="contacted">Lead</option>
                                                        <option value="converted_once">Converted</option>
                                                        <option value="converted_recurrent">Returning</option>
                                                        <option value="not_interested">Not Interested</option>
                                                        <option value="lost">Lost</option>
                                                    </select>
                                                    <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none opacity-30 group-hover/status:opacity-60 transition-opacity">expand_more</span>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{item.subtitle}</p>
                                    </div>
                                    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">chevron_right</span>
                                </div>
                            );
                        })
                    ) : searchQuery.length > 0 ? (
                        <div className="text-center py-10 text-gray-500">
                            <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
                            <p>No results found for "{searchQuery}"</p>
                        </div>
                    ) : (
                        <div className="text-center py-10 text-gray-400">
                            <span className="material-symbols-outlined text-4xl mb-2">manage_search</span>
                            <p>Recent activity and items shown above. Type to filter results.</p>
                        </div>
                    )}
                    
                    {/* Placeholder for visual consistency with design if results are empty or just to show variety */}
                    {results.length === 0 && searchQuery === 'Bob' && (
                        <>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};

export default SearchScreen;