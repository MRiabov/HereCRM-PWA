import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import JobTimer from './JobTimer';

const JobCard = memo(({
    job,
    prevJob,
    distanceInfo,
    unit = 'mi',
    isSingleUserBusiness,
    onStart,
    onPause,
    onComplete
}) => {
    const navigate = useNavigate();

    const isUpcoming = job.status === 'PENDING';
    const isActive = job.status === 'IN_PROGRESS';
    const isPaused = job.status === 'PAUSED';
    const isCompleted = job.status === 'COMPLETED';

    const jobTime = job.scheduled_at ? new Date(job.scheduled_at) : null;
    const hours = jobTime ? jobTime.getHours() : 0;
    const minutes = jobTime ? jobTime.getMinutes().toString().padStart(2, '0') : '00';
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;

    const handleRouteClick = (e) => {
        e.stopPropagation();
        if (!prevJob) return;
        const origin = prevJob.location
            ? encodeURIComponent(prevJob.location)
            : `${prevJob.latitude},${prevJob.longitude}`;
        const destination = job.location
            ? encodeURIComponent(job.location)
            : `${job.latitude},${job.longitude}`;
        window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`, '_blank');
    };

    return (
        <React.Fragment>
            {distanceInfo && (
                <div
                    className="relative z-10 flex gap-4 -mt-4 mb-2 cursor-pointer group"
                    onClick={handleRouteClick}
                >
                    <div className="min-w-[3.5rem]"></div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-800/20 text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        <span className="material-icons-round text-xs">commute</span>
                        {distanceInfo} {unit} travel · Get Directions
                    </div>
                </div>
            )}

            <div className={`relative z-10 mb-6 flex gap-4 ${isCompleted ? 'opacity-75 grayscale-[0.5]' : ''}`}>
                <div className="flex flex-col items-end min-w-[3.5rem] pt-3">
                    <span className={`text-sm font-bold ${isActive || isPaused ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>{jobTime ? `${formattedHours}:${minutes}` : '--:--'}</span>
                    <span className={`text-xs ${isActive || isPaused ? 'text-primary' : 'text-gray-400'}`}>{jobTime ? ampm : ''}</span>
                </div>

                <div
                    onClick={() => navigate(`/jobs/${job.id}/edit`)}
                    className={`flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border ${isActive || isPaused ? 'shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-800' : 'border-gray-100 dark:border-gray-800'} cursor-pointer hover:border-primary/30 transition-all`}
                >
                    {isActive && (
                        <div className="flex justify-between items-start mb-2 gap-2">
                            <span className="inline-block px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold uppercase tracking-wide">In Progress</span>
                            <JobTimer begunAt={job.begun_at} totalDurationSeconds={job.total_actual_duration_seconds} status={job.status} />
                        </div>
                    )}
                    {isPaused && (
                        <div className="flex justify-between items-start mb-2 gap-2">
                            <span className="inline-block px-2 py-1 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wide">Paused (On Break)</span>
                            <JobTimer begunAt={job.begun_at} totalDurationSeconds={job.total_actual_duration_seconds} status={job.status} />
                        </div>
                    )}
                    {isCompleted && (
                        <div className="absolute top-0 right-0 p-3">
                            <div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full p-1">
                                <span className="material-icons-round text-base font-bold">check</span>
                            </div>
                        </div>
                    )}

                    <h3 className={`font-bold text-gray-900 dark:text-white ${isActive ? 'text-xl' : 'text-lg'} mb-1`}>{job.description}</h3>

                    {job.customer?.name && (
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons-round text-gray-400 text-sm">person</span>
                            <span className="text-sm font-bold text-primary">{job.customer.name}</span>
                        </div>
                    )}

                    {!isSingleUserBusiness && (
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
                                {job.employee?.name ? job.employee.name.substring(0,2).toUpperCase() : 'NA'}
                            </div>
                            <span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">{job.employee?.name || (job.employee?.email ? job.employee.email.split('@')[0] : 'Unassigned')}</span>
                        </div>
                    )}

                    <div className={`flex items-start gap-2 ${isActive || isPaused ? 'mb-5' : 'mb-3'}`}>
                        <span className="material-icons-round text-gray-400 text-sm mt-0.5">location_on</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400 leading-snug">{job.location || 'No location set'}</span>
                    </div>

                    {isActive && (
                        <div className="flex gap-2">
                            <button
                                onClick={(e) => { e.stopPropagation(); onComplete(job.id); }}
                                className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                            >
                                <span className="material-icons-round">check_circle</span>
                                Finish Job
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); onPause(job.id); }}
                                className="flex-1 bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-800/40 text-amber-700 dark:text-amber-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4"
                            >
                                <span className="material-icons-round text-lg">pause</span>
                                Pause
                            </button>
                        </div>
                    )}

                    {isPaused && (
                        <div className="flex gap-2">
                            <button
                                onClick={(e) => { e.stopPropagation(); onStart(job.id); }}
                                className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                            >
                                <span className="material-icons-round">play_arrow</span>
                                Continue
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); onComplete(job.id); }}
                                className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4"
                            >
                                <span className="material-icons-round text-lg">check_circle</span>
                                Finish
                            </button>
                        </div>
                    )}

                    {!isActive && !isPaused && !isCompleted && (
                        <div className="flex gap-2 mt-2">
                            <button
                                onClick={(e) => { e.stopPropagation(); onStart(job.id); }}
                                className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95"
                            >
                                Start Job
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); navigate(`/jobs/${job.id}/edit`); }}
                                className="px-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors shadow-sm"
                            >
                                <span className="material-icons-round">edit</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </React.Fragment>
    );
});

export default JobCard;
