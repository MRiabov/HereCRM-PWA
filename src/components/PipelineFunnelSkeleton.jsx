import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	// Create decreasing widths for funnel effect
	const stages = [100, 92, 84, 76, 68, 60];

	return (
		<div className="flex flex-col items-center gap-1 animate-pulse">
			{stages.map((width, index) => (
				<div
					key={index}
					className="h-14 bg-gray-200 dark:bg-gray-700/50 rounded-sm"
					style={{
						width: `${width}%`,
						maxWidth: `${(320 * width) / 100}px`,
						zIndex: 10 - index,
					}}
				/>
			))}
		</div>
	);
};

export default PipelineFunnelSkeleton;
