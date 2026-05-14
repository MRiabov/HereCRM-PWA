import React from "react";
import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					<Skeleton variant="circular" width="40px" height="40px" />
					<div className="flex-1">
						<Skeleton
							variant="text"
							width="60%"
							height="20px"
							className="mb-1"
						/>
						<Skeleton variant="text" width="40%" height="12px" />
					</div>
				</div>
				<Skeleton variant="text" width="80px" height="20px" className="ml-2" />
			</div>

			<div className="flex gap-2">
				<Skeleton variant="rounded" height="36px" className="flex-1" />
				<div className="flex-[1.5] flex gap-2">
					<Skeleton variant="rounded" height="36px" className="flex-1" />
					<Skeleton variant="rounded" height="36px" className="flex-1" />
				</div>
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
