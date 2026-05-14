import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	return (
		<div className="flex flex-col items-center gap-1 w-full max-w-md mx-auto p-6">
			{/* Mimic funnel stages with decreasing width */}
			<Skeleton width="100%" height="56px" className="mb-0.5 rounded-none rounded-t-sm" />
			<Skeleton width="90%" height="56px" className="mb-0.5 rounded-none" />
			<Skeleton width="80%" height="56px" className="mb-0.5 rounded-none" />
			<Skeleton width="70%" height="56px" className="mb-0.5 rounded-none" />
			<Skeleton width="60%" height="80px" className="rounded-none rounded-b-sm" />
		</div>
	);
};

export default PipelineFunnelSkeleton;
