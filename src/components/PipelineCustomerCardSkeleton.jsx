import React from "react";
import Skeleton from "./Skeleton";

const PipelineCustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
			{/* Header */}
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					<Skeleton className="w-10 h-10 rounded-full shrink-0" />
					<div className="flex-1">
						<Skeleton className="h-5 w-1/2 mb-1" />
						<Skeleton className="h-3 w-1/3" />
					</div>
				</div>
				<Skeleton className="w-24 h-6 rounded shrink-0 ml-2" />
			</div>

			{/* Buttons */}
			<div className="flex gap-2">
				<Skeleton className="flex-1 h-10 rounded-xl" />
				<Skeleton className="flex-[1.5] h-10 rounded-xl" />
			</div>
		</div>
	);
};

export default PipelineCustomerCardSkeleton;
