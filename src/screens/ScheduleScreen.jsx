import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { api } from "../services/api";
import { useSettings } from "../context/SettingsContext";
import { useToast } from "../context/ToastContext";
import { calculateDistance } from "../utils/distance";
import Header from "../components/Header";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import UnscheduledJobs from "../components/UnscheduledJobs";
import JobCard from "../components/JobCard";
import DistanceInfo from "../components/DistanceInfo";

const ScheduleScreen = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useUser();
    const { employees, isSingleUserBusiness, settings } = useSettings();
    const { showToast } = useToast();

    // Parse employee_id from query params
    const queryParams = useMemo(
        () => new URLSearchParams(location.search),
        [location.search],
    );
    const initialEmployeeId = queryParams.get("employee_id");

    const unit = settings?.workflow_distance_unit || "mi";

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [viewDate, setViewDate] = useState(new Date());
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(
        initialEmployeeId || "",
    );

    const [jobs, setJobs] = useState([]);
    const [unscheduledJobs, setUnscheduledJobs] = useState([]);
    const [unscheduledError, setUnscheduledError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const userRole = user?.publicMetadata?.role?.toUpperCase();
    const isManager = userRole === "OWNER" || userRole === "MANAGER";

    // Update selected employee if URL changes
    useEffect(() => {
        if (initialEmployeeId) {
            setSelectedEmployeeId(initialEmployeeId);
        }
    }, [initialEmployeeId]);

    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    };

    // Generate next 5 days for the calendar strip based on viewDate
    const generateCalendarDays = () => {
        const days = [];
        const start = new Date(viewDate);
        for (let i = 0; i < 5; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            days.push({
                dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
                dayNumber: date.getDate().toString(),
                fullDate: formatDate(date),
                dateObj: date,
            });
        }
        return days;
    };

    const calendarDays = generateCalendarDays();
    const currentFullDate = formatDate(selectedDate);

    const fetchJobs = async () => {
        setLoading(true);

        // Prepare params
        const params = {
            date_from: currentFullDate,
            date_to: currentFullDate,
        };
        if (selectedEmployeeId) {
            params.employee_id = selectedEmployeeId;
        }

        // Reset errors
        setError(null);
        if (isManager) setUnscheduledError(null);

        // Initiate promises
        const scheduledPromise = api
            .listJobs(params)
            .then((data) => ({ status: "fulfilled", value: data }))
            .catch((err) => ({ status: "rejected", reason: err }));

        const unscheduledPromise = isManager
            ? api
                    .listJobs({ unscheduled: true })
                    .then((data) => ({ status: "fulfilled", value: data }))
                    .catch((err) => ({ status: "rejected", reason: err }))
            : Promise.resolve({ status: "skipped" });

        try {
            const [scheduledResult, unscheduledResult] = await Promise.all([
                scheduledPromise,
                unscheduledPromise,
            ]);

            // Handle Scheduled Jobs
            if (scheduledResult.status === "fulfilled") {
                const data = scheduledResult.value;
                setJobs(data && data.length > 0 ? data[0].jobs : []);
            } else {
                console.error("Failed to fetch jobs:", scheduledResult.reason);
                setError(scheduledResult.reason.message);
            }

            // Handle Unscheduled Jobs
            if (unscheduledResult.status === "fulfilled") {
                const data = unscheduledResult.value;
                setUnscheduledJobs(data && data.length > 0 ? data[0].jobs : []);
            } else if (unscheduledResult.status === "rejected") {
                console.error(
                    "Failed to fetch unscheduled jobs:",
                    unscheduledResult.reason,
                );
                setUnscheduledError("Failed to fetch backlog jobs");
            }
            // else status is 'skipped', do nothing
        } catch (err) {
            console.error("Unexpected error in fetchJobs:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [currentFullDate, selectedEmployeeId]);

    const handleStartJob = async (jobId) => {
        try {
            const updatedJob = await api.updateJob(jobId, { status: "IN_PROGRESS" });
            // Optimistically update local state
            setJobs((prevJobs) =>
                prevJobs.map((job) =>
                    job.id === jobId ? { ...job, ...updatedJob } : job,
                ),
            );
            showToast("Job started", "success");
        } catch (err) {
            console.error("Failed to start job:", err);
            // Better error message for the user if it's the "already in progress" constraint
            const errorMsg = err.response?.data?.detail || err.message;
            showToast(errorMsg, "error");
        }
    };

    const handleCompleteJob = async (jobId) => {
        try {
            const updatedJob = await api.updateJob(jobId, { status: "COMPLETED" });
            // Optimistically update local state
            setJobs((prevJobs) =>
                prevJobs.map((job) =>
                    job.id === jobId ? { ...job, ...updatedJob } : job,
                ),
            );
            showToast("Job completed", "success");
        } catch (err) {
            console.error("Failed to complete job:", err);
            showToast("Failed to complete job: " + err.message, "error");
        }
    };

    const handlePauseJob = async (jobId) => {
        try {
            const updatedJob = await api.updateJob(jobId, { status: "PAUSED" });
            // Optimistically update local state
            setJobs((prevJobs) =>
                prevJobs.map((job) =>
                    job.id === jobId ? { ...job, ...updatedJob } : job,
                ),
            );
            showToast("Job paused", "success");
        } catch (err) {
            console.error("Failed to pause job:", err);
            showToast("Failed to pause job: " + err.message, "error");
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

    const jobsWithDetails = useMemo(() => {
        return jobs.map((job, index) => {
            let distance = null;
            if (index > 0) {
                const prevJob = jobs[index - 1];
                const miles = calculateDistance(
                    prevJob.latitude,
                    prevJob.longitude,
                    job.latitude,
                    job.longitude,
                    unit,
                );
                if (miles !== null) {
                    distance = miles.toFixed(1);
                }
            }
            return { ...job, distance };
        });
    }, [jobs, unit]);

    return (
        <div className="bg-background-light dark:bg-background-dark h-full flex flex-col overflow-hidden">
            <Header
                title="Schedule"
                subtitle="HereCRM"
                icon="calendar_today"
                rightAction={
                    isManager && (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => navigate("/route-preview")}
                                className="p-2 rounded-xl bg-blue-50 dark:bg-primary/20 text-primary hover:bg-blue-100 transition-colors flex items-center justify-center font-bold"
                                title="Optimize Routes"
                            >
                                <span className="material-symbols-outlined text-[20px]">
                                    auto_fix_high
                                </span>
                            </button>
                            {!isSingleUserBusiness && (
                                <select
                                    value={selectedEmployeeId}
                                    onChange={handleEmployeeChange}
                                    className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-base md:text-xs font-bold py-1.5 px-3 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                                >
                                    <option value="">All Team</option>
                                    {employees.map((emp) => (
                                        <option key={emp.id} value={emp.id}>
                                            {emp.name || emp.email}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>
                    )
                }
            />

            <section className="py-4 px-4 bg-background-light dark:bg-background-dark shrink-0">
                <div className="flex items-center justify-between mb-0 px-2">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white transition-all duration-300">
                        {viewDate.toLocaleDateString("en-US", {
                            month: "long",
                            year: "numeric",
                        })}
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={handlePrev}
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
                        >
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">
                                chevron_left
                            </span>
                        </button>
                        <button
                            onClick={handleNext}
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-75 active:bg-gray-300 dark:active:bg-gray-600 transition-all duration-300 ease-out"
                        >
                            <span className="material-icons-round text-gray-500 dark:text-gray-400">
                                chevron_right
                            </span>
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
                                        ? "bg-primary text-white shadow-glow scale-105 border-transparent"
                                        : "bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 shadow-sm hover:scale-95 active:scale-90"
                                }`}
                            >
                                <span
                                    className={`text-xs font-semibold uppercase transition-colors duration-300 ${active ? "text-green-100" : "text-gray-400"}`}
                                >
                                    {d.dayName}
                                </span>
                                <span
                                    className={`text-lg font-bold transition-colors duration-300 ${active ? "text-white" : "text-gray-600 dark:text-gray-300"}`}
                                >
                                    {d.dayNumber}
                                </span>
                                <div
                                    className={`w-1 h-1 bg-white rounded-full mt-1 transition-all duration-300 ${active ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                                ></div>
                            </div>
                        );
                    })}
                </div>
            </section>

            <main className="flex-1 px-6 pb-24 overflow-y-auto relative">
                {loading && <LoadingState message="Fetching your schedule..." />}

                {error && !loading && (
                    <ErrorState message={error} onRetry={() => fetchJobs()} />
                )}

                {!loading && jobs.length === 0 && (
                    <div className="text-center py-16 px-4 relative z-10">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
                                calendar_today
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                            {isSingleUserBusiness ? "Schedule is clear" : "No jobs found"}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto">
                            {isSingleUserBusiness
                                ? "No jobs scheduled for this day"
                                : selectedEmployeeId
                                    ? "No jobs scheduled for this technician"
                                    : "No jobs scheduled for the team"}
                        </p>
                    </div>
                )}

                {!loading && jobs.length > 0 && (
                    <div className="relative">
                        {/* Timeline vertical line - scoped to container */}
                        <div className="absolute left-[3.25rem] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 z-0"></div>

                        {jobsWithDetails.map((job, index) => {
                            return (
                                <React.Fragment key={job.id}>
                                    <DistanceInfo
                                        distance={job.distance}
                                        unit={unit}
                                        prevJob={index > 0 ? jobsWithDetails[index - 1] : null}
                                        currentJob={job}
                                    />
                                    <JobCard
                                        job={job}
                                        onStart={handleStartJob}
                                        onPause={handlePauseJob}
                                        onComplete={handleCompleteJob}
                                        onEdit={() => navigate(`/jobs/${job.id}/edit`)}
                                        isSingleUserBusiness={isSingleUserBusiness}
                                    />
                                </React.Fragment>
                            );
                        })}
                    </div>
                )}

                {isManager && (
                    <UnscheduledJobs
                        jobs={unscheduledJobs}
                        error={unscheduledError}
                        onRefresh={fetchJobs}
                    />
                )}
            </main>
        </div>
    );
};

export default ScheduleScreen;
