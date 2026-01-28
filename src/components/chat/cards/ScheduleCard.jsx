import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../../../context/SettingsContext';

const ScheduleCard = ({ data, onExecute }) => {
    const navigate = useNavigate();
    const { isSingleUserBusiness } = useSettings();
    const { date, jobs = [], employees = [], unscheduled = [] } = data || {};
    
    // Process and flatten jobs from different potential data sources
    const displayJobs = useMemo(() => {
        let allJobs = [];

        // 1. If we have the direct 'jobs' array (standard format)
        if (jobs && jobs.length > 0) {
            allJobs = [...jobs];
        } 
        // 2. If we have the 'employees' grouped format from ShowScheduleTool
        else if (employees && employees.length > 0) {
            employees.forEach(emp => {
                if (emp.jobs && emp.jobs.length > 0) {
                    emp.jobs.forEach(job => {
                        allJobs.push({
                            ...job,
                            employee: emp.name // Inject employee name if not in job
                        });
                    });
                }
            });
        }

        // Add unscheduled jobs if present
        if (unscheduled && unscheduled.length > 0) {
            unscheduled.forEach(job => {
                allJobs.push({
                    ...job,
                    employee: 'Unassigned'
                });
            });
        }

        // Format and sort jobs
        return allJobs.map(job => {
            let timeStr = 'TBD';
            let sortTime = Infinity;

            if (job.time) {
                timeStr = job.time;
            } else if (job.scheduled_at) {
                const dateObj = new Date(job.scheduled_at);
                timeStr = dateObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
                sortTime = dateObj.getTime();
            }

            return {
                id: job.id,
                time: timeStr,
                title: job.title || job.description || 'Untitled Job',
                employee: job.employee || job.assigned_to || 'Unassigned',
                address: job.location || job.address || 'Location not set',
                status: job.status || 'PENDING',
                sortTime
            };
        }).sort((a, b) => a.sortTime - b.sortTime);
    }, [jobs, employees, unscheduled]);

    const formattedDate = date ? new Date(date).toLocaleDateString(undefined, { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
    }) : new Date().toLocaleDateString(undefined, { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
    });

    return (
        <div className="bg-background-light dark:bg-background-dark/50 rounded-[2.5rem] shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2 relative">
            <div className="p-6 pb-2">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">Your Schedule</p>
                        <h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{formattedDate}</h2>
                    </div>
                    <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-primary shadow-sm">
                        <span className="material-symbols-outlined font-bold">calendar_today</span>
                    </div>
                </div>

                <div className="space-y-1 bg-white dark:bg-surface-dark rounded-3xl border border-slate-100 dark:border-slate-800 shadow-soft overflow-hidden">
                    {displayJobs.length > 0 ? (
                        displayJobs.map((job, idx) => {
                            const timeParts = job.time.split(' ');
                            const timeVal = timeParts[0];
                            const ampm = timeParts[1] || '';

                            return (
                                <div key={job.id || idx} className={`p-4 flex items-start gap-4 ${idx < displayJobs.length - 1 ? 'border-b border-slate-50 dark:border-slate-800/50' : ''}`}>
                                    <div className="flex flex-col items-center min-w-[50px] pt-1">
                                        <p className="text-[13px] font-black text-slate-900 dark:text-white leading-none">{timeVal}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{ampm}</p>
                                    </div>
                                    
                                    <div className="flex-1 space-y-1">
                                        <h3 className="text-[15px] font-extrabold text-slate-900 dark:text-white leading-tight">{job.title}</h3>
                                        {!isSingleUserBusiness && (
                                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{job.employee}</p>
                                        )}
                                        <div className="flex items-center gap-1 text-slate-400 pt-0.5">
                                            <span className="material-symbols-outlined text-[14px]">location_on</span>
                                            <span className="text-[11px] font-medium truncate max-w-[150px]">{job.address}</span>
                                        </div>
                                    </div>

                                    <button 
                                        onClick={() => job.id && navigate(`/jobs/${job.id}/edit`)}
                                        className="bg-blue-50 dark:bg-blue-900/40 text-primary text-[11px] font-black px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all active:scale-95 self-center"
                                    >
                                        View
                                    </button>
                                </div>
                            );
                        })
                    ) : (
                        <div className="p-8 text-center">
                            <p className="text-sm font-medium text-slate-400 dark:text-slate-500">No jobs scheduled for this date.</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="p-6 pt-4">
                <button 
                    onClick={() => onExecute('AutorouteTool', { date })}
                    className="w-full bg-primary hover:bg-blue-600 text-white font-black py-4 rounded-2xl shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                    <span className="material-symbols-outlined text-xl">route</span>
                    <span>Optimize Route</span>
                </button>
            </div>
        </div>
    );
};

export default ScheduleCard;
