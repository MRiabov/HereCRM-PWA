import React from "react";

const DistanceInfo = ({ distance, unit, origin, destination }) => {
	if (!distance) return null;

	const handleOpenMaps = (e) => {
		e.stopPropagation();
		window.open(
			`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`,
			"_blank",
		);
	};

	const handleKeyDown = (e) => {
		if (e.key === "Enter" || e.key === " ") {
			handleOpenMaps(e);
		}
	};

	return (
		<div
			className="relative z-10 flex gap-4 -mt-4 mb-2 cursor-pointer group outline-none focus:ring-2 focus:ring-primary rounded-lg"
			onClick={handleOpenMaps}
			role="button"
			tabIndex={0}
			onKeyDown={handleKeyDown}
			aria-label={`Travel distance: ${distance} ${unit}. Click to get directions.`}
		>
			<div className="min-w-[3.5rem]"></div>
			<div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-800/20 text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
				<span className="material-icons-round text-xs">commute</span>
				{distance} {unit} travel · Get Directions
			</div>
		</div>
	);
};

export default DistanceInfo;
