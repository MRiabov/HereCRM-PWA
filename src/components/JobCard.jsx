import React from "react";
import JobTimer from "./JobTimer";

const JobCard = ({
	job,
	isActive,
	isPaused,
	isCompleted,
	onEdit,
	onStart,
	onPause,
	onComplete,
	isSingleUserBusiness,
}) => {
	return (
		<div
			role="button"
			tabIndex={0}
			onClick={onEdit}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					onEdit();
				}
			}}
			className={`flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border ${isActive || isPaused ? "shadow-soft dark:shadow-none border-l-4 border-l-primary dark:border-l-primary border-t border-r border-b border-gray-100 dark:border-gray-800" : "border-gray-100 dark:border-gray-800"} cursor-pointer hover:border-primary/30 transition-all`}
		>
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

			<h3
				className={`font-bold text-gray-900 dark:text-white ${isActive ? "text-xl" : "text-lg"} mb-1`}
			>
				{job.description}
			</h3>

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

			{isActive && (
				<div className="flex gap-2">
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onComplete();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onComplete();
							}
						}}
						className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer"
					>
						<span className="material-icons-round">check_circle</span>
						Finish Job
					</div>
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onPause();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onPause();
							}
						}}
						className="flex-1 bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-800/40 text-amber-700 dark:text-amber-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4 cursor-pointer"
					>
						<span className="material-icons-round text-lg">pause</span>
						Pause
					</div>
				</div>
			)}

			{isPaused && (
				<div className="flex gap-2">
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onStart();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onStart();
							}
						}}
						className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer"
					>
						<span className="material-icons-round">play_arrow</span>
						Continue
					</div>
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onComplete();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onComplete();
							}
						}}
						className="flex-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors font-semibold gap-2 py-3 px-4 cursor-pointer"
					>
						<span className="material-icons-round text-lg">check_circle</span>
						Finish
					</div>
				</div>
			)}

			{!isActive && !isPaused && !isCompleted && (
				<div className="flex gap-2 mt-2">
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onStart();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onStart();
							}
						}}
						className="flex-1 bg-primary hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer"
					>
						Start Job
					</div>
					{/* biome-ignore lint/a11y/useSemanticElements: avoiding nested buttons */}
					<div
						role="button"
						onClick={(e) => {
							e.stopPropagation();
							onEdit();
						}}
						tabIndex={0}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.stopPropagation();
								onEdit();
							}
						}}
						className="px-4 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-colors shadow-sm cursor-pointer"
					>
						<span className="material-icons-round">edit</span>
					</div>
				</div>
			)}
		</div>
	);
};

export default JobCard;
