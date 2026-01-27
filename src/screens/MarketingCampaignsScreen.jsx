import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import { api } from '../services/api';

const MarketingCampaignsScreen = () => {
    const navigate = useNavigate();
    const { settings } = useSettings();
    const [campaigns, setCampaigns] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
        const fetchCampaigns = async () => {
            try {
                setLoading(true);
                const data = await api.listCampaigns();
                setCampaigns(data);
                setError(null);
            } catch (err) {
                console.error('Error fetching campaigns:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCampaigns();
    }, []);

    if (loading) return <LoadingState />;
    if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
            <header className="pt-12 pb-4 px-6 flex items-center justify-between bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-primary">
                        <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Marketing</h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Campaigns & Broadcasts</p>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar p-6 pb-32">
                <div className="space-y-4">
                    {campaigns.map((campaign) => (
                        <div key={campaign.id} onClick={() => navigate(`/marketing/${campaign.id}`)} className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-between active:scale-95 transition-transform cursor-pointer">
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white capitalize">{campaign.name}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {new Date(campaign.created_at).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                    campaign.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 
                                    campaign.status === 'sending' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                                    'bg-gray-100 dark:bg-gray-700 text-gray-500'
                                }`}>
                                    {campaign.status.toUpperCase()}
                                </span>
                                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                            </div>
                        </div>
                    ))}
                    
                    {campaigns.length === 0 && (
                        <div className="text-center py-10">
                            <p className="text-gray-500 dark:text-gray-400">No campaigns yet.</p>
                        </div>
                    )}
                </div>
            </main>

            <div className="absolute bottom-0 w-full p-6 z-30 pointer-events-none">
                <div className="flex justify-end pointer-events-auto">
                    <button 
                        onClick={() => navigate('/marketing/new')}
                        className="w-14 h-14 bg-primary rounded-2xl shadow-lg shadow-blue-500/40 flex items-center justify-center text-white hover:bg-primary-dark transition-all transform active:scale-90"
                    >
                        <span className="material-symbols-outlined text-3xl font-bold">add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MarketingCampaignsScreen;
