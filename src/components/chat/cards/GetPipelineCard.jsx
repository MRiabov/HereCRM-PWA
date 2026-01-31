import React from "react";

const GetPipelineCard = ({ tool, data, onExecute }) => {
	// If we have pipeline stats, show them
	if (data?.pipeline_breakdown) {
		const stages = Object.entries(data.pipeline_breakdown);
		const totalValue = stages.reduce(
			(sum, [, stats]) => sum + (stats.value || 0),
			0,
		);
		const maxValue = Math.max(
			...stages.map(([, stats]) => stats.value || 0),
			1,
		); // Avoid division by zero

		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
				<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
					<div className="flex items-center gap-2">
						<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
							insights
						</span>
						<span className="text-xs font-bold text-primary tracking-wide uppercase">
							Pipeline Stats
						</span>
					</div>
					<span className="text-xs font-bold text-slate-500 dark:text-slate-400">
						Total: ${totalValue.toLocaleString()}
					</span>
				</div>
				<div className="p-4 space-y-4">
					{stages.length === 0 ? (
						<p className="text-sm text-slate-500 text-center py-4">
							No pipeline data available.
						</p>
					) : (
						stages.map(([stage, stats]) => (
							<div key={stage} className="space-y-1">
								<div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
									<span className="uppercase tracking-wider">
										{stage.replace(/_/g, " ")}
									</span>
									<span className="text-slate-500">
										{stats.count} leads • ${stats.value?.toLocaleString() || 0}
									</span>
								</div>
								<div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
									<div
										className="h-full bg-primary rounded-full transition-all duration-500"
										style={{
											width: `${((stats.value || 0) / maxValue) * 100}%`,
										}}
									/>
								</div>
							</div>
						))
					)}
				</div>
			</div>
		);
	}

	// Proposal state
	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						query_stats
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Pipeline Overview
					</span>
				</div>
			</div>
			<div className="p-4">
				<p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
					View current pipeline statistics and breakdown by stage?
				</p>
				<button
					onClick={() => onExecute(tool, {})}
					className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>View Pipeline</span>
					<span className="material-icons-round text-lg">bar_chart</span>
				</button>
			</div>
		</div>
	);
};

export default GetPipelineCard;
