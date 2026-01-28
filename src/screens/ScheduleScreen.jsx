import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import Header from '../components/Header';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import UnscheduledJobs from '../components/UnscheduledJobs';

const JobTimer = ({ begunAt, totalDurationSeconds, status }) => {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        if (status !== 'in_progress') {
            setElapsed(totalDurationSeconds);
            return;
        }

        const calculate = () => {
            const start = new Date(begunAt).getTime();
            const now = new Date().getTime();
            const currentSession = Math.floor((now - start) / 1000);
            setElapsed(totalDurationSeconds + currentSession);
        };

        calculate();
        const interval = setInterval(calculate, 1000);
        return () => clearInterval(interval);
    }, [begunAt, totalDurationSeconds, status]);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        
        if (h > 0) return `${h}h ${m}m ${s}s`;
        if (m > 0) return `${m}m ${s}s`;
        return `${s}s`;
    };

    return (
        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-[10px] font-bold uppercase tracking-wide">
            <span className="material-icons-round text-[12px]">timer</span>
            {status === 'in_progress' ? 'Running: ' : 'Total: '}
            {formatTime(elapsed)}
        </div>
    );
};

const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const ScheduleScreen = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useUser();
    const { employees, isSingleUserBusiness, settings } = useSettings();
    
    // Parse employee_id from query params
    const queryParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const initialEmployeeId = queryParams.get('employee_id');

    const unit = settings?.workflow_distance_unit || 'mi';

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(initialEmployeeId || '');
    
    const [jobs, setJobs] = useState([]);
    const [unscheduledJobs, setUnscheduledJobs] = useState([]);
    const [unscheduledError, setUnscheduledError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const userRole = user?.publicMetadata?.role?.toLowerCase();
    const isManager = userRole === 'owner' || userRole === 'manager';

    // Update selected employee if URL changes
    useEffect(() => {
        if (initialEmployeeId) {
            setSelectedEmployeeId(initialEmployeeId);
        }
    }, [initialEmployeeId]);

    // Generate next 5 days for the calendar strip based on viewDate
    const generateCalendarDays = () => {
        const days = [];
        const start = new Date(viewDate);
        for (let i = 0; i < 5; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            days.push({
                dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
                dayNumber: date.getDate().toString(),
                fullDate: formatDate(date),
                dateObj: date
            });
        }
        return days;
    };

    const calendarDays = generateCalendarDays();
    const currentFullDate = formatDate(selectedDate);

    const fetchJobs = useCallback(async () => {
        setLoading(true);
        try {
            // Fetch for the specific selected date and employee
            const params = { 
                date_from: currentFullDate,
                date_to: currentFullDate 
            };
            setError(null);
            if (selectedEmployeeId) {
                params.employee_id = selectedEmployeeId;
            }
            const data = await api.listJobs(params);
            // Backend returns List[JobListResponse], so we take the first one
            setJobs(data && data.length > 0 ? data[0].jobs : []);
        } catch (err) {
            console.error("Failed to fetch jobs:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }

        // Fetch unscheduled jobs regardless of selected date (only hide if it's too many or filter by employee)
        // Usually unscheduled backlog is shown to everyone or just managers.
        if (isManager) {
            try {
                setUnscheduledError(null);
                const data = await api.listJobs({ unscheduled: true });
                setUnscheduledJobs(data && data.length > 0 ? data[0].jobs : []);
            } catch (err) {
                console.error("Failed to fetch unscheduled jobs:", err);
                setUnscheduledError("Failed to fetch backlog jobs");
            }
        }
    }, [currentFullDate, selectedEmployeeId, isManager]);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    const handleStartJob = async (jobId) => {
        try {
            await api.updateJob(jobId, { status: 'in_progress' });
            // Refresh jobs
            const params = { 
                date_from: currentFullDate,
                date_to: currentFullDate 
            };
            if (selectedEmployeeId) {
                params.employee_id = selectedEmployeeId;
            }
            const data = await api.listJobs(params);
            setJobs(data && data.length > 0 ? data[0].jobs : []);
        } catch (err) {
            console.error("Failed to start job:", err);
            // Better error message for the user if it's the "already in progress" constraint
            const errorMsg = err.response?.data?.detail || err.message;
            alert(errorMsg);
        }
    };

    const handleCompleteJob = async (jobId) => {
        try {
            await api.updateJob(jobId, { status: 'completed' });
            // Refresh jobs
            const params = { 
                date_from: currentFullDate,
                date_to: currentFullDate 
            };
            if (selectedEmployeeId) {
                params.employee_id = selectedEmployeeId;
            }
            const data = await api.listJobs(params);
            setJobs(data && data.length > 0 ? data[0].jobs : []);
        } catch (err) {
            console.error("Failed to complete job:", err);
            alert("Failed to complete job: " + err.message);
        }
    };

    const handlePauseJob = async (jobId) => {
        try {
            await api.updateJob(jobId, { status: 'paused' });
            // Refresh jobs
            const params = { 
                date_from: currentFullDate,
                date_to: currentFullDate 
            };
            if (selectedEmployeeId) {
                params.employee_id = selectedEmployeeId;
            }
            const data = await api.listJobs(params);
            setJobs(data && data.length > 0 ? data[0].jobs : []);
        } catch (err) {
            console.error("Failed to pause job:", err);
            alert("Failed to pause job: " + err.message);
        }
    };

    const handlePrev = () => {
        const newDate = new Date(viewDate);
        newDate.setDate(viewDate.getDate() - 5);
        setViewDate(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(viewDate);
        newDate.setDate(viewDate.getDate() + 5);
        setViewDate(newDate);
    };

    const handleEmployeeChange = (e) => {
        const id = e.target.value;
        setSelectedEmployeeId(id);
        // Update URL to reflect the filter
        if (id) {
            navigate(`/schedule?employee_id=${id}`, { replace: true });
        } else {
            navigate(`/schedule`, { replace: true });
        }
    };

    // Helper for distance calculation (Haversine formula with a 20% "road factor" buffer)
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        if (lat1 === undefined || lat1 === null || lon1 === undefined || lon1 === null || 
            lat2 === undefined || lat2 === null || lon2 === undefined || lon2 === null) return null;
        
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = R * c;
        
        // 120% multiplier for road winding
        const bufferedKm = distance * 1.2;

        if (unit === 'mi') {
            return bufferedKm * 0.621371;
        }
        return bufferedKm;
    };

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col overflow-hidden">
            <Header 
                title="Schedule" 
                subtitle="HereCRM" 
                icon="calendar_today"
                rightAction={isManager && (
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => navigate('/route-preview')}
                            className="p-2 rounded-xl bg-blue-50 dark:bg-primary/20 text-primary hover:bg-blue-100 transition-colors flex items-center justify-center font-bold"
                            title="Optimize Routes"
                        >
                            <span className="material-symbols-outlined text-[20px]">auto_fix_high</span>
                        </button>
                        {!isSingleUserBusiness && (
                            <select 
                                value={selectedEmployeeId}
                                onChange={handleEmployeeChange}
                                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-base md:text-xs font-bold py-1.5 px-3 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                            >
                                <option value="">All Team</option>
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name || emp.email}</option>
                                ))}
                            </select>
                        )}
                    </div>
                )}
            />

            <section className="py-4 px-4 bg-background-light dark:bg-background-dark shrink-0">
                <div className="flex items-center justify-between mb-0 px-2">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white transition-all duration-300">
                        {viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h2>
                    <div className="flex gap-2">
                        <button 
                            onClick={handlePrev} 
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
                        >
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_left</span>
                        </button>
                        <button 
                            onClick={handleNext} 
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
                        >
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">chevron_right</span>
                        </button>
                    </div>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pt-4 pb-4">
                    {calendarDays.map((d, i) => {
                        const active = d.fullDate === currentFullDate;
                        return (
                            <div 
                                key={d.fullDate} 
                                onClick={() => setSelectedDate(d.dateObj)}
                                style={{ animationDelay: `${i * 50}ms` }}
                                className={`flex flex-col items-center justify-center min-w-[60px] h-[80px] rounded-2xl border shrink-0 transition-all duration-300 ease-spring cursor-pointer ${
                                    active 
                                        ? 'bg-primary text-white shadow-glow scale-105 border-transparent' 
                                        : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 shadow-sm hover:scale-95 active:scale-90'
                                }`}
                            >
                                <span className={`text-xs font-semibold uppercase transition-colors duration-300 ${active ? 'text-green-100' : 'text-gray-400'}`}>{d.dayName}</span>
                                <span className={`text-lg font-bold transition-colors duration-300 ${active ? 'text-white' : 'text-gray-600 dark:text-gray-300'}`}>{d.dayNumber}</span>
                                <div className={`w-1 h-1 bg-white rounded-full mt-1 transition-all duration-300 ${active ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></div>
                            </div>
                        )
                    })}
                </div>
            </section>

            <main className="flex-1 px-6 pb-24 overflow-y-auto relative">
                {loading && <LoadingState message="Fetching your schedule..." />}
                
                {error && !loading && (
                    <ErrorState 
                        message={error} 
                        onRetry={fetchJobs}
                    />
                )}
                
                {!loading && jobs.length === 0 && (
                    <div className="text-center py-16 px-4 relative z-10">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">calendar_today</span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {isSingleUserBusiness ? 'Schedule is clear' : 'No jobs found'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto">
                            {isSingleUserBusiness 
                                ? 'No jobs scheduled for this day' 
                                : (selectedEmployeeId ? 'No jobs scheduled for this technician' : 'No jobs scheduled for the team')
                            }
                        </p>
                    </div>
                )}

                {!loading && jobs.length > 0 && (
                    <div className="relative">
                        {/* Timeline vertical line - scoped to container */}
                        <div className="absolute left-[3.25rem] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0"></div>
                        
                        {jobs.map((job, index) => {
                            const isUpcoming = job.status === 'pending'; // Simplification
                            const isActive = job.status === 'in_progress';
                            const isPaused = job.status === 'paused';
                            const isCompleted = job.status === 'completed';
                            
                            const jobTime = job.scheduled_at ? new Date(job.scheduled_at) : null;
                            const hours = jobTime ? jobTime.getHours() : 0;
                            const minutes = jobTime ? jobTime.getMinutes().toString().padStart(2, '0') : '00';
                            const ampm = hours >= 12 ? 'PM' : 'AM';
                            const formattedHours = hours % 12 || 12;

                            // Calculate distance from previous job
                            let distanceInfo = null;
                            if (index > 0) {
                                const prevJob = jobs[index - 1];
                                const miles = calculateDistance(
                                    prevJob.latitude, prevJob.longitude,
                                    job.latitude, job.longitude
                                );
                                if (miles !== null) {
                                    distanceInfo = miles.toFixed(1);
                                }
                            }

                            return (
                                <React.Fragment key={job.id}>
                                    {distanceInfo && (
                                        <div 
                                            className="relative z-10 flex gap-4 -mt-4 mb-2 cursor-pointer group"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const prevJob = jobs[index - 1];
                                                const origin = prevJob.location 
                                                    ? encodeURIComponent(prevJob.location)
                                                    : `${prevJob.latitude},${prevJob.longitude}`;
                                                const destination = job.location 
                                                    ? encodeURIComponent(job.location)
                                                    : `${job.latitude},${job.longitude}`;
                                                window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`, '_blank');
                                            }}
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
                                                        onClick={(e) => { e.stopPropagation(); handleCompleteJob(job.id); }}
                                                        className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                                                    >
                                                        <span className="material-icons-round">check_circle</span>
                                                        Finish Job
                                                    </button>
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); handlePauseJob(job.id); }}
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
                                                        onClick={(e) => { e.stopPropagation(); handleStartJob(job.id); }}
                                                        className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
                                                    >
                                                        <span className="material-icons-round">play_arrow</span>
                                                        Continue
                                                    </button>
                                                    <button 
                                                        onClick={(e) => { e.stopPropagation(); handleCompleteJob(job.id); }}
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
                                                        onClick={(e) => { e.stopPropagation(); handleStartJob(job.id); }} 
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
                        })}
                    </div>
                )}

                {isManager && <UnscheduledJobs jobs={unscheduledJobs} error={unscheduledError} />}
            </main>
        </div>
    );
};

export default ScheduleScreen;