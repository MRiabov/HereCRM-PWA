import React, { useState } from 'react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import QuickScheduleBottomSheet from './QuickScheduleBottomSheet';

const UnscheduledJobs = ({ jobs, error, onRefresh }) => {
    const { showToast } = useToast();
    const [selectedJob, setSelectedJob] = useState(null);

    if (error) {
        return (
            <div className="mt-8 mb-12 px-2">
                <div className="flex items-center gap-2 mb-4 text-red-500">
                    <span className="material-icons-round">error_outline</span>
                    <h2 className="text-xl font-bold">Unscheduled Jobs</h2>
                </div>
                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-red-600 dark:text-red-400 font-medium">{error}</p>
                </div>
            </div>
        );
    }

    if (!jobs || jobs.length === 0) return null;

    const handleConfirm = async ({ jobId, scheduledAt, employeeId }) => {
        try {
            await api.updateJob(jobId, {
                scheduled_at: scheduledAt,
                employee_id: employeeId,
                status: 'SCHEDULED'
            });
            showToast("Job scheduled successfully");
            setSelectedJob(null);
            if (onRefresh) onRefresh();
        } catch (err) {
            console.error("Failed to schedule job:", err);
            showToast("Failed to schedule job: " + err.message);
        }
    };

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
                        onClick={() => setSelectedJob(job)}
                        className="min-w-[240px] max-w-[280px] bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3 group hover:border-primary/30 transition-all active:scale-[0.98] cursor-pointer"
                    >
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{job.status}</span>
                            <div className="bg-gray-50 dark:bg-gray-800 px-2 py-0.5 rounded text-[10px] text-gray-400 font-medium">
                                {job.estimated_duration || 60}m
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 mb-1">{job.description}</h3>
                            <div className="flex items-center gap-1.5 opacity-60 text-gray-600 dark:text-gray-400">
                                <span className="material-icons-round text-[14px]">person</span>
                                <span className="text-xs truncate">{job.customer?.name || 'No customer'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 opacity-60 text-gray-600 dark:text-gray-400">
                                <span className="material-icons-round text-[14px]">location_on</span>
                                <span className="text-xs truncate">{job.location || 'No location'}</span>
                            </div>
                        </div>

                        <button 
                            className="w-full mt-2 py-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-round text-sm">calendar_today</span>
                            Schedule Job
                        </button>
                    </div>
                ))}
            </div>

            {selectedJob && (
                <QuickScheduleBottomSheet 
                    job={selectedJob}
                    onClose={() => setSelectedJob(null)}
                    onConfirm={handleConfirm}
                />
            )}
        </div>
    );
};

export default UnscheduledJobs;
