import { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);

	const getToolDescription = (toolName) => {
		switch (toolName) {
			case "ConnectQuickBooksTool":
				return "Connect your QuickBooks Online account to synchronize invoices and customers.";
			case "DisconnectQuickBooksTool":
				return "Disconnect your QuickBooks Online account.";
			case "GetSyncStatusTool":
				return "Check the current status of the QuickBooks sync.";
			default:
				return "Manage QuickBooks integration.";
		}
	};

	const formatToolName = (toolName) => {
		return toolName.replace("Tool", "").replace(/([A-Z])/g, " $1").trim();
	};

	const handleExecute = async () => {
		if (tool === "ConnectQuickBooksTool") {
			try {
				setIsLoading(true);
				const url = await api.getQBConnectUrl();
				window.location.href = url;
			} catch (error) {
				console.error("Failed to get QuickBooks connection URL", error);
			} finally {
				setIsLoading(false);
			}
		} else {
			if (onExecute) {
				onExecute(tool, data);
			}
		}
	};

	return (
		<div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-green-100 dark:border-green-900/30 mt-2">
			<div className="p-4 bg-green-50 dark:bg-green-950/20 flex items-center gap-3 border-b border-green-100 dark:border-green-900/30">
				<div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center text-white">
					<span className="material-icons-round text-lg">account_balance</span>
				</div>
				<h3 className="font-bold text-green-700 dark:text-green-400 text-sm tracking-tight">
					{formatToolName(tool)}
				</h3>
			</div>

			<div className="p-5">
				<p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
					{getToolDescription(tool)}
				</p>

				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700 mb-5">
						<pre className="text-xs overflow-auto max-h-40 text-slate-700 dark:text-slate-300">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}

				<div className="space-y-2">
					<button
						type="button"
						onClick={handleExecute}
						disabled={isExecuted || isLoading}
						className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md ${
							isExecuted || isLoading
								? "bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500 cursor-not-allowed"
								: "bg-green-600 hover:bg-green-700 text-white active:scale-[0.98]"
						}`}
					>
						<span className="material-icons-round text-lg">
							{isExecuted ? "check_circle" : isLoading ? "hourglass_empty" : "play_arrow"}
						</span>
						{isLoading
							? "Connecting..."
							: isExecuted
								? "Executed"
								: `Execute ${formatToolName(tool)}`}
					</button>
				</div>
			</div>
		</div>
	);
};

export default QuickBooksCard;
