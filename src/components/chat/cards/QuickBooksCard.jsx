import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [successMessage, setSuccessMessage] = useState(null);

	const handleConnect = async () => {
		setIsLoading(true);
		setError(null);
		try {
			const { url } = await api.getQBConnectUrl();
			window.location.href = url;
		} catch (err) {
			console.error("Failed to get QB connect URL:", err);
			setError(err.message || "Failed to initiate connection");
			setIsLoading(false);
		}
	};

	const handleDisconnect = async () => {
		if (
			!window.confirm(
				"Are you sure you want to disconnect QuickBooks? This will stop automatic synchronization.",
			)
		) {
			return;
		}

		setIsLoading(true);
		setError(null);
		try {
			await api.disconnectQB();
			setSuccessMessage("QuickBooks disconnected successfully.");
			if (onExecute) onExecute(tool, { status: "disconnected" });
		} catch (err) {
			console.error("Failed to disconnect QuickBooks:", err);
			setError(err.message || "Failed to disconnect");
		} finally {
			setIsLoading(false);
		}
	};

	const isConnectTool = tool === "ConnectQuickBooksTool";
	const isDisconnectTool = tool === "DisconnectQuickBooksTool";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-green-50 to-white dark:from-green-900/20 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-green-600 text-sm bg-green-100 dark:bg-green-900/30 p-1 rounded-md">
						account_balance
					</span>
					<span className="text-xs font-bold text-green-700 dark:text-green-400 tracking-wide uppercase">
						QuickBooks
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
						<span className="material-icons-round text-sm">check_circle</span>
						<span>Completed</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				{error && (
					<div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs rounded-lg border border-red-100 dark:border-red-900/30 flex items-start gap-2">
						<span className="material-icons-round text-sm mt-0.5">
							error_outline
						</span>
						<span>{error}</span>
					</div>
				)}

				{successMessage && (
					<div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs rounded-lg border border-green-100 dark:border-green-900/30 flex items-start gap-2">
						<span className="material-icons-round text-sm mt-0.5">
							check_circle
						</span>
						<span>{successMessage}</span>
					</div>
				)}

				<p className="text-sm text-slate-600 dark:text-slate-400">
					{isConnectTool
						? "Connect your QuickBooks Online account to sync customers, invoices, and payments."
						: "Disconnect your QuickBooks Online account to stop synchronization."}
				</p>

				{!isExecuted && !successMessage && (
					<div className="pt-2">
						{isConnectTool && (
							<button
								onClick={handleConnect}
								disabled={isLoading}
								className="w-full bg-[#2CA01C] hover:bg-[#238016] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
							>
								{isLoading ? (
									<div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></div>
								) : (
									<>
										<span>Connect to QuickBooks</span>
										<span className="material-icons-round text-lg">
											open_in_new
										</span>
									</>
								)}
							</button>
						)}

						{isDisconnectTool && (
							<button
								onClick={handleDisconnect}
								disabled={isLoading}
								className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold py-3 px-4 rounded-lg border border-red-200 dark:border-red-800 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
							>
								{isLoading ? (
									<div className="animate-spin rounded-full h-4 w-4 border-2 border-red-600/30 border-t-red-600 dark:border-red-400/30 dark:border-t-red-400"></div>
								) : (
									<>
										<span>Disconnect QuickBooks</span>
										<span className="material-icons-round text-lg">
											link_off
										</span>
									</>
								)}
							</button>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

export default QuickBooksCard;
