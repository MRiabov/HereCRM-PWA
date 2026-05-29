import React from "react";

const ExitDataManagementCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-slate-500 text-sm bg-slate-100 dark:bg-slate-900/30 p-1 rounded-md">
						exit_to_app
					</span>
					<span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
						Data Management
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Exited <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				<div className="flex flex-col items-center text-center">
					<span className="material-icons-round text-4xl text-slate-400 mb-2">
						logout
					</span>
					<p className="text-sm text-slate-600 dark:text-slate-400">
						You are currently in Data Management Mode. Do you want to exit and
						return to normal chat?
					</p>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, {})}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-slate-800 hover:bg-slate-900 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Mode Exited</span>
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
