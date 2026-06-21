import React from "react";
import Skeleton from "./Skeleton";

const JobCardSkeleton = () => {
	return (
		<div className="relative z-10 mb-6 flex gap-4">
			{/* Timeline part */}
			<div className="flex flex-col items-end min-w-[3.5rem] pt-3">
				<Skeleton className="h-4 w-12 mb-1 bg-gray-200 dark:bg-gray-700" />
				<Skeleton className="h-3 w-8 bg-gray-200 dark:bg-gray-700" />
			</div>

			{/* Card part */}
			<div className="flex-1 bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
				<div className="flex justify-between items-start mb-2">
					<Skeleton className="h-6 w-3/4 mb-2 bg-gray-200 dark:bg-gray-700" />
					<Skeleton className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
				</div>

				<div className="flex items-center gap-2 mb-3">
					<Skeleton className="h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-700" />
					<Skeleton className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700" />
				</div>

				<div className="flex items-center gap-2 mb-3">
					<Skeleton className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-700" />
					<Skeleton className="h-4 w-1/3 bg-gray-200 dark:bg-gray-700" />
				</div>

				<div className="flex items-start gap-2 mb-5">
					<Skeleton className="h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-700 mt-0.5" />
					<Skeleton className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700" />
				</div>

				<div className="flex gap-2 mt-2">
					<Skeleton className="h-10 flex-1 rounded-xl bg-gray-200 dark:bg-gray-700" />
					<Skeleton className="h-10 w-12 rounded-xl bg-gray-200 dark:bg-gray-700" />
				</div>
			</div>
		</div>
	);
};

export default JobCardSkeleton;
