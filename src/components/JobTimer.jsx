import React, { useState, useEffect } from "react";

const JobTimer = ({ begunAt, totalDurationSeconds, status }) => {
	const [elapsed, setElapsed] = useState(0);

	useEffect(() => {
		if (status !== "IN_PROGRESS") {
			setElapsed(totalDurationSeconds || 0);
			return;
		}

		const calculate = () => {
			const start = new Date(begunAt).getTime();
			const now = Date.now();
			const currentSession = Math.floor((now - start) / 1000);
			// Prevent negative elapsed time if system clock is off or start time is future
			const safeCurrentSession = Math.max(0, currentSession);
			setElapsed((totalDurationSeconds || 0) + safeCurrentSession);
		};

		calculate();
		const interval = setInterval(calculate, 1000);
		return () => clearInterval(interval);
	}, [begunAt, totalDurationSeconds, status]);

	const formatTime = (seconds) => {
		if (seconds < 0) return "0s";
		const h = Math.floor(seconds / 3600);
		const m = Math.floor((seconds % 3600) / 60);
		const s = seconds % 60;

		if (h > 0) return `${h}h ${m}m ${s}s`;
		if (m > 0) return `${m}m ${s}s`;
		return `${s}s`;
	};

	return (
		<div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-primary text-[10px] font-bold uppercase tracking-wide">
			<span className="material-icons-round text-[12px]">timer</span>
			{status === "IN_PROGRESS" ? "Running: " : "Total: "}
			{formatTime(elapsed)}
		</div>
	);
};

export default JobTimer;
