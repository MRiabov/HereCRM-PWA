import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import Header from '../components/Header';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

const DashboardScreen = () => {
    const navigate = useNavigate();
    const { settings } = useSettings();
    const { user } = useUser();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [recentActivity, setRecentActivity] = useState([]);

    const userRole = user?.publicMetadata?.role?.toUpperCase() || 'EMPLOYEE';
    const isOwner = userRole === 'OWNER';
    const isManager = userRole === 'MANAGER';
    const isAtLeastManager = isOwner || isManager;

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [statsData, activityData] = await Promise.all([
                api.getDashboardStats(),
                api.getRecentActivity()
            ]);
            setStats(statsData);
            setRecentActivity(activityData);
        } catch (err) {
            console.error("Failed to fetch dashboard data:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading && !stats) {
        return (
            <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
                <Header title="Sales Pipeline" subtitle="Loading..." icon="filter_alt" />
                <div className="flex-1 flex items-center justify-center">
                    <LoadingState message="Loading your dashboard..." />
                </div>
            </div>
        );
    }

    if (error && !stats) {
        return (
            <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
                <Header title="Sales Pipeline" subtitle="Overview" icon="filter_alt" />
                <div className="flex-1 flex items-center justify-center">
                    <ErrorState 
                        message={error} 
                        onRetry={fetchData} 
                    />
                </div>
            </div>
        );
    }


    const { pipeline_breakdown = {} } = stats || {};

    // Helper to extract numeric value from string if needed, mostly ready to use though
    // Assuming backend returns numbers or string numbers
    const pipelineData = [
        { label: 'Not Contacted', count: pipeline_breakdown['not_contacted']?.count || 0, value: pipeline_breakdown['not_contacted']?.value || 0, color: 'bg-blue-600' },
        { label: 'Lead', count: pipeline_breakdown['contacted']?.count || 0, value: pipeline_breakdown['contacted']?.value || 0, color: 'bg-blue-500' },
        { label: 'Converted', count: pipeline_breakdown['converted_once']?.count || 0, value: pipeline_breakdown['converted_once']?.value || 0, color: 'bg-blue-400', textColor: 'text-blue-50' },
        { label: 'Returning', count: pipeline_breakdown['converted_recurrent']?.count || 0, value: pipeline_breakdown['converted_recurrent']?.value || 0, color: 'bg-blue-300', textColor: 'text-blue-900/60' },
        { label: 'Lost', count: pipeline_breakdown['lost']?.count || 0, value: 0, color: 'bg-gray-200 dark:bg-gray-700', isLost: true }
    ];

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
            <Header 
                title="Sales Pipeline" 
                subtitle={isAtLeastManager ? "Conversion Metrics" : "Active Funnel"}
                icon="filter_alt"
            />
            
            <main className="flex-1 overflow-y-auto pb-24">
                <section className="p-6 bg-white dark:bg-surface-dark/50 border-b border-gray-200 dark:border-gray-800">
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
                                        {isAtLeastManager && <div className={`text-[10px] ${stage.textColor || 'opacity-80'}`}>${(stage.value / 1000).toFixed(1)}k</div>}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
                
                {isAtLeastManager && (
                    <section className="px-6 py-2">
                        <button 
                            onClick={() => navigate('/settings/data-management')}
                            className="w-full bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-soft flex items-center gap-4 group active:scale-[0.98] transition-all"
                        >
                            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-2xl">database</span>
                            </div>
                            <div className="flex-1 text-left">
                                <h3 className="font-bold text-gray-900 dark:text-white">Data Management</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Import & Export customer data</p>
                            </div>
                            <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">chevron_right</span>
                        </button>
                    </section>
                )}
                
                <section className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</h2>
                        {stats?.active_leads_count > 0 && (
                            <span className="text-xs font-bold bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-1 rounded-full">
                                {stats.active_leads_count} Active
                            </span>
                        )}
                    </div>
                    <div className="space-y-4">
                        {recentActivity.map((activity, index) => (
                            <div key={index} className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary font-bold">
                                            {activity.title.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white">{activity.title}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{activity.description}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400">
                                        {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <div className="flex gap-2">
                                    {activity.type === 'message' && (
                                        <button onClick={() => navigate(`/chat/${activity.metadata?.user_id || ''}`)} className="flex-1 bg-primary text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                            <span className="material-icons-round text-sm">chat</span> Message
                                        </button>
                                    )}
                                    {activity.type === 'job_update' && (
                                         <button onClick={() => navigate('/schedule')} className="flex-1 bg-white dark:bg-surface-dark border-2 border-primary text-primary py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                            <span className="material-icons-round text-sm">visibility</span> View Job
                                        </button>
                                    )}
                                     {activity.type === 'invoice_paid' && settings?.workflow_invoicing !== 'never' && (
                                         <button onClick={() => navigate('/invoices')} className="flex-1 bg-green-500 text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                            <span className="material-icons-round text-sm">receipt</span> View Invoice
                                        </button>
                                    )}
                                    {activity.type === 'new_request' && (
                                         <button onClick={() => navigate(`/requests/new?requestId=${activity.metadata?.request_id || ''}`)} className="flex-1 bg-amber-500 text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                                            <span className="material-symbols-outlined text-sm">assignment</span> View Request
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {recentActivity.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                                    <span className="material-icons-round text-3xl text-gray-400 dark:text-gray-500">history</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No recent activity</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px]">
                                    Your timeline is clear for now.
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default DashboardScreen;
