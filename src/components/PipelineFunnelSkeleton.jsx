import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	return (
		<div className="p-6 bg-white dark:bg-surface-dark/50 border-b border-border-light dark:border-border-dark flex flex-col items-center gap-1">
			<Skeleton
				variant="rectangular"
				width="100%"
				height="56px"
				className="rounded-sm opacity-60"
			/>
			<Skeleton
				variant="rectangular"
				width="90%"
				height="56px"
				className="rounded-sm opacity-55"
			/>
			<Skeleton
				variant="rectangular"
				width="80%"
				height="56px"
				className="rounded-sm opacity-50"
			/>
			<Skeleton
				variant="rectangular"
				width="70%"
				height="56px"
				className="rounded-sm opacity-45"
			/>
			<Skeleton
				variant="rectangular"
				width="60%"
				height="56px"
				className="rounded-sm opacity-40"
			/>
			<Skeleton
				variant="rectangular"
				width="50%"
				height="80px"
				className="rounded-sm opacity-35"
			/>
		</div>
	);
};

export default PipelineFunnelSkeleton;
