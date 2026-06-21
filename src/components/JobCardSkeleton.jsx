import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Left Column - Time */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-2">
				<Skeleton width="40px" height="16px" />
				<Skeleton width="24px" height="12px" />
			</div>

			{/* Right Column - Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Title */}
				<Skeleton width="70%" height="24px" className="mb-2" />

				{/* Customer Name */}
				<div className="flex items-center gap-2 mb-3">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton width="40%" height="16px" />
				</div>

				{/* Location */}
				<div className="flex items-start gap-2 mb-5">
					<Skeleton variant="circular" width="16px" height="16px" />
					<Skeleton width="60%" height="16px" />
				</div>

				{/* Action Buttons */}
				<div className="flex gap-2 mt-2">
					<Skeleton variant="rectangular" height="40px" className="flex-1" />
					<Skeleton variant="rectangular" width="48px" height="40px" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
