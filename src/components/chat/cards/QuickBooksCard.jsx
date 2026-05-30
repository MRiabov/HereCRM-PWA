import React from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({
	tool = "GetSyncStatusTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [status, setStatus] = React.useState(data?.status || "unknown");
	const [lastSync, setLastSync] = React.useState(data?.last_sync || null);
	const [isLoading, setIsLoading] = React.useState(false);

	// If the tool is GetSyncStatusTool and not executed yet, we might want to auto-execute or just show a "Check Status" button.
	// But typically the LLM decides to use the tool, so we are here to confirm execution.

	const handleExecute = async () => {
		setIsLoading(true);
		try {
			if (tool === "ConnectQuickBooksTool") {
				// Special handling for connection if needed, but usually onExecute handles it.
				// However, if we need to redirect, we might need to fetch the URL first.
				// Let's assume onExecute handles the API call and returns the result to the chat.
				// But if we want to do it client-side:
				const response = await api.getQBConnectUrl();
				if (response.url) {
					window.location.href = response.url;
					return; // Redirecting...
				}
			}
			await onExecute(tool, data);
		} catch (error) {
			console.error("Error executing QuickBooks tool:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const getTitle = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return "Connect QuickBooks";
			case "DisconnectQuickBooksTool":
				return "Disconnect QuickBooks";
			case "GetSyncStatusTool":
				return "QuickBooks Sync Status";
			default:
				return "QuickBooks";
		}
	};

	const getDescription = () => {
		switch (tool) {
			case "ConnectQuickBooksTool":
				return "Connect your QuickBooks Online account to sync customers, invoices, and payments.";
			case "DisconnectQuickBooksTool":
				return "Disconnect your QuickBooks Online account. Syncing will stop immediately.";
			case "GetSyncStatusTool":
				return "Check the current synchronization status with QuickBooks Online.";
			default:
				return "";
		}
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance_wallet
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-400 tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>

			<div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				<p className="text-sm text-slate-600 dark:text-slate-400">
					{getDescription()}
				</p>

				{/* Display status if available */}
				{(status !== "unknown" || lastSync) && (
					<div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700">
						<div className="flex justify-between items-center mb-1">
							<span className="text-xs font-semibold text-slate-500 uppercase">Status</span>
							<span className={`text-sm font-bold ${status === "connected" ? "text-green-600" : "text-slate-600"}`}>
								{status === "connected" ? "Connected" : "Disconnected"}
							</span>
						</div>
						{lastSync && (
							<div className="flex justify-between items-center">
								<span className="text-xs font-semibold text-slate-500 uppercase">Last Sync</span>
								<span className="text-sm text-slate-700 dark:text-slate-300">
									{new Date(lastSync).toLocaleString()}
								</span>
							</div>
						)}
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || isLoading}
					onClick={handleExecute}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || isLoading
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: tool === "DisconnectQuickBooksTool"
							? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
							: "bg-[#2CA01C] hover:bg-[#238a16] text-white hover:shadow-lg active:scale-[0.98]" // QuickBooks Green
					}`}
				>
					{isLoading ? (
						<span className="material-icons-round animate-spin">refresh</span>
					) : isExecuted ? (
						<>
							<span>Executed</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>
								{tool === "ConnectQuickBooksTool" ? "Connect to QuickBooks" :
								 tool === "DisconnectQuickBooksTool" ? "Disconnect" : "Check Status"}
							</span>
							<span className="material-icons-round text-lg">
								{tool === "ConnectQuickBooksTool" ? "link" :
								 tool === "DisconnectQuickBooksTool" ? "link_off" : "sync"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;
