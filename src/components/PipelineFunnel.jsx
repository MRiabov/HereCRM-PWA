import React, { useMemo } from "react";

const PipelineFunnel = ({ stats, selectedStage, onStageSelect, settings }) => {
	const { pipeline_breakdown = {} } = stats || {};

	const pipelineData = useMemo(() => {
		return [
			{
				key: "NOT_CONTACTED",
				label: "Not Contacted",
				count: pipeline_breakdown["NOT_CONTACTED"]?.count || 0,
				value: pipeline_breakdown["NOT_CONTACTED"]?.value || 0,
				color: "bg-blue-600",
				hideValue: true,
			},
			{
				key: "CONTACTED",
				label: "Lead",
				count: pipeline_breakdown["CONTACTED"]?.count || 0,
				value: pipeline_breakdown["CONTACTED"]?.value || 0,
				color: "bg-blue-500",
				hideValue: true,
			},
			...(settings?.workflow_pipeline_quoted_stage
				? [
						{
							key: "QUOTED",
							label: "Quoted",
							count: pipeline_breakdown["QUOTED"]?.count || 0,
							value: pipeline_breakdown["QUOTED"]?.value || 0,
							color: "bg-blue-450",
							hideValue: true,
						},
					]
				: []),
			{
				key: "CONVERTED_ONCE",
				label: "Converted",
				count: pipeline_breakdown["CONVERTED_ONCE"]?.count || 0,
				value: pipeline_breakdown["CONVERTED_ONCE"]?.value || 0,
				color: "bg-blue-400",
				textColor: "text-blue-50",
			},
			{
				key: "CONVERTED_RECURRENT",
				label: "Returning",
				count: pipeline_breakdown["CONVERTED_RECURRENT"]?.count || 0,
				value: pipeline_breakdown["CONVERTED_RECURRENT"]?.value || 0,
				color: "bg-blue-300",
				textColor: "text-blue-900/60",
			},
			{
				key: "LOST",
				label: "Lost",
				count: pipeline_breakdown["LOST"]?.count || 0,
				value: 0,
				color: "bg-gray-200 dark:bg-gray-700",
				isLost: true,
				hideValue: true,
			},
		];
	}, [pipeline_breakdown, settings]);

	return (
		<section className="p-6 bg-white dark:bg-surface-dark/50 border-b border-border-light dark:border-border-dark">
			<div className="flex flex-col items-center gap-1">
				{pipelineData.map((stage, index) => {
					const isSelected = selectedStage === stage.key;
					const isDimmed = selectedStage && !isSelected;
					const opacityClass = isDimmed ? "opacity-40 grayscale" : "opacity-100";
					const cursorClass = "cursor-pointer hover:opacity-90 transition-all";

					// DESIGN-MATCHED STRAIGHT GEOMETRY
					const N = pipelineData.length;
					const designBaseWidth = 60; // trapezoid base at 60% width
					const totalTrapezoids = N - 1;
					const step = (100 - designBaseWidth) / totalTrapezoids;

					let clipPath, stageWidth;

					if (stage.isLost) {
						// Final triangular stage
						stageWidth = designBaseWidth;
						clipPath = "polygon(0% 0%, 100% 0%, 50% 100%)";
					} else {
						// Trapezoid stage
						const topW = 100 - index * step;
						const bottomW = 100 - (index + 1) * step;
						stageWidth = topW;
						// Shrinkage is relative to this stage's top width
						const S = ((topW - bottomW) / (2 * topW)) * 100;
						clipPath = `polygon(0% 0%, 100% 0%, ${100 - S}% 100%, ${S}% 100%)`;
					}

					return (
						<div
							key={stage.key}
							onClick={() => onStageSelect(stage.key)}
							className={`h-14 ${stage.color} ${opacityClass} ${cursorClass} text-white flex items-center justify-between px-8 funnel-stage shadow-sm border-2 ${isSelected ? "border-yellow-400 ring-2 ring-yellow-400/30" : "border-transparent"} ${stage.isLost ? "h-20 pt-3 text-gray-500 dark:text-gray-400 funnel-stage-last shadow-inner" : ""}`}
							style={{
								width: `${stageWidth}%`,
								maxWidth: `${(320 * stageWidth) / 100}px`,
								zIndex: 10 - index,
								clipPath,
							}}
						>
							<div
								className={`flex flex-col ${stage.isLost ? "items-center w-full" : ""}`}
							>
								<span
									className={`${stage.isLost ? "text-[10px]" : "text-xs"} font-bold uppercase tracking-wider ${stage.textColor || ""}`}
								>
									{stage.label}
								</span>
								{stage.isLost && (
									<div className="text-sm font-bold leading-none mt-1">
										{stage.count}
									</div>
								)}
							</div>
							{!stage.isLost && (
								<div className="text-right">
									<div
										className={`text-sm font-bold leading-none ${stage.textColor ? stage.textColor.replace("/60", "/80") : ""}`}
									>
										{stage.count}
									</div>
									{!stage.hideValue && (
										<div
											className={`text-[10px] ${stage.textColor || "opacity-80"}`}
										>
											${(stage.value / 1000).toFixed(1)}k
										</div>
									)}
								</div>
							)}
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default PipelineFunnel;
