import React from "react";

const ExitDataManagementCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-orange-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-orange-500 text-sm bg-orange-100 dark:bg-orange-900/30 p-1 rounded-md">
						exit_to_app
					</span>
					<span className="text-xs font-bold text-orange-600 dark:text-orange-400 tracking-wide uppercase">
						Exit Mode
					</span>
				</div>
			</div>
			<div
				className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<p className="text-sm text-slate-600 dark:text-slate-300 text-center">
					Are you sure you want to exit Data Management mode and return to standard
					chat?
				</p>
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, { confirmed: true })}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Exited</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Confirm Exit</span>
							<span className="material-icons-round text-lg">logout</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ExitDataManagementCard;
