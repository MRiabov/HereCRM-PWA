import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';
import { formatPipelineStage } from '../utils/formatters';


const PipelineScreen = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null); // Reuse dashboard stats for the funnel top part
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsData, customersData] = await Promise.all([
                    api.getDashboardStats(),
                    api.listCustomers({ limit: 50 }) // Fetch enough to show some list
                ]);
                setStats(statsData);
                setCustomers(customersData);
            } catch (err) {
                console.error("Failed to fetch pipeline data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Helper data for funnel top, mostly reusing structure but populating with API data if available
    const { pipeline_breakdown = {} } = stats || {};
    const pipelineData = [
        { label: 'Not Contacted', count: pipeline_breakdown['Not Contacted']?.count || 0, value: pipeline_breakdown['Not Contacted']?.value || 0, color: 'bg-blue-600' },
        { label: 'Lead', count: pipeline_breakdown['Lead']?.count || 0, value: pipeline_breakdown['Lead']?.value || 0, color: 'bg-blue-500' },
        { label: 'Converted', count: pipeline_breakdown['Converted']?.count || 0, value: pipeline_breakdown['Converted']?.value || 0, color: 'bg-blue-400', textColor: 'text-blue-50' },
        { label: 'Returning', count: pipeline_breakdown['Returning']?.count || 0, value: pipeline_breakdown['Returning']?.value || 0, color: 'bg-blue-300', textColor: 'text-blue-900/60' },
        { label: 'Lost', count: pipeline_breakdown['Lost']?.count || 0, value: 0, color: 'bg-gray-200 dark:bg-gray-700', isLost: true }
    ];

    if (loading) {
        return (
            <div className="bg-background-light dark:bg-background-dark h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }
    
    if (error) {
        return (
             <div className="bg-background-light dark:bg-background-dark h-full flex items-center justify-center">
                <div className="text-red-500 text-center">
                     <p>Error loading pipeline</p>
                     <button onClick={() => window.location.reload()} className="mt-2 text-primary">Retry</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <Header 
                title="Sales Pipeline" 
                subtitle="Conversion Metrics" 
                icon="filter_alt"
            />

            <main className="flex-1 overflow-y-auto pb-24">
                <section className="p-6 bg-white dark:bg-surface-dark/50 border-b border-border-light dark:border-border-dark">
                    <div className="flex flex-col items-center gap-1">
                        {pipelineData.map((stage, index) => {
                            if (stage.isLost) {
                                return (
                                    <div key={index} className={`w-[60%] max-w-[168px] h-20 ${stage.color} text-gray-500 dark:text-gray-400 flex flex-col items-center justify-start pt-3 funnel-stage-last shadow-inner`}>
                                        <span className="text-[10px] font-bold uppercase tracking-wider">{stage.label}</span>
                                        <div className="text-center mt-1">
                                            <div className="text-sm font-bold leading-none">{stage.count}</div>
                                        </div>
                                    </div>
                                );
                            }
                            const widthPercent = 100 - (index * 10);
                            return (
                                <div key={index} 
                                    className={`h-14 ${stage.color} text-white flex items-center justify-between px-8 funnel-stage shadow-sm`}
                                    style={{ width: `${widthPercent}%`, maxWidth: `${280 - (index * 28)}px` }}
                                >
                                    <span className={`text-xs font-bold uppercase tracking-wider ${stage.textColor || ''}`}>{stage.label}</span>
                                    <div className="text-right">
                                        <div className={`text-sm font-bold leading-none ${stage.textColor ? stage.textColor.replace('/60', '/80') : ''}`}>{stage.count}</div>
                                        <div className={`text-[10px] ${stage.textColor || 'opacity-80'}`}>${(stage.value / 1000).toFixed(1)}k</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">All Customers</h2>
                            <button 
                                onClick={() => navigate('/search')}
                                className="flex items-center justify-center p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                title="Show All Clients"
                            >
                                <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">menu</span>
                            </button>
                        </div>
                         <span className="text-xs font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">{customers.length} Total</span>
                    </div>
                    
                    <div className="space-y-4">
                        {customers.map((customer) => (
                            <div key={customer.id} className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary font-bold">
                                            {customer.name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{customer.name}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{customer.pipeline_stage || "N/A"}</p>
                                        </div>
                                    </div>
                                     <span className="text-[10px] font-bold text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded uppercase">{customer.pipeline_stage}</span>
                                </div>
                                <div className="flex gap-2">
                                     <button onClick={() => navigate(`/clients/${customer.id}`)} className="flex-1 bg-white dark:bg-surface-dark border-2 border-primary text-primary py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                        <span className="material-symbols-outlined text-sm">visibility</span> View Profile
                                    </button>
                                    <button onClick={() => navigate('/chat')} className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                        <span className="material-symbols-outlined text-sm">chat</span> Message
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

        </div>
    );
};

export default PipelineScreen;
