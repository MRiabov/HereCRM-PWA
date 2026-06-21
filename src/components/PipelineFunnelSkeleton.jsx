import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	// Mimic the decreasing width of the funnel
	const widths = ["100%", "92%", "84%", "76%", "68%", "60%"];

	return (
		<div className="flex flex-col items-center gap-1 w-full">
			{widths.map((w, i) => (
				<div
					key={i}
					className="h-14 flex items-center justify-between px-8 bg-gray-100 dark:bg-gray-800/50 rounded-sm w-full animate-pulse"
					style={{ width: w, maxWidth: `${320 * parseInt(w)/100}px` }}
				>
					{/* Mimic content inside the bar */}
					<div className="flex flex-col gap-1">
						<div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
					</div>
					<div className="h-4 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
				</div>
			))}
		</div>
	);
};

export default PipelineFunnelSkeleton;
