import React from "react";

const DistanceInfo = ({ distanceInfo, unit, prevJob, job }) => {
	if (!distanceInfo) return null;

	const handleOpenMaps = (e) => {
		e.stopPropagation();
		const origin = prevJob.location
			? encodeURIComponent(prevJob.location)
			: `${prevJob.latitude},${prevJob.longitude}`;
		const destination = job.location
			? encodeURIComponent(job.location)
			: `${job.latitude},${job.longitude}`;
		window.open(
			`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`,
			"_blank",
		);
	};

	return (
		<button
			type="button"
			className="relative z-10 flex gap-4 -mt-4 mb-2 cursor-pointer group w-full text-left bg-transparent border-none p-0 outline-none focus:ring-2 focus:ring-primary rounded"
			onClick={handleOpenMaps}
		>
			<div className="min-w-[3.5rem]"></div>
			<div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-800/20 text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
				<span className="material-icons-round text-xs">commute</span>
				{distanceInfo} {unit} travel · Get Directions
			</div>
		</button>
	);
};

export default React.memo(DistanceInfo);
