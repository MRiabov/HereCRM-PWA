import { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted }) => {
	const [isConnecting, setIsConnecting] = useState(false);

	const handleExecute = async () => {
		if (tool === "ConnectQuickBooksTool") {
			try {
				setIsConnecting(true);
				const response = await api.getQBConnectUrl();
				if (response?.url) {
					window.location.href = response.url;
				} else {
					console.error("Invalid URL received from API");
				}
			} catch (error) {
				console.error("Failed to get connect URL:", error);
			} finally {
				setIsConnecting(false);
			}
		} else {
			onExecute(tool, data);
		}
	};

	let title = "QuickBooks Integration";
	let description = "Manage your QuickBooks connection.";
	let buttonText = "Execute Tool";
	let icon = "integration_instructions";

	if (tool === "ConnectQuickBooksTool") {
		title = "Connect QuickBooks";
		description =
			"Link your QuickBooks Online account to sync invoices and customers automatically.";
		buttonText = "Connect to QuickBooks";
		icon = "link";
	} else if (tool === "DisconnectQuickBooksTool") {
		title = "Disconnect QuickBooks";
		description = "Remove the connection to your QuickBooks Online account.";
		buttonText = "Disconnect QuickBooks";
		icon = "link_off";
	} else if (tool === "GetSyncStatusTool") {
		title = "QuickBooks Sync Status";
		description = "Check the current status of your QuickBooks sync.";
		buttonText = "Check Sync Status";
		icon = "sync";
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex items-center gap-2">
				<div className="p-1.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-md">
					<span className="material-icons-round text-sm">{icon}</span>
				</div>
				<h3 className="font-semibold text-slate-800 dark:text-slate-200">
					{title}
				</h3>
			</div>

			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{description}
				</p>
				{data && Object.keys(data).length > 0 && (
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<pre className="text-xs overflow-auto max-h-32 text-slate-600 dark:text-slate-400">
							{JSON.stringify(data, null, 2)}
						</pre>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					type="button"
					onClick={handleExecute}
					disabled={isExecuted || isConnecting}
					className={`w-full py-2.5 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
						isExecuted || isConnecting
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
							: "bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow active:scale-[0.98]"
					}`}
				>
					{isConnecting ? (
						<div className="flex items-center gap-2">
							<span className="material-icons-round text-sm animate-spin">
								sync
							</span>
							<span>Connecting...</span>
						</div>
					) : isExecuted ? (
						<span>Executed</span>
					) : (
						<>
							<span>{buttonText}</span>
							<span className="material-icons-round text-sm">play_arrow</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;
