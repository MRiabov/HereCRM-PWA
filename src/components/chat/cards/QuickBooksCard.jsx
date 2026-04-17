import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);

	const handleExecute = async () => {
		if (tool === "ConnectQuickBooksTool") {
			setIsLoading(true);
			try {
				const res = await api.getQBConnectUrl();
				if (res.url) {
					window.location.href = res.url;
				}
			} catch (error) {
				console.error("Failed to get QB connect URL", error);
			} finally {
				setIsLoading(false);
			}
		} else {
			onExecute(tool, data);
		}
	};

	let title = "QuickBooks";
	let icon = "account_balance";
	let description = "Execute QuickBooks tool.";
	let buttonText = "Execute";

	if (tool === "ConnectQuickBooksTool") {
		title = "Connect QuickBooks";
		description = "Click below to connect your QuickBooks account.";
		buttonText = "Connect";
	} else if (tool === "DisconnectQuickBooksTool") {
		title = "Disconnect QuickBooks";
		description = "Click below to disconnect your QuickBooks account.";
		buttonText = "Disconnect";
	} else if (tool === "GetSyncStatusTool") {
		title = "Sync Status";
		description = "Check the QuickBooks synchronization status.";
		buttonText = "Check Status";
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-500 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						{icon}
					</span>
					<span className="text-xs font-bold text-green-600 dark:text-green-400 tracking-wide uppercase">
						{title}
					</span>
				</div>
			</div>
			<div className="p-4 space-y-4">
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{description}
				</p>
			</div>
			<div className="p-3 pt-0">
				<button
					onClick={handleExecute}
					disabled={isLoading || isExecuted}
					className="w-full bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
				>
					<span>{buttonText}</span>
					{isLoading && <span className="material-icons-round animate-spin">refresh</span>}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;
