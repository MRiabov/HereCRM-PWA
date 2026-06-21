import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton variant="text" className="w-10 h-4" />
				<Skeleton variant="text" className="w-6 h-3" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Title */}
				<Skeleton variant="text" className="w-3/4 h-6 mb-3" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" className="w-4 h-4" />
					<Skeleton variant="text" className="w-1/2 h-4" />
				</div>

				{/* Employee */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" className="w-6 h-6" />
					<Skeleton variant="text" className="w-1/3 h-4" />
				</div>

				{/* Location */}
				<div className="flex items-start gap-2 mb-5">
					<Skeleton variant="circular" className="w-4 h-4 mt-1" />
					<Skeleton variant="text" className="w-2/3 h-4" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2">
					<Skeleton variant="rectangular" className="flex-1 h-10" />
					<Skeleton variant="rectangular" className="w-10 h-10" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
