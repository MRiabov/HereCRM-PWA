import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import Header from '../components/Header';

const ActionButton = ({ icon, label, onClick, disabled }) => (
    <button 
        onClick={disabled ? undefined : onClick}
        disabled={disabled}
        className={`flex flex-col items-center group ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
    >
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-1 transition-transform ${
            disabled 
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400' 
                : 'bg-blue-50 dark:bg-blue-900/30 text-primary group-active:scale-95'
        }`}>
            <span className="material-icons-round text-xl">{icon}</span>
        </div>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 capitalize">{label}</span>
    </button>
);

const ClientProfileScreen = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [customer, setCustomer] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [jobsLoading, setJobsLoading] = useState(true);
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
                console.log('[DEBUG] Customer Data:', data);
                setCustomer(data);
                
                // Fetch jobs
                try {
                    const jobsData = await api.listJobs({ customer_id: id });
                    console.log('[DEBUG] Jobs Data:', jobsData);
                    
                    if (jobsData && !Array.isArray(jobsData) && jobsData.jobs) {
                        // Single JobListResponse object
                        setJobs([jobsData]);
                    } else if (Array.isArray(jobsData)) {
                        if (jobsData.length > 0 && !jobsData[0].jobs) {
                            // Flat list of jobs, group them by date for the UI
                            const grouped = jobsData.reduce((acc, job) => {
                                const date = job.scheduled_at ? job.scheduled_at.split('T')[0] : 'No Date';
                                let group = acc.find(g => g.date === date);
                                if (!group) {
                                    group = { date, jobs: [] };
                                    acc.push(group);
                                }
                                group.jobs.push(job);
                                return acc;
                            }, []);
                            // Sort groups by date descending
                            grouped.sort((a, b) => new Date(b.date) - new Date(a.date));
                            setJobs(grouped);
                        } else {
                            // Already grouped or empty
                            setJobs(jobsData);
                        }
                    } else {
                        setJobs([]);
                    }
                } catch (jobErr) {
                    console.error("Failed to fetch jobs:", jobErr);
                    // Don't block main profile load, just show empty jobs
                    setJobs([]);
                } finally {
                    setJobsLoading(false);
                }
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
    if (!id && !customer) {
         return (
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

    const displayName = customer.name || [customer.first_name, customer.last_name].filter(Boolean).join(' ') || 'Unknown Client';
    
    // Improved address logic to catch all common fields
    const displayAddress = customer.street || 
                           customer.address || 
                           customer.full_address ||
                           [customer.city, customer.state, customer.postal_code].filter(Boolean).join(', ') || 
                           customer.city || 
                           customer.postal_code;
                           
    const hasMapAddress = !!(customer.street || customer.address || customer.full_address || customer.city || customer.postal_code || (customer.latitude && customer.longitude));

    console.log('[DEBUG] Rendering ClientProfileScreen for ID:', id, 'Address:', displayAddress);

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
            <main className="flex-1 px-4 py-6 max-w-md mx-auto w-full overflow-y-auto no-scrollbar pb-40">
                <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center mb-6">

                <h2 className="text-xl font-bold mb-1 mt-4">{displayName}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 text-center px-4">
                        {displayAddress || 'No address provided'}
                    </p>
                    <div className="flex items-center justify-center space-x-6 w-full">
                        <ActionButton 
                            icon="call" 
                            label="call" 
                            disabled={!customer.phone}
                            onClick={() => window.open(`tel:${customer.phone}`, '_self')}
                        />
                        <ActionButton 
                            icon="message" 
                            label="message" 
                            disabled={!customer.phone}
                            onClick={() => navigate(`/chat/${id}`)}
                        />
                        <ActionButton 
                            icon="email" 
                            label="email" 
                            disabled={!customer.email}
                            onClick={() => window.open(`mailto:${customer.email}`, '_self')}
                        />
                        <ActionButton 
                            icon="map" 
                            label="map" 
                            disabled={!hasMapAddress}
                            onClick={() => {
                                window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(displayAddress)}`, '_blank');
                            }}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1 font-medium">Pipeline Stage</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white uppercase leading-tight break-words">
                            {customer.pipeline_stage?.replace(/_/g, ' ')}
                        </div>
                    </div>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium">Details</div>
                        <div className="space-y-2">
                            <div>
                                <div className="text-[10px] text-gray-400 uppercase tracking-wider">Email</div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white truncate" title={customer.email}>
                                    {customer.email || 'No Email'}
                                </div>
                            </div>
                            <div>
                                <div className="text-[10px] text-gray-400 uppercase tracking-wider">Phone</div>
                                <div className="text-sm font-medium text-gray-900 dark:text-white truncate" title={customer.phone}>
                                    {customer.phone || 'No Phone'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">Job History</h3>
                    <button 
                        onClick={() => {
                            console.log('[DEBUG] + New Job button clicked. id:', id);
                            navigate(`/jobs/new?customerId=${id}`);
                        }}
                        className="text-xs font-medium text-primary bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                    >
                        + New Job
                    </button>
                </div>
                
                {jobsLoading ? (
                    <div className="flex justify-center py-4">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                    </div>
                ) : jobs.length > 0 ? (
                    <div className="space-y-4">
                        {jobs.map((group, groupIndex) => (
                            <div key={groupIndex}>
                                <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2 sticky top-0 bg-background-light dark:bg-background-dark py-1 z-10">
                                    {group.date !== 'No Date' 
                                        ? new Date(group.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
                                        : 'Undated Services'}
                                </div>
                                <div className="space-y-3">
                                    {group.jobs.map((job) => (
                                        <div key={job.id} onClick={() => navigate(`/jobs/${job.id}`)} className="bg-surface-light dark:bg-surface-dark p-3 rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm flex items-start gap-3 active:scale-[0.99] transition-transform cursor-pointer">
                                            <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                                                job.status === 'completed' ? 'bg-green-500' : 
                                                job.status === 'cancelled' ? 'bg-red-500' :
                                                job.status === 'in_progress' ? 'bg-blue-500' :
                                                'bg-yellow-500'
                                            }`} />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start mb-0.5">
                                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate pr-2">{job.description || 'Service'}</h4>
                                                    <span className="text-xs font-bold text-gray-900 dark:text-white">${job.value || 0}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-icons-round text-[14px]">schedule</span>
                                                        {job.scheduled_at 
                                                            ? new Date(job.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                                            : 'Not scheduled'
                                                        }
                                                    </span>
                                                    {job.location && (
                                                        <span className="flex items-center gap-1 truncate max-w-[120px]">
                                                            <span className="material-icons-round text-[14px]">location_on</span>
                                                            {job.location}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400 text-sm bg-surface-light dark:bg-surface-dark rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
                        No job history available.
                    </div>
                )}
            </main>
        </div>
    );
};

export default ClientProfileScreen;
