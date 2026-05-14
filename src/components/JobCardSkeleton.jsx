import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6 relative z-10">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton variant="text" width="40px" height="16px" />
				<Skeleton variant="text" width="20px" height="12px" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
				<Skeleton variant="text" width="60%" height="24px" className="mb-2" />
				<Skeleton variant="text" width="40%" height="16px" className="mb-4" />

				<div className="flex gap-2 mb-4">
					<Skeleton variant="circular" width="24px" height="24px" />
					<Skeleton variant="text" width="30%" height="16px" />
				</div>

				<div className="flex gap-2 mt-4">
					<Skeleton variant="rounded" height="40px" className="flex-1" />
					<Skeleton variant="rounded" width="40px" height="40px" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
