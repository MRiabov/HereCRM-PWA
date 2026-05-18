import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4">
			<div className="flex justify-between items-start mb-3">
				<div className="flex items-center gap-3 w-full">
					{/* Avatar */}
					<Skeleton variant="circular" width="40px" height="40px" />
					<div className="flex flex-col gap-1 flex-1">
						{/* Name */}
						<Skeleton width="60%" height="16px" />
						{/* Job Count / Value */}
						<Skeleton width="40%" height="12px" />
					</div>
				</div>

				{/* Status Dropdown Placeholder */}
				<Skeleton width="80px" height="24px" variant="rounded" />
			</div>

			<div className="flex gap-2">
				{/* View Profile Button */}
				<Skeleton width="100%" height="40px" variant="rounded" />
				{/* Call Button Container */}
				<div className="flex-[1.5] flex gap-2">
					<Skeleton width="100%" height="40px" variant="rounded" />
					{/* Optional WhatsApp Button */}
					<Skeleton width="100%" height="40px" variant="rounded" />
				</div>
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
