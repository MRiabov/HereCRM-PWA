import React from "react";

const UpdateCustomerStageCard = ({
	tool = "UpdateCustomerStageTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const STAGES = [
		"NEW_LEAD",
		"NOT_CONTACTED",
		"CONTACTED",
		"QUOTED",
		"CONVERTED_ONCE",
		"CONVERTED_RECURRENT",
		"NOT_INTERESTED",
		"LOST",
	];

	const [selectedStage, setSelectedStage] = React.useState(
		data?.pipeline_stage || "NEW_LEAD",
	);

	const customerName =
		data?.customer_name || data?.name || data?.customer_query || "Unknown Customer";

	const formatStage = (stage) => stage.replace(/_/g, " ");

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "sync_alt"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isExecuted ? "Stage Updated" : "Update Stage"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">person</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Customer
						</p>
						<p className="text-sm font-semibold text-slate-800 dark:text-white">
							{customerName}
						</p>
					</div>
				</div>

				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">flag</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Pipeline Stage
						</p>
						<select
							value={selectedStage}
							onChange={(e) => setSelectedStage(e.target.value)}
							className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
						>
							{STAGES.map((stage) => (
								<option key={stage} value={stage}>
									{formatStage(stage)}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() =>
						onExecute(tool, {
							...data,
							pipeline_stage: selectedStage,
						})
					}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Changes Saved</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Save Changes</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default UpdateCustomerStageCard;
