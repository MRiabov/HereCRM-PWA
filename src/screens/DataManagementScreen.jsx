import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { api } from "../services/api";

const DataManagementScreen = () => {
	const navigate = useNavigate();
	const [exportQuery, setExportQuery] = useState("");
	const [exportEntity, setExportEntity] = useState("ALL");
	const [exportFormat, setExportFormat] = useState("Excel");
	const [isExporting, setIsExporting] = useState(false);
	const [activity, setActivity] = useState({ imports: [], exports: [] });
	const [isLoadingActivity, setIsLoadingActivity] = useState(true);

	const fetchActivity = async () => {
		try {
			const data = await api.getDataActivity();
			setActivity(data);
		} catch (error) {
			console.error("Failed to fetch activity:", error);
		} finally {
			setIsLoadingActivity(false);
		}
	};

	useEffect(() => {
		fetchActivity();
	}, []);

	const handleGenerateExport = async () => {
		setIsExporting(true);
		try {
			await api.generateExport({
				query: exportQuery,
				format: exportFormat,
				entity_type: exportEntity,
			});
			// Refresh activity to show the new export request
			await fetchActivity();
			alert(
				"Export triggered successfully! Check Recent Activity for progress.",
			);
		} catch (error) {
			console.error("Export failed:", error);
			alert(`Export failed: ${error.message}`);
		} finally {
			setIsExporting(false);
		}
	};

	const handleFileChange = (e, entityType) => {
		if (e.target.files && e.target.files[0]) {
			const file = e.target.files[0];
			navigate(`/import-mapping?type=${entityType}`, { state: { file } });
		}
	};

	const ImportCard = ({ title, icon, entityType, badge }) => (
		<div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-soft border border-gray-200 dark:border-gray-800">
			<div className="flex items-center justify-between mb-4">
				<div className="flex items-center gap-3">
					<div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
						<span className="material-symbols-outlined text-primary">{icon}</span>
					</div>
					<div>
						<h3 className="text-sm font-bold text-gray-900 dark:text-white">
							{title}
						</h3>
						<p className="text-[10px] text-gray-400 capitalize">
							Import {entityType}s
						</p>
					</div>
				</div>
				{badge && (
					<span className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
						{badge}
					</span>
				)}
			</div>
			<div className="border-2 border-dashed border-primary/30 dark:border-primary/20 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-blue-50/30 dark:bg-blue-900/10">
				<p className="text-xs font-semibold text-gray-900 dark:text-white mb-3">
					Upload {title} files
				</p>
				<label className="px-5 py-2 bg-primary text-white text-[10px] font-bold rounded-full shadow-glow cursor-pointer hover:bg-primary-dark transition-colors">
					Browse Files
					<input
						type="file"
						className="hidden"
						accept=".csv,.xlsx"
						onChange={(e) => handleFileChange(e, entityType)}
					/>
				</label>
			</div>
		</div>
	);

	return (
		<div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
			<Header
				title="Data Management"
				subtitle="Settings & Tools"
				icon="folder"
				backButton={true}
				onBack={() => navigate(-1)}
			/>

			<main className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6 pb-40">
				<section className="space-y-4">
					<div className="flex items-center justify-between">
						<h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
							Import Data
						</h2>
						<span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
							Bulk Tools
						</span>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<ImportCard
							title="Customers"
							icon="person"
							entityType="customer"
							badge="Primary"
						/>
						<ImportCard
							title="Jobs"
							icon="work"
							entityType="job"
							badge="Schedule"
						/>
						<ImportCard
							title="Quotes"
							icon="request_quote"
							entityType="quote"
						/>
						<ImportCard
							title="Requests"
							icon="contact_support"
							entityType="request"
						/>
						<ImportCard
							title="Expenses"
							icon="payments"
							entityType="expense"
						/>
						<ImportCard
							title="Invoices"
							icon="description"
							entityType="invoice"
						/>
					</div>
				</section>

				<section className="space-y-4">
					<div className="flex items-center justify-between">
						<h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
							Export Data
						</h2>
					</div>
					<div className="bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-soft border border-gray-200 dark:border-gray-800 space-y-5">
						
						{/* Export Query Input */}
						<div className="space-y-2">
							<label className="text-[11px] font-bold text-gray-400 uppercase ml-1">
								Natural Language Query (Optional)
							</label>
							<textarea
								value={exportQuery}
								onChange={(e) => setExportQuery(e.target.value)}
								placeholder="e.g., 'Export all customers added last month' or leave empty for full export"
								className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl text-sm p-3 focus:ring-primary focus:border-primary min-h-[80px]"
							/>
						</div>

						{/* Entity Selection */}
						<div className="space-y-2">
							<label className="text-[11px] font-bold text-gray-400 uppercase ml-1">
								Data to Export
							</label>
							<select
								value={exportEntity}
								onChange={(e) => setExportEntity(e.target.value)}
								className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 rounded-xl text-sm p-3 focus:ring-primary focus:border-primary"
							>
								<option value="ALL">Everything (Multi-sheet)</option>
								<option value="CUSTOMER">Customers</option>
								<option value="JOB">Jobs</option>
								<option value="REQUEST">Requests</option>
								<option value="EXPENSE">Expenses</option>
								<option value="LEDGER">Ledger</option>
								<option value="QUOTE">Quotes</option>
								<option value="INVOICE">Invoices</option>
							</select>
						</div>

						{/* Format Selection */}
						<div className="space-y-2">
							<label className="text-[11px] font-bold text-gray-400 uppercase ml-1">
								Format
							</label>
							<div className="grid grid-cols-2 gap-3">
								{["Excel", "ZIP"].map((format) => (
									<button
										key={format}
										onClick={() => setExportFormat(format)}
										className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
											exportFormat === format
												? "border-primary bg-primary/5 text-primary"
												: "border-transparent bg-gray-50 dark:bg-gray-800 text-gray-400"
										}`}
									>
										<span className="material-symbols-outlined mb-1">
											{format === "Excel"
													? "table_view"
													: "folder_zip"}
										</span>
										<span className="text-[10px] font-bold uppercase">
											{format}
										</span>
									</button>
								))}
							</div>
						</div>

						<button
							onClick={handleGenerateExport}
							disabled={isExporting}
							className={`w-full py-3.5 bg-primary text-white font-bold rounded-xl shadow-glow flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${isExporting ? "opacity-50 cursor-not-allowed" : ""}`}
						>
							<span
								className={`material-symbols-outlined text-xl ${isExporting ? "animate-spin" : ""}`}
							>
								{isExporting ? "sync" : "download"}
							</span>
							{isExporting ? "Generating..." : "Generate Export"}
						</button>
					</div>
				</section>

				<section className="space-y-4">
					<h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
						Recent Activity
					</h2>
					<div className="space-y-3">
						{isLoadingActivity ? (
							<div className="text-center py-10">
								<span className="material-symbols-outlined animate-spin text-primary text-3xl">
									sync
								</span>
								<p className="text-xs text-gray-400 mt-2">
									Loading activity...
								</p>
							</div>
						) : [
								...activity.exports.map((exp) => ({ ...exp, type: "export" })),
								...activity.imports.map((imp) => ({ ...imp, type: "import" })),
							].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
								.length === 0 ? (
							<div className="bg-white dark:bg-surface-dark p-8 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-center">
								<p className="text-sm text-gray-400">No recent activity</p>
							</div>
						) : (
							[
								...activity.exports.map((exp) => ({ ...exp, type: "export" })),
								...activity.imports.map((imp) => ({ ...imp, type: "import" })),
							]
								.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
								.slice(0, 5)
								.map((item, idx) => (
									<div
										key={`${item.type}-${item.id}`}
										className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-soft border border-gray-100 dark:border-gray-800 flex items-center justify-between"
									>
										<div className="flex items-center gap-3">
											<div
												className={`w-10 h-10 rounded-lg flex items-center justify-center ${
													item.type === "import"
														? item.status === "COMPLETED"
															? "bg-green-50 dark:bg-green-900/20 text-green-600"
															: "bg-red-50 dark:bg-red-900/20 text-red-600"
														: item.status === "COMPLETED"
															? "bg-blue-50 dark:bg-blue-900/20 text-blue-600"
															: "bg-gray-50 dark:bg-gray-900/20 text-gray-600"
												}`}
											>
												<span className="material-symbols-outlined">
													{item.type === "import"
														? "upload_file"
														: item.status === "COMPLETED"
															? "download_for_offline"
															: "sync"}
												</span>
											</div>
											<div>
												<h4 className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[150px]">
													{item.type === "import"
														? item.filename || "Unknown Import"
														: item.query || "Full Data Export"}
												</h4>
												<p className="text-[10px] text-gray-400">
													{item.type === "import" ? "Import" : "Export"} •{" "}
													{new Date(item.created_at).toLocaleString([], {
														dateStyle: "short",
														timeStyle: "short",
													})}
												</p>
											</div>
										</div>
										<div className="flex items-center gap-2">
											{item.type === "export" &&
												item.status === "COMPLETED" &&
												item.public_url && (
													<a
														href={item.public_url}
														target="_blank"
														rel="noopener noreferrer"
														className="p-1.5 bg-primary/10 text-primary rounded-md"
													>
														<span className="material-symbols-outlined text-sm">
															download
														</span>
													</a>
												)}
											<span
												className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${
													item.status === "COMPLETED"
														? "bg-green-100 text-green-700 dark:bg-green-900/30"
														: item.status === "FAILED"
															? "bg-red-100 text-red-700 dark:bg-red-900/30"
															: "bg-blue-100 text-blue-700 dark:bg-blue-900/30"
												}`}
											>
												{item.status}
											</span>
										</div>
									</div>
								))
						)}
					</div>
					<button className="w-full text-center text-xs font-bold text-primary py-2">
						View All Activity
					</button>
				</section>
			</main>
		</div>
	);
};

export default DataManagementScreen;
