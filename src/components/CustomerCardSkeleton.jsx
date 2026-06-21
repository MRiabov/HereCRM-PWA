import React from "react";
import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 animate-in fade-in duration-500">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					<Skeleton variant="circular" width="40px" height="40px" className="shrink-0" />
					<div className="flex-1">
						<Skeleton width="50%" height="16px" className="mb-1" />
						<Skeleton width="30%" height="12px" />
					</div>
				</div>
				<Skeleton width="80px" height="24px" className="rounded" />
			</div>
			<div className="flex gap-2">
				<Skeleton height="36px" className="flex-1 rounded-xl" />
				<div className="flex-[1.5] flex gap-2">
					<Skeleton height="36px" className="flex-1 rounded-xl" />
					<Skeleton height="36px" className="flex-1 rounded-xl" />
				</div>
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
