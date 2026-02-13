import React from "react";
import Skeleton from "./Skeleton";

const PipelineCustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					<Skeleton variant="circular" width="2.5rem" height="2.5rem" />
					<div className="flex-1">
						<Skeleton width="50%" height="1.25rem" className="mb-1" />
						<Skeleton width="70%" height="0.75rem" />
					</div>
				</div>
				<Skeleton width="5rem" height="1rem" />
			</div>

			<div className="flex gap-2 mt-4">
				<Skeleton variant="rounded" height="2.5rem" className="flex-1" />
				<div className="flex-[1.5] flex gap-2">
					<Skeleton variant="rounded" height="2.5rem" className="flex-1" />
					<Skeleton variant="rounded" height="2.5rem" className="flex-1" />
				</div>
			</div>
		</div>
	);
};

export default PipelineCustomerCardSkeleton;
