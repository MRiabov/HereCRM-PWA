import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6 relative z-10">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton variant="text" className="h-4 w-12" />
				<Skeleton variant="text" className="h-3 w-8" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm">
				{/* Title */}
				<Skeleton variant="text" className="h-7 w-3/4 mb-4" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-3">
					<Skeleton variant="circular" className="w-4 h-4" />
					<Skeleton variant="text" className="h-4 w-40" />
				</div>

				{/* Location */}
				<div className="flex items-center gap-2 mb-6">
					<Skeleton variant="circular" className="w-4 h-4" />
					<Skeleton variant="text" className="h-4 w-56" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2">
					<Skeleton variant="rectangular" className="flex-1 h-10 rounded-xl" />
					<Skeleton variant="rectangular" className="w-12 h-10 rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
