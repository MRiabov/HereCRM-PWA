import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import JobTimer from "./JobTimer";
import DistanceInfo from "./DistanceInfo";

const JobCard = ({
	job,
	prevJob,
	unit = "mi",
	onStart,
	onPause,
	onComplete,
	isSingleUserBusiness,
}) => {
	const navigate = useNavigate();
	const {
		id,
		status,
		begun_at,
		total_actual_duration_seconds,
		description,
		customer,
		employee,
		location,
		latitude,
		longitude,
		scheduled_at,
		distanceInfo,
	} = job;

	const isActive = status === "IN_PROGRESS";
	const isPaused = status === "PAUSED";
	const isCompleted = status === "COMPLETED";

	const jobTime = scheduled_at ? new Date(scheduled_at) : null;
	const hours = jobTime ? jobTime.getHours() : 0;
	const minutes = jobTime ? jobTime.getMinutes().toString().padStart(2, "0") : "00";
	const ampm = hours >= 12 ? "PM" : "AM";
	const formattedHours = hours % 12 || 12;

	const mapsUrl = useMemo(() => {
		if (!prevJob || (!location && (!latitude || !longitude))) return null;

		const origin = prevJob.location
			? encodeURIComponent(prevJob.location)
			: `${prevJob.latitude},${prevJob.longitude}`;

		const destination = location
			? encodeURIComponent(location)
			: `${latitude},${longitude}`;

		return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
	}, [prevJob, location, latitude, longitude]);

	const handleAction = (e, action, jobId) => {
		e.stopPropagation();
		if (action) {
			action(jobId);
		}
	};

	return (
		<React.Fragment>
			<DistanceInfo distance={distanceInfo} unit={unit} mapsUrl={mapsUrl} />

			<div
				className={`relative z-10 mb-6 flex gap-4 ${
					isCompleted ? "opacity-75 grayscale-[0.5]" : ""
				}`}
			>
				<div className="flex flex-col items-end min-w-[3.5rem] pt-3">
					<span
						className={`text-sm font-bold ${
							isActive || isPaused ? "text-primary" : "text-gray-500 dark:text-gray-400"
						}`}
					>
						{jobTime ? `${formattedHours}:${minutes}` : "--:--"}
					</span>
					<span
						className={`text-xs ${
							isActive || isPaused ? "text-primary" : "text-gray-400"
						}`}
					>
						{jobTime ? ampm : ""}
					</span>
				</div>

				<div
					onClick={() => navigate(`/jobs/${id}/edit`)}
					className={`flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border ${
						isActive || isPaused
							? "shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-800"
							: "border-gray-100 dark:border-gray-800"
					} cursor-pointer hover:border-primary/30 transition-all`}
				>
					{isActive && (
						<div className="flex justify-between items-start mb-2 gap-2">
							<span className="inline-block px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold uppercase tracking-wide">
								In Progress
							</span>
							<JobTimer
								begunAt={begun_at}
								totalDurationSeconds={total_actual_duration_seconds}
								status={status}
							/>
						</div>
					)}
					{isPaused && (
						<div className="flex justify-between items-start mb-2 gap-2">
							<span className="inline-block px-2 py-1 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wide">
								Paused (On Break)
							</span>
							<JobTimer
								begunAt={begun_at}
								totalDurationSeconds={total_actual_duration_seconds}
								status={status}
							/>
						</div>
					)}
					{isCompleted && (
						<div className="absolute top-0 right-0 p-3">
							<div className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full p-1">
								<span className="material-icons-round text-base font-bold">
									check
								</span>
							</div>
						</div>
					)}

					<h3
						className={`font-bold text-gray-900 dark:text-white ${
							isActive ? "text-xl" : "text-lg"
						} mb-1`}
					>
						{description}
					</h3>

					{customer?.name && (
						<div className="flex items-center gap-2 mb-2">
							<span className="material-icons-round text-gray-400 text-sm">
								person
							</span>
							<span className="text-sm font-bold text-primary">
								{customer.name}
							</span>
						</div>
					)}

					{!isSingleUserBusiness && (
						<div className="flex items-center gap-2 mb-2">
							<div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
								{employee?.name
									? employee.name.substring(0, 2).toUpperCase()
									: "NA"}
							</div>
							<span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">
								{employee?.name ||
									(employee?.email ? employee.email.split("@")[0] : "Unassigned")}
							</span>
						</div>
					)}

					<div
						className={`flex items-start gap-2 ${
							isActive || isPaused ? "mb-5" : "mb-3"
						}`}
					>
						<span className="material-icons-round text-gray-400 text-sm mt-0.5">
							location_on
						</span>
						<span className="text-sm text-gray-500 dark:text-gray-400 leading-snug">
							{location || "No location set"}
						</span>
					</div>

					{isActive && (
						<div className="flex gap-2">
							<button
								onClick={(e) => handleAction(e, onComplete, id)}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
							>
								<span className="material-icons-round">check_circle</span>
								Finish Job
							</button>
							<button
								onClick={(e) => handleAction(e, onPause, id)}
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
								onClick={(e) => handleAction(e, onStart, id)}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95"
							>
								<span className="material-icons-round">play_arrow</span>
								Continue
							</button>
							<button
								onClick={(e) => handleAction(e, onComplete, id)}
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
								onClick={(e) => handleAction(e, onStart, id)}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95"
							>
								Start Job
							</button>
							<button
								onClick={(e) => {
									e.stopPropagation();
									navigate(`/jobs/${id}/edit`);
								}}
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
};

export default React.memo(JobCard);
