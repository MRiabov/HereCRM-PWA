import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3 gap-2">
				<Skeleton width="40px" height="16px" />
				<Skeleton width="24px" height="12px" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				<div className="flex flex-col gap-3">
					{/* Status / Timer placeholder */}
					<div className="flex justify-between">
						<Skeleton width="80px" height="20px" variant="rounded" />
					</div>

					{/* Title */}
					<Skeleton width="70%" height="24px" className="mb-1" />

					{/* Customer */}
					<div className="flex items-center gap-2">
						<Skeleton variant="circular" width="16px" height="16px" />
						<Skeleton width="120px" height="16px" />
					</div>

					{/* Employee (if applicable, generic placeholder) */}
					<div className="flex items-center gap-2">
						<Skeleton variant="circular" width="24px" height="24px" />
						<Skeleton width="100px" height="16px" />
					</div>

					{/* Location */}
					<div className="flex items-start gap-2 mb-3">
						<Skeleton variant="circular" width="16px" height="16px" />
						<Skeleton width="90%" height="16px" />
					</div>

					{/* Action Buttons */}
					<div className="flex gap-2 mt-2">
						<Skeleton width="100%" height="40px" variant="rounded" />
						<Skeleton width="40px" height="40px" variant="rounded" />
					</div>
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
