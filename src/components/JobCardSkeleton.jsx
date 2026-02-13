import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton width="3rem" height="1rem" />
				<Skeleton width="1.5rem" height="0.75rem" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Title */}
				<Skeleton width="70%" height="1.5rem" className="mb-3" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width="1rem" height="1rem" />
					<Skeleton width="40%" height="1rem" />
				</div>

				{/* Employee */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width="1.5rem" height="1.5rem" />
					<Skeleton width="30%" height="1rem" />
				</div>

				{/* Location */}
				<div className="flex items-start gap-2 mb-4">
					<Skeleton variant="circular" width="1rem" height="1rem" />
					<Skeleton width="60%" height="1rem" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2 mt-2">
					<Skeleton variant="rounded" height="2.5rem" className="flex-1" />
					<Skeleton variant="rounded" width="3rem" height="2.5rem" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
