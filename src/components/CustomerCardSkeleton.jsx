import React from "react";
import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					{/* Avatar */}
					<Skeleton variant="circular" width={40} height={40} />
					<div className="flex-1">
						{/* Name */}
						<Skeleton variant="text" width="60%" className="mb-2" />
						{/* Job details */}
						<Skeleton variant="text" width="40%" height={10} />
					</div>
				</div>
				{/* Status Dropdown Placeholder */}
				<Skeleton
					variant="rectangular"
					width={80}
					height={20}
					className="ml-2"
				/>
			</div>
			<div className="flex gap-2">
				<Skeleton
					variant="rectangular"
					height={36}
					className="flex-1 rounded-xl"
				/>
				<div className="flex-[1.5] flex gap-2">
					<Skeleton
						variant="rectangular"
						height={36}
						className="flex-1 rounded-xl"
					/>
					<Skeleton
						variant="rectangular"
						height={36}
						className="flex-1 rounded-xl"
					/>
				</div>
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
