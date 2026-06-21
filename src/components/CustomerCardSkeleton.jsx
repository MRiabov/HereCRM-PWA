import React from "react";
import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					{/* Avatar */}
					<Skeleton variant="circular" width="40px" height="40px" className="shrink-0" />

					{/* Name and Stats */}
					<div className="flex flex-col gap-2 w-full max-w-[60%]">
						<Skeleton width="80%" height="16px" />
						<Skeleton width="50%" height="12px" />
					</div>
				</div>

				{/* Status Dropdown placeholder */}
				<Skeleton variant="rectangular" width="80px" height="24px" />
			</div>

			{/* Action Buttons */}
			<div className="flex gap-2">
				<Skeleton variant="rectangular" height="36px" className="flex-1" />
				<Skeleton variant="rectangular" height="36px" className="flex-[1.5]" />
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
