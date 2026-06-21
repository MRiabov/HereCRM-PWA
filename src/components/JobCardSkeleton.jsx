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
				{/* Title */}
				<Skeleton className="h-6 w-3/4 mb-3" />

				{/* Customer Row */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton className="h-4 w-4 rounded-full" />
					<Skeleton className="h-4 w-1/2" />
				</div>

				{/* Employee Row */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton className="h-6 w-6 rounded-full" />
					<Skeleton className="h-4 w-1/3" />
				</div>

				{/* Location Row */}
				<div className="flex items-center gap-2 mb-5">
					<Skeleton className="h-4 w-4 rounded-full" />
					<Skeleton className="h-4 w-2/3" />
				</div>

				{/* Action Buttons */}
				<div className="flex gap-2">
					<Skeleton className="flex-1 h-10 rounded-xl" />
					<Skeleton className="w-10 h-10 rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
