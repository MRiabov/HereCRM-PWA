import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	return (
		<div className="flex flex-col items-center gap-1 w-full py-4">
			{/* 6 bars to mimic the funnel stages */}
			<Skeleton
				variant="rectangular"
				height={56}
				width="100%"
				className="max-w-[320px]"
			/>
			<Skeleton
				variant="rectangular"
				height={56}
				width="90%"
				className="max-w-[288px]"
			/>
			<Skeleton
				variant="rectangular"
				height={56}
				width="80%"
				className="max-w-[256px]"
			/>
			<Skeleton
				variant="rectangular"
				height={56}
				width="70%"
				className="max-w-[224px]"
			/>
			<Skeleton
				variant="rectangular"
				height={56}
				width="60%"
				className="max-w-[192px]"
			/>
			{/* Lost stage is taller */}
			<Skeleton
				variant="rectangular"
				height={80}
				width="60%"
				className="max-w-[192px]"
			/>
		</div>
	);
};

export default PipelineFunnelSkeleton;
