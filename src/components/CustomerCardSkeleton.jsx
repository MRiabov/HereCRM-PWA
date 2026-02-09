import React from "react";
import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark animate-pulse">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					<Skeleton variant="circular" width={40} height={40} />
					<div className="flex flex-col gap-1 w-full">
						<Skeleton variant="text" width="70%" height={20} />
						<Skeleton variant="text" width="40%" height={16} />
					</div>
				</div>
				<Skeleton variant="rectangular" width={80} height={20} />
			</div>
			<div className="flex gap-2 mt-4">
				<Skeleton variant="rounded" width="40%" height={40} />
				<Skeleton variant="rounded" width="60%" height={40} />
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
