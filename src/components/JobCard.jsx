import React, { useCallback } from "react";
import JobTimer from "./JobTimer";
import DistanceInfo from "./DistanceInfo";

const JobCard = ({
	job,
	isActive,
	isPaused,
	isCompleted,
	isManager,
	isSingleUserBusiness,
	onStart,
	onPause,
	onComplete,
	onEdit,
	distanceInfo,
	distanceUnit,
	originString,
	destinationString,
}) => {
	const jobTime = job.scheduled_at ? new Date(job.scheduled_at) : null;
	const hours = jobTime ? jobTime.getHours() : 0;
	const minutes = jobTime
		? jobTime.getMinutes().toString().padStart(2, "0")
		: "00";
	const ampm = hours >= 12 ? "PM" : "AM";
	const formattedHours = hours % 12 || 12;

	const handleKeyDown = (e) => {
		if (e.key === "Enter" || e.key === " ") {
			onEdit(job.id);
		}
	};

	// Use useCallback for handlers to prevent unnecessary re-renders of children if they are memoized
	const handleStart = useCallback(
		(e) => {
			e.stopPropagation();
			onStart(job.id);
		},
		[onStart, job.id],
	);

	const handlePause = useCallback(
		(e) => {
			e.stopPropagation();
			onPause(job.id);
		},
		[onPause, job.id],
	);

	const handleComplete = useCallback(
		(e) => {
			e.stopPropagation();
			onComplete(job.id);
		},
		[onComplete, job.id],
	);

	const handleEdit = useCallback(
		(e) => {
			e.stopPropagation();
			onEdit(job.id);
		},
		[onEdit, job.id],
	);

	return (
		<>
			{distanceInfo && (
				<DistanceInfo
					distance={distanceInfo}
					unit={distanceUnit}
					origin={originString}
					destination={destinationString}
				/>
			)}

			<div
				className={`relative z-10 mb-6 flex gap-4 ${isCompleted ? "opacity-75 grayscale-[0.5]" : ""}`}
			>
				{/* Time Column */}
				<div className="flex flex-col items-end min-w-[3.5rem] pt-3">
					<span
						className={`text-sm font-bold ${isActive || isPaused ? "text-primary" : "text-gray-500 dark:text-gray-400"}`}
					>
						{jobTime ? `${formattedHours}:${minutes}` : "--:--"}
					</span>
					<span
						className={`text-xs ${isActive || isPaused ? "text-primary" : "text-gray-400"}`}
					>
						{jobTime ? ampm : ""}
					</span>
				</div>

				{/* Card Content */}
				<div
					role="button"
					tabIndex={0}
					onKeyDown={handleKeyDown}
					onClick={() => onEdit(job.id)}
					className={`flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border ${isActive || isPaused ? "shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-800" : "border-gray-100 dark:border-gray-800"} cursor-pointer hover:border-primary/30 transition-all outline-none focus:ring-2 focus:ring-primary`}
				>
					{/* Status Badge & Timer */}
					{isActive && (
						<div className="flex justify-between items-start mb-2 gap-2">
							<span className="inline-block px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-xs font-bold uppercase tracking-wide">
								In Progress
							</span>
							<JobTimer
								begunAt={job.begun_at}
								totalDurationSeconds={job.total_actual_duration_seconds}
								status={job.status}
							/>
						</div>
					)}
					{isPaused && (
						<div className="flex justify-between items-start mb-2 gap-2">
							<span className="inline-block px-2 py-1 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wide">
								Paused (On Break)
							</span>
							<JobTimer
								begunAt={job.begun_at}
								totalDurationSeconds={job.total_actual_duration_seconds}
								status={job.status}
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

					{/* Job Description */}
					<h3
						className={`font-bold text-gray-900 dark:text-white ${isActive ? "text-xl" : "text-lg"} mb-1`}
					>
						{job.description}
					</h3>

					{/* Customer Name */}
					{job.customer?.name && (
						<div className="flex items-center gap-2 mb-2">
							<span className="material-icons-round text-gray-400 text-sm">
								person
							</span>
							<span className="text-sm font-bold text-primary">
								{job.customer.name}
							</span>
						</div>
					)}

					{/* Employee Assigned */}
					{!isSingleUserBusiness && (
						<div className="flex items-center gap-2 mb-2">
							<div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
								{job.employee?.name
									? job.employee.name.substring(0, 2).toUpperCase()
									: "NA"}
							</div>
							<span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">
								{job.employee?.name ||
									(job.employee?.email
										? job.employee.email.split("@")[0]
										: "Unassigned")}
							</span>
						</div>
					)}

					{/* Location */}
					<div
						className={`flex items-start gap-2 ${isActive || isPaused ? "mb-5" : "mb-3"}`}
					>
						<span className="material-icons-round text-gray-400 text-sm mt-0.5">
							location_on
						</span>
						<span className="text-sm text-gray-500 dark:text-gray-400 leading-snug">
							{job.location || "No location set"}
						</span>
					</div>

					{/* Actions */}
					{isActive && (
						<div className="flex gap-2">
							<button
								onClick={handleComplete}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95 focus:ring-2 focus:ring-offset-2 focus:ring-primary outline-none"
							>
								<span className="material-icons-round">check_circle</span>
								Finish Job
							</button>
							<button
								onClick={handlePause}
								className="flex-1 bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-800/40 text-amber-700 dark:text-amber-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4 focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 outline-none"
							>
								<span className="material-icons-round text-lg">pause</span>
								Pause
							</button>
						</div>
					)}
					{isPaused && (
						<div className="flex gap-2">
							<button
								onClick={handleStart}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95 focus:ring-2 focus:ring-offset-2 focus:ring-primary outline-none"
							>
								<span className="material-icons-round">play_arrow</span>
								Continue
							</button>
							<button
								onClick={handleComplete}
								className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 outline-none"
							>
								<span className="material-icons-round text-lg">
									check_circle
								</span>
								Finish
							</button>
						</div>
					)}

					{!isActive && !isPaused && !isCompleted && (
						<div className="flex gap-2 mt-2">
							<button
								onClick={handleStart}
								className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95 focus:ring-2 focus:ring-offset-2 focus:ring-primary outline-none"
							>
								Start Job
							</button>
							<button
								onClick={handleEdit}
								className="px-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 outline-none"
							>
								<span className="material-icons-round">edit</span>
							</button>
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default React.memo(JobCard);
