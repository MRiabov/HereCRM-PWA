import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useUser } from '@clerk/clerk-react';
import { api } from '../services/api';
import Header from '../components/Header';
import UnscheduledJobs from '../components/UnscheduledJobs';
import { useSettings } from '../context/SettingsContext';

const TeamDispatch = () => {
  const navigate = useNavigate();
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const { settings, employees } = useSettings();
  const [selectedSegment, setSelectedSegment] = useState(null);

  const unit = settings?.workflow_distance_unit || 'mi';

  const [jobs, setJobs] = useState([]);
  const [unscheduledJobs, setUnscheduledJobs] = useState([]);
  const [unscheduledError, setUnscheduledError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const userRole = user?.publicMetadata?.role?.toUpperCase();
  const isManager = userRole === 'OWNER' || userRole === 'MANAGER';

  const fetchJobs = React.useCallback(async () => {
    if (!isLoaded || !isSignedIn) return;
    setLoading(true);
    setError(null);
    try {
      // Fetch jobs for selected date (local time)
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      const data = await api.listJobs({ date_from: dateStr, date_to: dateStr });
      
      // Handle different possible response formats
      if (data && Array.isArray(data)) {
        // It's List[JobListResponse], so we flatten all jobs from all dates
        const allJobs = data.reduce((acc, response) => {
          if (response && Array.isArray(response.jobs)) {
            return acc.concat(response.jobs);
          }
          return acc;
        }, []);
        setJobs(allJobs);
      } else if (data && Array.isArray(data.jobs)) {
        setJobs(data.jobs);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }

    // Fetch unscheduled jobs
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
  }, [isLoaded, isSignedIn, isManager, selectedDate]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Group jobs by employee ID
  const jobsByEmployeeId = jobs.reduce((acc, job) => {
    const empId = job.employee?.id || 'unassigned';
    if (!acc[empId]) {
      acc[empId] = [];
    }
    acc[empId].push(job);
    return acc;
  }, {});

  // Map ALL employees to their jobs
  const timelineRows = employees.map(employee => ({
      employee,
      jobs: jobsByEmployeeId[employee.id] || []
  }));

  const unassignedJobs = jobsByEmployeeId['unassigned'] || [];

  const formatTime = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  // Helper for distance calculation (Haversine formula with a 20% "road factor" buffer)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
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

  // Helper to calculate timeline segments for an 8-hour window (8 AM - 4 PM)
  const calculateSegments = (empJobs) => {
    const startHour = 8;
    const endHour = 16;
    const totalMinutes = (endHour - startHour) * 60;
    
    // Sort jobs by scheduled time
    const sortedJobs = [...empJobs].sort((a, b) => new Date(a.scheduled_at) - new Date(b.scheduled_at));
    
    const segments = [];
    let currentPos = 0; // minutes from 8 AM
    let prevJob = null;

    sortedJobs.forEach((job, index) => {
      const jobDate = new Date(job.scheduled_at);
      const jobStartMinutes = (jobDate.getHours() - startHour) * 60 + jobDate.getMinutes();
      const duration = job.estimated_duration || 60;

      // Add idle/travel space before job if any
      if (jobStartMinutes > currentPos) {
        const gapDuration = jobStartMinutes - currentPos;
        const travelTime = Math.min(gapDuration, 20); // Assume max 20 min travel
        const idleTime = gapDuration - travelTime;

        if (idleTime > 0) {
          segments.push({
            type: 'idle',
            width: (idleTime / totalMinutes) * 100,
            label: 'Idle'
          });
        }
        
        if (travelTime > 0) {
          let distanceStr = '';
          if (prevJob && prevJob.latitude && prevJob.longitude && job.latitude && job.longitude) {
            const distValue = calculateDistance(prevJob.latitude, prevJob.longitude, job.latitude, job.longitude);
            if (distValue) distanceStr = ` (${distValue.toFixed(1)} ${unit})`;
          }

          segments.push({
            type: 'travel',
            width: (travelTime / totalMinutes) * 100,
            label: `Traveling${distanceStr}`
          });
        }
      }

      // Add job segment
      segments.push({
        type: 'job',
        width: (duration / totalMinutes) * 100,
        job: job,
        label: job.description
      });

      currentPos = jobStartMinutes + duration;
      prevJob = job;
    });

    // Add final idle segment if needed
    if (currentPos < totalMinutes) {
      segments.push({
        type: 'idle',
        width: ((totalMinutes - currentPos) / totalMinutes) * 100,
        label: 'End of Day'
      });
    }

    return segments;
  };

  const getStatusLabel = (employeeJobs) => {
    const inProgress = employeeJobs.find(j => j.status === 'IN_PROGRESS');
    if (inProgress) return `On Job · ${inProgress.description}`;
    
    const completedToday = employeeJobs.filter(j => j.status === 'COMPLETED').length;
    if (completedToday === employeeJobs.length && employeeJobs.length > 0) return 'Finished for today';
    
    const nextJob = employeeJobs.find(j => j.status === 'PENDING');
    if (nextJob) return `Next: ${nextJob.description} @ ${formatTime(nextJob.scheduled_at)}`;
    
    return 'Available';
  };

  const getStatusColor = (employeeJobs) => {
    const inProgress = employeeJobs.find(j => j.status === 'IN_PROGRESS');
    if (inProgress) return 'bg-status-job';
    const nextJob = employeeJobs.find(j => j.status === 'PENDING');
    if (nextJob) return 'bg-status-travel';
    return 'bg-status-idle';
  };

  const changeDate = (days) => {
    const nextDate = new Date(selectedDate);
    nextDate.setDate(selectedDate.getDate() + days);
    setSelectedDate(nextDate);
  };

  const isToday = (date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark">
      <Header 
        title="Team Dispatch" 
        subtitle={`${timelineRows.length} Technicians Active`} 
        icon="group"
        rightAction={
            <div className="flex items-center gap-1">
                <button 
                  onClick={() => navigate('/route-preview')}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-primary"
                  title="Optimize Routes"
                >
                  <span className="material-symbols-outlined">auto_fix</span>
                </button>
                <button 
                  onClick={() => navigate('/dispatch/map')}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300"
                >
                  <span className="material-symbols-outlined">map</span>
                </button>
            </div>
        }
      />

      <main className="flex-1 overflow-y-auto no-scrollbar pb-40">
        <div className="px-6 py-4 flex items-center justify-between bg-white dark:bg-gray-800/40 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1">
            <button 
              onClick={() => changeDate(-1)}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400"
            >
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button 
              onClick={() => setSelectedDate(new Date())}
              className={`px-2 py-0.5 text-xs font-bold rounded-full transition-colors ${
                isToday(selectedDate) 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
              }`}
            >
              {isToday(selectedDate) ? 'Today' : selectedDate.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}
            </button>
            <button 
              onClick={() => changeDate(1)}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400"
            >
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
            <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-white capitalize">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
            </span>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[10px] font-bold text-status-job uppercase">
              <div className="status-dot bg-status-job"></div> Job
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-status-travel uppercase">
              <div className="status-dot bg-status-travel"></div> Driving
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-status-idle uppercase">
              <div className="status-dot bg-status-idle"></div> Idle
            </span>
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        )}

        {error && (
          <div className="px-6 py-4 text-center">
            <p className="text-red-500 font-medium">Error: {error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 text-primary text-sm font-bold underline"
            >
              Retry
            </button>
          </div>
        )}

            {!loading && !error && (
              <div className="space-y-4 px-4">
                {timelineRows.map(({ employee, jobs: empJobs }) => (
                  <div key={employee.id} className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20">
                        {employee.name ? employee.name.charAt(0) : '?'}
                      </div>
                      <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 ${getStatusColor(empJobs)} border-2 border-white dark:border-surface-dark rounded-full`}></div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-sm">{employee.name || 'Unknown'}</h3>
                      <p className={`text-[11px] font-bold uppercase tracking-wider ${getStatusColor(empJobs).replace('bg-', 'text-')}`}>
                        {getStatusLabel(empJobs)}
                      </p>
                    </div>
                  </div>
                    <div className="flex gap-1">
                    <button 
                      onClick={() => navigate(`/schedule?employee_id=${employee.id}`)}
                      className="p-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">calendar_month</span>
                    </button>
                    <button 
                      onClick={() => navigate('/dispatch/map')}
                      className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">map</span>
                    </button>
                  </div>
                </div>
                
                <div className="relative h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full flex overflow-hidden">
                  {calculateSegments(empJobs).map((seg, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedSegment(
                        seg.type === 'job' 
                        ? {
                            type: 'job',
                            client: seg.job.customer?.name || 'Unknown',
                            address: seg.job.location || 'No address',
                            jobType: seg.job.description,
                            time: `${formatTime(seg.job.scheduled_at)} (${seg.job.estimated_duration || 60}m)`
                          }
                        : seg.type === 'travel'
                        ? {
                            type: 'travel',
                            label: seg.label
                          }
                        : null
                      )}
                      style={{ width: `${seg.width}%` }}
                      className={`h-full transition-opacity border-l border-white/20 first:border-l-0 ${
                        seg.type === 'job' 
                          ? 'bg-status-job cursor-pointer hover:opacity-80' 
                          : seg.type === 'travel' 
                            ? 'bg-status-travel cursor-pointer hover:opacity-80' 
                            : 'bg-status-idle'
                      }`}
                      data-testid={seg.type === 'job' ? "job-segment" : undefined}
                    ></div>
                  ))}
                </div>
                
                <div className="flex justify-between mt-2 px-0.5">
                  <span className="text-[9px] text-gray-400 font-medium">8 AM</span>
                  <span className="text-[9px] text-gray-400 font-medium">12 PM</span>
                  <span className="text-[9px] text-gray-400 font-medium">4 PM</span>
                </div>
              </div>
            ))}

            {/* Unassigned Jobs Section */}
            {unassignedJobs.length > 0 && (
              <div className="bg-surface-light dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 flex flex-col mt-6">
                <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-surface-light dark:bg-surface-dark rounded-t-2xl">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-sm text-gray-900 dark:text-white uppercase tracking-tight">Unassigned Jobs</h2>
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">{unassignedJobs.length}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => navigate('/route-preview')}
                      className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                      title="Optimize Schedule"
                    >
                      <span className="material-symbols-outlined text-xl">auto_fix</span>
                    </button>
                    <button 
                      onClick={() => navigate('/jobs/new')}
                      className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">add</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto no-scrollbar flex gap-3 p-4">
                  {unassignedJobs.map(job => (
                    <div key={job.id} className="min-w-[160px] bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 flex flex-col gap-2 relative group cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-primary uppercase">{job.status}</span>
                        <span className="text-[9px] text-gray-400">{job.estimated_duration || 60}m</span>
                      </div>
                      <p className="text-xs font-bold text-gray-800 dark:text-white line-clamp-1">{job.description}</p>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px] text-gray-400">location_on</span>
                        <span className="text-[10px] text-gray-500 truncate">{job.location || 'No location'}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 pb-4">
                  <button 
                    onClick={() => navigate('/route-preview')}
                    className="w-full bg-primary/10 text-primary py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">auto_fix</span>
                    Optimize Unassigned Schedule
                  </button>
                </div>
              </div>
            )}

            {!loading && timelineRows.length === 0 && unassignedJobs.length === 0 && (
              <div className="text-center py-16 px-4">
                  <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600">calendar_today</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      No jobs scheduled
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto mb-6">
                      No jobs scheduled for {isToday(selectedDate) ? 'today' : 'this date'}.
                  </p>
                  <button 
                      onClick={() => navigate('/jobs/new')}
                      className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-primary/20"
                  >
                      Create New Job
                  </button>
              </div>
            )}
          </div>
        )}
        
        {isManager && (
          <div className="px-4">
            <UnscheduledJobs jobs={unscheduledJobs} error={unscheduledError} onRefresh={fetchJobs} />
          </div>
        )}
      </main>

      {/* Modal for segment details */}
      {selectedSegment && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedSegment(null)}
        >
          <div 
            className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl max-w-xs w-full p-6 text-gray-900 dark:text-white transform transition-all scale-100 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedSegment.type === 'job' ? (
              <div className="text-center">
                <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">{selectedSegment.client}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-2 font-medium">{selectedSegment.jobType}</p>
                <p className="text-gray-600 dark:text-gray-300 text-xs mb-6 leading-relaxed">{selectedSegment.address}</p>
                <p className="text-primary text-xs font-bold mb-6">{selectedSegment.time}</p>
                
                <button 
                  onClick={() => {
                    setSelectedSegment(null);
                    // Navigate to job details if we had a job ID, but let's just go to jobs list for now
                    navigate('/schedule');
                  }}
                  className="w-full bg-status-job hover:bg-status-job/90 text-white font-bold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-status-job/20"
                >
                  View in Schedule
                </button>
              </div>
            ) : selectedSegment.type === 'travel' ? (
                <div className="text-center">
                  <span className="material-symbols-outlined text-4xl text-status-travel mb-3">commute</span>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{selectedSegment.label}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mb-6">Estimated drive time based on straight-line distance with 20% road buffer.</p>
                  <button 
                    onClick={() => setSelectedSegment(null)}
                    className="w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-2.5 px-4 rounded-xl transition-colors"
                  >
                    Close
                  </button>
                </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamDispatch;

