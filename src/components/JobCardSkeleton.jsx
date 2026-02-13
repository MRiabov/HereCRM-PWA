import React from 'react';
import Skeleton from './Skeleton';

const JobCardSkeleton = () => {
	return (
		<div className="flex gap-4 mb-6 relative animate-pulse">
			{/* Time Column */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3">
				<Skeleton width={48} height={18} className="mb-1 rounded" />
				<Skeleton width={24} height={14} className="rounded" />
			</div>

			{/* Card Body */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				{/* Title */}
				<Skeleton width="70%" height={24} className="mb-3 rounded" />

				{/* Customer */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width={16} height={16} />
					<Skeleton width={120} height={16} className="rounded" />
				</div>

				{/* Employee */}
				<div className="flex items-center gap-2 mb-2">
					<Skeleton variant="circular" width={24} height={24} />
					<Skeleton width={100} height={16} className="rounded" />
				</div>

				{/* Location */}
				<div className="flex items-center gap-2 mb-5">
					<Skeleton variant="circular" width={16} height={16} />
					<Skeleton width="50%" height={16} className="rounded" />
				</div>

				{/* Buttons */}
				<div className="flex gap-2">
					<Skeleton variant="rounded" height={42} className="flex-1 rounded-xl" />
					<Skeleton variant="rounded" height={42} width={50} className="rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
