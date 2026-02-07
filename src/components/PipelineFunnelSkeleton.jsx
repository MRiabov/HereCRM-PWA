const PipelineFunnelSkeleton = () => {
	// Mimic the funnel shape with decreasing widths
	const widths = ["100%", "90%", "80%", "70%", "65%", "60%"];
	const colors = [
		"bg-blue-600/20",
		"bg-blue-500/20",
		"bg-blue-450/20",
		"bg-blue-400/20",
		"bg-blue-300/20",
		"bg-gray-200/20",
	];

	return (
		<div className="flex flex-col items-center w-full gap-0.5 opacity-70 animate-pulse">
			{widths.map((width, index) => (
				<div
					key={width}
					className={`h-14 ${colors[index % colors.length]} rounded-sm flex items-center justify-between px-8`}
					style={{ width: width, maxWidth: `${parseInt(width) * 3.2}px` }}
				>
					<div className="flex flex-col gap-1">
						<div className="h-2 w-16 bg-white/30 rounded"></div>
					</div>
					<div className="h-4 w-8 bg-white/30 rounded"></div>
				</div>
			))}
		</div>
	);
};

export default PipelineFunnelSkeleton;
