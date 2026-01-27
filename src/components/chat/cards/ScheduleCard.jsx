import React from 'react';
import { useNavigate } from 'react-router-dom';

const ScheduleCard = ({ data, onExecute }) => {
    const navigate = useNavigate();
    const { date, jobs = [] } = data || {};
    
    // Fallback jobs if none provided (for demo/dev)
    const displayJobs = jobs.length > 0 ? jobs : [
        { 
            id: 'demo-1',
            time: '9:00 AM', 
            title: 'AC Maintenance', 
            employee: 'Alice Smith', 
            address: '129 W 81st St, NY',
            status: 'scheduled'
        },
        { 
            id: 'demo-2',
            time: '10:30 AM', 
            title: 'Furnace Repair', 
            employee: 'Bob Jones', 
            address: '500 W 23rd St, NY',
            status: 'scheduled'
        },
        { 
            id: 'demo-3',
            time: '12:00 PM', 
            title: 'Thermostat Install', 
            employee: 'Charlie Brown', 
            address: '250 E 42nd St, NY',
            status: 'scheduled'
        }
    ];

    const formattedDate = date ? new Date(date).toLocaleDateString(undefined, { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
    }) : 'Tuesday, Jan 19';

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
                    {displayJobs.map((job, idx) => (
                        <div key={idx} className={`p-4 flex items-start gap-4 ${idx < displayJobs.length - 1 ? 'border-b border-slate-50 dark:border-slate-800/50' : ''}`}>
                            <div className="flex flex-col items-center min-w-[50px] pt-1">
                                <p className="text-[13px] font-black text-slate-900 dark:text-white leading-none">{job.time.split(' ')[0]}</p>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{job.time.split(' ')[1]}</p>
                            </div>
                            
                            <div className="flex-1 space-y-1">
                                <h3 className="text-[15px] font-extrabold text-slate-900 dark:text-white leading-tight">{job.title || job.description}</h3>
                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{job.employee || job.assigned_to}</p>
                                <div className="flex items-center gap-1 text-slate-400 pt-0.5">
                                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                                    <span className="text-[11px] font-medium truncate max-w-[150px]">{job.address || job.location || 'Location not set'}</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => job.id && navigate(`/jobs/${job.id}/edit`)}
                                className="bg-blue-50 dark:bg-blue-900/40 text-primary text-[11px] font-black px-4 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all active:scale-95 self-center"
                            >
                                View
                            </button>
                        </div>
                    ))}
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
