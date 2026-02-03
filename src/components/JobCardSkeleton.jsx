import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4 animate-in fade-in duration-500">
			{/* Time Column Skeleton */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton width="40px" height="16px" className="rounded" />
				<Skeleton width="24px" height="12px" className="rounded" />
			</div>

			{/* Card Skeleton */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				<Skeleton width="60%" height="24px" className="mb-2" />

				<div className="flex items-center gap-2 mb-3">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton width="40%" height="14px" />
				</div>

				<div className="flex items-center gap-2 mb-4">
					<Skeleton variant="circular" width="24px" height="24px" />
					<Skeleton width="30%" height="16px" />
				</div>

				<div className="flex items-center gap-2 mb-4">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton width="50%" height="14px" />
				</div>

				<div className="flex gap-2 mt-2">
					<Skeleton height="40px" className="flex-1 rounded-xl" />
					<Skeleton height="40px" width="40px" className="rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
