import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton className="h-4 w-10" />
				<Skeleton className="h-3 w-6" />
			</div>

			{/* Card Content */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Status Badge Placeholder */}
				<div className="flex justify-between mb-3">
					<Skeleton className="h-5 w-24 rounded" />
					<Skeleton className="h-5 w-16 rounded" />
				</div>

				{/* Title */}
				<Skeleton className="h-6 w-3/4 mb-3" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-3">
					<Skeleton className="w-4 h-4 rounded-full" />
					<Skeleton className="h-4 w-1/2" />
				</div>

				{/* Employee */}
				<div className="flex items-center gap-2 mb-3">
					<Skeleton className="w-6 h-6 rounded-full" />
					<Skeleton className="h-4 w-1/3" />
				</div>

				{/* Location */}
				<div className="flex items-center gap-2 mb-5">
					<Skeleton className="w-4 h-4 rounded-full" />
					<Skeleton className="h-4 w-2/3" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2">
					<Skeleton className="flex-1 h-10 rounded-xl" />
					<Skeleton className="w-12 h-10 rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
