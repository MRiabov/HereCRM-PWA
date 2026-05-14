import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-1">
				<Skeleton variant="text" width={40} height={16} />
				<Skeleton variant="text" width={20} height={12} />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Title */}
				<Skeleton variant="text" width="70%" height={24} className="mb-3" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-3">
					<Skeleton variant="circular" width={16} height={16} />
					<Skeleton variant="text" width="40%" />
				</div>

				{/* Location */}
				<div className="flex items-start gap-2 mb-4">
					<Skeleton
						variant="circular"
						width={16}
						height={16}
						className="mt-0.5"
					/>
					<Skeleton variant="text" width="60%" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2">
					<Skeleton
						variant="rectangular"
						height={40}
						className="flex-1 rounded-xl"
					/>
					<Skeleton
						variant="rectangular"
						height={40}
						width={40}
						className="rounded-xl"
					/>
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
