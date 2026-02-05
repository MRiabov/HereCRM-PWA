import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	return (
		<div className="flex flex-col items-center gap-1 w-full max-w-md mx-auto py-4 px-8">
			<Skeleton variant="rectangular" className="h-14 w-full rounded-sm" />
			<Skeleton variant="rectangular" className="h-14 w-[90%] rounded-sm" />
			<Skeleton variant="rectangular" className="h-14 w-[80%] rounded-sm" />
			<Skeleton variant="rectangular" className="h-14 w-[70%] rounded-sm" />
			<Skeleton variant="rectangular" className="h-14 w-[60%] rounded-sm" />
			<Skeleton
				variant="rectangular"
				className="h-20 w-[50%] rounded-b-xl mt-1"
			/>
		</div>
	);
};

export default PipelineFunnelSkeleton;
