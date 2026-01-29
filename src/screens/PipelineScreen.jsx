import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import Header from '../components/Header';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { formatPipelineStage } from '../utils/formatters';


const PipelineScreen = () => {
    const navigate = useNavigate();
    const { settings } = useSettings();
    const [stats, setStats] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStage, setSelectedStage] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            // If we already have stats, don't block UI for them, but maybe refresh?
            // For simplicity, fetch parallel.
            const promises = [
                api.listCustomers({ 
                    limit: 50, 
                    pipeline_stage: selectedStage || undefined 
                })
            ];
            
            if (!stats) {
                promises.push(api.getPipelineStats());
            }

            const results = await Promise.all(promises);
            const customersData = results[0];
            
            // If we fetched stats (it was second promise)
            if (results.length > 1) {
                setStats(results[1]);
            }
            
            setCustomers(customersData);
        } catch (err) {
            console.error("Failed to fetch pipeline data:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [selectedStage]);

    // Helper data for funnel top
    const { pipeline_breakdown = {} } = stats || {};
    const pipelineData = [
        { key: 'NOT_CONTACTED', label: 'Not Contacted', count: pipeline_breakdown['NOT_CONTACTED']?.count || 0, value: pipeline_breakdown['NOT_CONTACTED']?.value || 0, color: 'bg-blue-600', hideValue: true },
        { key: 'CONTACTED', label: 'Lead', count: pipeline_breakdown['CONTACTED']?.count || 0, value: pipeline_breakdown['CONTACTED']?.value || 0, color: 'bg-blue-500', hideValue: true },
        ...(settings?.workflow_pipeline_quoted_stage ? [
            { key: 'QUOTED', label: 'Quoted', count: pipeline_breakdown['QUOTED']?.count || 0, value: pipeline_breakdown['QUOTED']?.value || 0, color: 'bg-blue-450', hideValue: true }
        ] : []),
        { key: 'CONVERTED_ONCE', label: 'Converted', count: pipeline_breakdown['CONVERTED_ONCE']?.count || 0, value: pipeline_breakdown['CONVERTED_ONCE']?.value || 0, color: 'bg-blue-400', textColor: 'text-blue-50' },
        { key: 'CONVERTED_RECURRENT', label: 'Returning', count: pipeline_breakdown['CONVERTED_RECURRENT']?.count || 0, value: pipeline_breakdown['CONVERTED_RECURRENT']?.value || 0, color: 'bg-blue-300', textColor: 'text-blue-900/60' },
        { key: 'LOST', label: 'Lost', count: pipeline_breakdown['LOST']?.count || 0, value: 0, color: 'bg-gray-200 dark:bg-gray-700', isLost: true, hideValue: true }
    ];


    const handleStageClick = (stageKey) => {
        if (selectedStage === stageKey) {
            setSelectedStage(null);
        } else {
            setSelectedStage(stageKey);
        }
    };

    const handleStatusChange = async (customerId, newStage) => {
        try {
            await api.updateCustomer(customerId, { pipeline_stage: newStage });
            // Update local state to reflect change immediately
            setCustomers(prev => prev.map(c => 
                c.id === customerId ? { ...c, pipeline_stage: newStage } : c
            ));
        } catch (err) {
            console.error("Failed to update status:", err);
            alert("Failed to update status: " + err.message);
        }
    };

    const getStatusColor = (stage) => {
        switch(stage) {
            case 'NOT_CONTACTED': return 'text-blue-600 dark:text-blue-400';
            case 'CONTACTED': return 'text-blue-500 dark:text-blue-400';
            case 'QUOTED': return 'text-blue-600 dark:text-blue-400';
            case 'CONVERTED_ONCE': return 'text-green-600 dark:text-green-400';
            case 'CONVERTED_RECURRENT': return 'text-purple-600 dark:text-purple-400';
            case 'NOT_INTERESTED': return 'text-orange-600 dark:text-orange-400';
            case 'LOST': return 'text-gray-500 dark:text-gray-400';
            default: return 'text-gray-500 dark:text-gray-400';
        }
    };

    if (loading && !stats) {
        return (
            <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
                <Header title="Sales Pipeline" subtitle="Conversion Metrics" icon="filter_alt" />
                <div className="flex-1 flex items-center justify-center">
                    <LoadingState message="Analyzing your sales funnel..." />
                </div>
            </div>
        );
    }
    
    if (error && !stats) {
        return (
             <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
                <Header title="Sales Pipeline" subtitle="Conversion Metrics" icon="filter_alt" />
                <div className="flex-1 flex items-center justify-center">
                    <ErrorState 
                        message={error} 
                        onRetry={() => fetchData()} 
                    />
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
                            const isSelected = selectedStage === stage.key;
                            const isDimmed = selectedStage && !isSelected;
                            const opacityClass = isDimmed ? 'opacity-40 grayscale' : 'opacity-100';
                            const cursorClass = 'cursor-pointer hover:opacity-90 transition-all';

                            // DESIGN-MATCHED STRAIGHT GEOMETRY
                            const N = pipelineData.length;
                            const designBaseWidth = 60; // trapezoid base at 60% width
                            const totalTrapezoids = N - 1;
                            const step = (100 - designBaseWidth) / totalTrapezoids;

                            let clipPath, stageWidth;

                            if (stage.isLost) {
                                // Final triangular stage
                                stageWidth = designBaseWidth;
                                clipPath = 'polygon(0% 0%, 100% 0%, 50% 100%)';
                            } else {
                                // Trapezoid stage
                                const topW = 100 - (index * step);
                                const bottomW = 100 - ((index + 1) * step);
                                stageWidth = topW;
                                // Shrinkage is relative to this stage's top width
                                const S = ((topW - bottomW) / (2 * topW)) * 100;
                                clipPath = `polygon(0% 0%, 100% 0%, ${100 - S}% 100%, ${S}% 100%)`;
                            }

                            return (
                                <div 
                                    key={stage.key} 
                                    onClick={() => handleStageClick(stage.key)}
                                    className={`h-14 ${stage.color} ${opacityClass} ${cursorClass} text-white flex items-center justify-between px-8 funnel-stage shadow-sm border-2 ${isSelected ? 'border-yellow-400 ring-2 ring-yellow-400/30' : 'border-transparent'} ${stage.isLost ? 'h-20 pt-3 text-gray-500 dark:text-gray-400 funnel-stage-last shadow-inner' : ''}`}
                                    style={{ 
                                        width: `${stageWidth}%`, 
                                        maxWidth: `${320 * stageWidth / 100}px`, 
                                        zIndex: 10 - index,
                                        clipPath
                                    }}
                                >
                                    <div className={`flex flex-col ${stage.isLost ? 'items-center w-full' : ''}`}>
                                        <span className={`${stage.isLost ? 'text-[10px]' : 'text-xs'} font-bold uppercase tracking-wider ${stage.textColor || ''}`}>{stage.label}</span>
                                        {stage.isLost && (
                                             <div className="text-sm font-bold leading-none mt-1">{stage.count}</div>
                                        )}
                                    </div>
                                    {!stage.isLost && (
                                        <div className="text-right">
                                            <div className={`text-sm font-bold leading-none ${stage.textColor ? stage.textColor.replace('/60', '/80') : ''}`}>{stage.count}</div>
                                            {!stage.hideValue && (
                                                <div className={`text-[10px] ${stage.textColor || 'opacity-80'}`}>${(stage.value / 1000).toFixed(1)}k</div>
                                            )}
                                        </div>
                                    )}

                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                {selectedStage ? `${formatPipelineStage(selectedStage)} Customers` : 'All Customers'}
                            </h2>
                            <button 
                                onClick={() => navigate('/search')}
                                className="flex items-center justify-center p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                title="Show All Clients"
                            >
                                <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">menu</span>
                            </button>
                        </div>
                         <span className="text-xs font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">{customers.length} {selectedStage ? 'Filtered' : 'Total'}</span>
                    </div>
                    
                    <div className="space-y-4">
                        {loading && customers.length === 0 ? (
                             <LoadingState message="Filtering customers..." />
                        ) : customers.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                No customers found in this stage.
                            </div>
                        ) : (
                            customers.map((customer) => {
                                return (
                                    <div key={customer.id} className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary font-bold">
                                                    {customer.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900 dark:text-white">{customer.name}</h3>
                                                    {customer.job_count > 0 && (
                                                        <p className="text-[10px] text-gray-500 font-medium">
                                                            {customer.job_count} Jobs • ${customer.total_value?.toLocaleString()} total
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="relative group/status flex items-center">
                                                <select 
                                                    value={customer.pipeline_stage}
                                                    onChange={(e) => handleStatusChange(customer.id, e.target.value)}
                                                    className={`appearance-none bg-none bg-transparent text-base md:text-[10px] font-bold pl-0 pr-4 py-0 rounded-[2px] uppercase cursor-pointer focus:outline-none transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700 ${getStatusColor(customer.pipeline_stage)}`}
                                                    style={{ backgroundImage: 'none' }}
                                                >
                                                    <option value="NOT_CONTACTED">Not Contacted</option>
                                                    <option value="CONTACTED">Lead</option>
                                                    <option value="QUOTED">Quoted</option>
                                                    <option value="CONVERTED_ONCE">Converted</option>
                                                    <option value="CONVERTED_RECURRENT">Returning</option>
                                                    <option value="NOT_INTERESTED">Not Interested</option>
                                                    <option value="LOST">Lost</option>
                                                </select>
                                                <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none opacity-30 group-hover/status:opacity-60 transition-opacity">expand_more</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                             <button onClick={() => navigate(`/clients/${customer.id}`)} className="flex-1 bg-white dark:bg-surface-dark border-2 border-primary text-primary py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                                <span className="material-symbols-outlined text-sm">visibility</span> View Profile
                                            </button>
                                            <div className="flex-[1.5] flex gap-2">
                                                <button 
                                                    onClick={() => customer.phone && window.open(`tel:${customer.phone}`, '_self')} 
                                                    className={`flex-1 ${customer.phone ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'} py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
                                                    disabled={!customer.phone}
                                                >
                                                    <span className="material-symbols-outlined text-sm">call</span> Call
                                                </button>
                                                {settings?.workflow_show_whatsapp_button && (
                                                    <button 
                                                        onClick={() => customer.phone && window.open(`https://wa.me/${customer.phone.replace(/\D/g, '')}`, '_blank')} 
                                                        className={`flex-1 ${customer.phone ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'} py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
                                                        disabled={!customer.phone}
                                                        title="WhatsApp"
                                                    >
                                                        <span className="material-symbols-outlined text-sm">chat</span>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default PipelineScreen;
