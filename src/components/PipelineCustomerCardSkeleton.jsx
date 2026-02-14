import React from "react";
import Skeleton from "./Skeleton";

const PipelineCustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3">
					<Skeleton className="w-10 h-10 rounded-full" />
					<div className="space-y-1">
						<Skeleton className="w-32 h-5 rounded" />
						<Skeleton className="w-24 h-3 rounded" />
					</div>
				</div>
				<Skeleton className="w-20 h-6 rounded" />
			</div>
			<div className="flex gap-2">
				<Skeleton className="flex-1 h-10 rounded-xl" />
				<Skeleton className="flex-[1.5] h-10 rounded-xl" />
			</div>
		</div>
	);
};

export default PipelineCustomerCardSkeleton;
