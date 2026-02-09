import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6 animate-pulse">
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-2">
				<Skeleton variant="text" width={40} height={16} />
				<Skeleton variant="text" width={24} height={12} />
			</div>
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				<Skeleton variant="text" width="60%" height={24} className="mb-3" />
				<div className="flex items-center gap-2 mb-3">
					<Skeleton variant="circular" width={20} height={20} />
					<Skeleton variant="text" width="40%" height={16} />
				</div>
				<div className="flex items-center gap-2 mb-4">
					<Skeleton variant="circular" width={20} height={20} />
					<Skeleton variant="text" width="50%" height={16} />
				</div>
				<div className="flex gap-2">
					<Skeleton variant="rounded" width="50%" height={40} />
					<Skeleton variant="rounded" width="50%" height={40} />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
