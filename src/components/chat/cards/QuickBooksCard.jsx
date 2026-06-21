import React, { useState } from "react";
import { api } from "../../../services/api";

const QuickBooksCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const isConnect = tool === "ConnectQuickBooksTool";

	const handleAction = async () => {
		setIsLoading(true);
		setError("");
		setSuccess("");

		try {
			if (isConnect) {
				const response = await api.getQBConnectUrl();
				if (response.url) {
					window.location.href = response.url;
				} else {
					setError("Failed to get connection URL.");
				}
			} else {
				await api.disconnectQB();
				setSuccess("QuickBooks disconnected successfully.");
				if (onExecute) {
					onExecute(tool, { success: true });
				}
			}
		} catch (err) {
			console.error(`Failed to ${isConnect ? "connect" : "disconnect"} QuickBooks:`, err);
			setError(`Failed to ${isConnect ? "connect" : "disconnect"} QuickBooks.`);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="bg-background-light dark:bg-background-dark/50 rounded-[2.5rem] shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2 relative">
			<div className="p-6">
				<div className="flex justify-between items-start mb-4">
					<div>
						<p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">
							QuickBooks Integration
						</p>
						<h2 className="text-xl font-black text-slate-900 dark:text-white leading-tight">
							{isConnect ? "Connect QuickBooks" : "Disconnect QuickBooks"}
						</h2>
					</div>
					<div className={`w-10 h-10 ${isConnect ? "bg-green-50 dark:bg-green-900/30 text-green-600" : "bg-red-50 dark:bg-red-900/30 text-red-600"} rounded-xl flex items-center justify-center shadow-sm`}>
						<span className="material-symbols-outlined font-bold">
							account_balance
						</span>
					</div>
				</div>

				<p className="text-sm text-slate-600 dark:text-slate-400 mb-6 font-medium">
					{isConnect
						? "Connect your QuickBooks Online account to synchronize customers, invoices, and payments automatically."
						: "Disconnect your QuickBooks Online account to stop automatic synchronization."}
				</p>

				{error && (
					<div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm rounded-xl font-medium flex items-start gap-2">
						<span className="material-symbols-outlined text-[18px]">error</span>
						{error}
					</div>
				)}

				{success && (
					<div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-sm rounded-xl font-medium flex items-start gap-2">
						<span className="material-symbols-outlined text-[18px]">check_circle</span>
						{success}
					</div>
				)}

				<button
					onClick={handleAction}
					disabled={isLoading || isExecuted || success}
					className={`w-full font-black py-4 rounded-2xl shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${
						isConnect
							? "bg-primary hover:bg-blue-600 text-white"
							: "bg-red-500 hover:bg-red-600 text-white"
					} disabled:opacity-50 disabled:cursor-not-allowed`}
				>
					{isLoading ? (
						<span className="material-symbols-outlined animate-spin">sync</span>
					) : (
						<span className="material-symbols-outlined">
							{isConnect ? "link" : "link_off"}
						</span>
					)}
					<span>
						{isLoading
							? "Processing..."
							: isConnect
								? "Connect to QuickBooks"
								: "Disconnect QuickBooks"}
					</span>
				</button>
			</div>
		</div>
	);
};

export default QuickBooksCard;
