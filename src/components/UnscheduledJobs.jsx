import React from 'react';
import { useNavigate } from 'react-router-dom';

const UnscheduledJobs = ({ jobs }) => {
    const navigate = useNavigate();

    if (!jobs || jobs.length === 0) return null;

    return (
        <div className="mt-8 mb-12">
            <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary">inventory_2</span>
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">Unscheduled Jobs</h2>
                    <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-black">{jobs.length}</span>
                </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2">
                {jobs.map(job => (
                    <div 
                        key={job.id} 
                        className="min-w-[240px] max-w-[280px] bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3 group hover:border-primary/30 transition-all active:scale-[0.98]"
                    >
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{job.status}</span>
                            <div className="bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded text-[10px] text-gray-400 font-medium">
                                {job.estimated_duration || 60}m
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 mb-1">{job.description}</h3>
                            <div className="flex items-center gap-1.5 opacity-60">
                                <span className="material-icons-round text-[14px]">person</span>
                                <span className="text-xs truncate">{job.customer?.name || 'No customer'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 opacity-60">
                                <span className="material-icons-round text-[14px]">location_on</span>
                                <span className="text-xs truncate">{job.location || 'No location'}</span>
                            </div>
                        </div>

                        <button 
                            onClick={() => navigate(`/jobs/${job.id}/edit`)}
                            className="w-full mt-2 py-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-round text-sm">calendar_today</span>
                            Schedule Job
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UnscheduledJobs;
