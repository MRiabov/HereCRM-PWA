import React from 'react';
import { useNavigate } from 'react-router-dom';

const SearchCard = ({ tool, data, onExecute }) => {
    const navigate = useNavigate();

    const handleItemClick = (item) => {
        const type = item.type?.toUpperCase();
        switch (type) {
            case 'CUSTOMER':
                navigate(`/customers/${item.id}/edit`);
                break;
            case 'JOB':
                navigate(`/jobs/${item.id}/edit`);
                break;
            case 'REQUEST':
                navigate(`/requests/${item.id}/edit`);
                break;
            default:
                break;
        }
    };
    // If it's a proposed tool call, show the search parameters and an execute button
    if (!data?.results) {
        return (
            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
                <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">search</span>
                        <span className="text-xs font-bold text-primary tracking-wide uppercase">Search Tool</span>
                    </div>
                </div>
                <div className="p-4 space-y-4">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                            <span className="material-icons-round text-lg">find_in_page</span>
                        </div>
                        <div className="flex-1">
                            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Query</p>
                            <p className="text-sm font-semibold text-slate-800 dark:text-white">"{data?.query || 'all'}"</p>
                            {data?.entity_type && (
                                <p className="text-xs text-slate-500 mt-1">Filtering by: {data.entity_type}</p>
                            )}
                        </div>
                    </div>
                </div>
                <div className="p-3 pt-0">
                    <button 
                        onClick={() => onExecute(tool, data)}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <span>Search Now</span>
                        <span className="material-icons-round text-lg">search</span>
                    </button>
                </div>
            </div>
        );
    }

    // If it's the result of a search, show the results
    const results = data.results || [];

    if (results.length === 0) {
        return (
            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark p-6 text-center mt-2">
                <span className="material-icons-round text-4xl text-slate-300 mb-2">search_off</span>
                <p className="text-sm text-slate-500">No results found for "{data.query}"</p>
            </div>
        );
    }

    const getIcon = (type) => {
        switch (type?.toUpperCase()) {
            case 'CUSTOMER': return 'person';
            case 'JOB': return 'construction';
            case 'REQUEST': return 'description';
            default: return 'info';
        }
    };

    const getIconBg = (type) => {
        switch (type?.toUpperCase()) {
            case 'CUSTOMER': return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
            case 'JOB': return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400';
            case 'REQUEST': return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
            default: return 'bg-slate-100 dark:bg-slate-800';
        }
    };

    const getTitle = (item) => {
        const type = item.type?.toUpperCase();
        if (type === 'CUSTOMER') return item.name;
        if (type === 'JOB') return item.description || `Job #${item.id}`;
        if (type === 'REQUEST') return item.content;
        return 'Unknown item';
    };

    const getSubtitle = (item) => {
        const type = item.type?.toUpperCase();
        if (type === 'CUSTOMER') return item.phone || item.address || 'No contact info';
        if (type === 'JOB') return item.customer_name;
        if (type === 'REQUEST') return `Status: ${item.status}`;
        return '';
    };

    return (
        <div className="w-full space-y-3 mt-2">
            <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Search Results for "{data.query}"</span>
                <span className="text-xs text-slate-400">{results.length} found</span>
            </div>
            <div className="space-y-2">
                {results.map((item, idx) => (
                    <div 
                        key={idx}
                        onClick={() => handleItemClick(item)}
                        className="flex items-center gap-4 p-4 bg-white dark:bg-surface-dark rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all cursor-pointer group"
                    >
                        <div className={`flex items-center justify-center rounded-2xl w-12 h-12 shrink-0 ${getIconBg(item.type)}`}>
                            <span className="material-icons-round text-2xl">{getIcon(item.type)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-extrabold text-slate-800 dark:text-white leading-tight truncate">
                                {getTitle(item)}
                            </h3>
                            <p className="text-xs text-slate-500 font-medium truncate">
                                {getSubtitle(item)}
                            </p>
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5">{item.type}</p>
                        </div>
                        <span className="material-icons-round text-gray-300 group-hover:text-primary transition-colors">chevron_right</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SearchCard;
