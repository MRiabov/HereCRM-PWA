import React from "react";
import Skeleton from "./Skeleton";

const PipelineFunnelSkeleton = () => {
	return (
		<section
			className="p-6 bg-white dark:bg-surface-dark/50 border-b border-border-light dark:border-border-dark"
			data-testid="pipeline-funnel-skeleton"
		>
			<div className="flex flex-col items-center gap-1">
				{[100, 92, 84, 76, 68, 60].map((width, i) => (
					<Skeleton
						key={i}
						className="h-14"
						style={{
							width: `${width}%`,
							maxWidth: `${(320 * width) / 100}px`,
						}}
					/>
				))}
			</div>
		</section>
	);
};

export default PipelineFunnelSkeleton;
