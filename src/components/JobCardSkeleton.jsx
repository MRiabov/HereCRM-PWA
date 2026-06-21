import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Time column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton width={40} height={16} />
				<Skeleton width={20} height={12} />
			</div>

			{/* Card */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
				<div className="flex flex-col gap-3">
					{/* Title */}
					<Skeleton width="70%" height={24} className="mb-1" />

					{/* Customer */}
					<div className="flex items-center gap-2">
						<Skeleton variant="circular" width={20} height={20} />
						<Skeleton width="40%" height={16} />
					</div>

					{/* Location */}
					<div className="flex items-start gap-2 mb-2">
						<Skeleton variant="circular" width={16} height={16} />
						<Skeleton width="60%" height={16} />
					</div>

					{/* Actions */}
					<div className="flex gap-3 mt-2">
						<Skeleton height={40} className="flex-1 rounded-xl" />
						<Skeleton height={40} width={40} className="rounded-xl" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
