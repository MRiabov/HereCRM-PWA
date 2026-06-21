import Skeleton from "./Skeleton";

const CustomerCardSkeleton = () => {
	return (
		<div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4">
			<div className="flex justify-between items-start mb-4">
				<div className="flex items-center gap-3 w-full">
					<Skeleton variant="circular" className="w-10 h-10 shrink-0" />
					<div className="flex-1">
						<Skeleton variant="text" className="h-5 w-40 mb-2" />
						<Skeleton variant="text" className="h-3 w-24" />
					</div>
				</div>
				<Skeleton variant="rectangular" className="w-24 h-6 rounded" />
			</div>

			<div className="flex gap-2">
				<Skeleton variant="rectangular" className="flex-1 h-10 rounded-xl" />
				<Skeleton
					variant="rectangular"
					className="flex-[1.5] h-10 rounded-xl"
				/>
			</div>
		</div>
	);
};

export default CustomerCardSkeleton;
