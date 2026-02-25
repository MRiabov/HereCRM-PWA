import React, { memo } from "react";

const DistanceInfo = ({ distance, unit, origin, destination }) => {
	const handleOpenMaps = (e) => {
		e.stopPropagation();
		const originQuery = origin.location
			? encodeURIComponent(origin.location)
			: `${origin.latitude},${origin.longitude}`;
		const destQuery = destination.location
			? encodeURIComponent(destination.location)
			: `${destination.latitude},${destination.longitude}`;

		window.open(
			`https://www.google.com/maps/dir/?api=1&origin=${originQuery}&destination=${destQuery}`,
			"_blank",
		);
	};

	if (!distance) return null;

	return (
		<div
			className="relative z-10 flex gap-4 -mt-4 mb-2 cursor-pointer group"
			role="button"
			tabIndex={0}
			onClick={handleOpenMaps}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					handleOpenMaps(e);
				}
			}}
		>
			<div className="min-w-[3.5rem]" />
			<div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-800/20 text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
				<span className="material-icons-round text-xs">commute</span>
				{distance} {unit} travel · Get Directions
			</div>
		</div>
	);
};

export default memo(DistanceInfo);
