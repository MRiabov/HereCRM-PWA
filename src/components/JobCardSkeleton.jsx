import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div
			className="relative z-10 mb-6 flex gap-4"
			role="status"
			aria-label="Loading job..."
		>
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3">
				<Skeleton variant="text" width="40px" className="mb-1" />
				<Skeleton variant="text" width="20px" className="h-3" />
			</div>

			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				<Skeleton variant="text" width="60%" height="24px" className="mb-2" />

				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton variant="text" width="40%" height="16px" />
				</div>

				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width="24px" height="24px" />
					<Skeleton variant="text" width="30%" height="16px" />
				</div>

				<div className="flex items-start gap-2 mb-4">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton variant="text" width="80%" height="16px" />
				</div>

				<div className="flex gap-2 mt-2">
					<Skeleton variant="rounded" className="flex-1 h-10" />
					<Skeleton variant="rounded" width="48px" className="h-10" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
