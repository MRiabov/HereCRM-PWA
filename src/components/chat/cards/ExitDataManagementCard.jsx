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
						Exit Data Mode
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						Exited
					</span>
				)}
			</div>

			<div className={`p-4 text-center ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
					{isExecuted
						? "You have exited Data Management mode."
						: "Return to standard chat mode?"}
				</p>
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, data)}
					disabled={isExecuted}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-slate-600 hover:bg-slate-700 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>Exited</span>
					) : (
						<>
							<span>Exit Mode</span>
							<span className="material-icons-round text-lg">logout</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ExitDataManagementCard;
