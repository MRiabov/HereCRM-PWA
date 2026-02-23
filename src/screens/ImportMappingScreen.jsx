import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import Header from "../components/Header";
import { api } from "../services/api";

const DEFAULT_MAPPINGS = {
	customer: [
		{
			id: 1,
			source: "Client Name",
			target: "name",
			options: ["name", "first_name", "last_name", "company_name", "email"],
		},
		{
			id: 2,
			source: "Phone #",
			target: "phone",
			options: ["phone", "mobile", "work_phone", "company_phone"],
		},
		{
			id: 3,
			source: "Home Address",
			target: "street",
			options: ["street", "city", "postal_code", "country", "Ignore Field"],
		},
		{
			id: 4,
			source: "Notes / History",
			target: "details",
			options: ["details", "tags", "internal_notes", "Ignore Field"],
			uncertain: true,
		},
	],
	job: [
		{
			id: 1,
			source: "Task Description",
			target: "description",
			options: ["description", "summary", "title", "notes"],
		},
		{
			id: 2,
			source: "Price",
			target: "value",
			options: ["value", "price", "amount", "total"],
		},
		{
			id: 3,
			source: "Expected Date",
			target: "scheduled_at",
			options: ["scheduled_at", "date", "time", "Ignore Field"],
		},
	],
	quote: [
		{
			id: 1,
			source: "Proposal Title",
			target: "description",
			options: ["description", "title", "summary"],
		},
		{
			id: 2,
			source: "Estimated Value",
			target: "total_price",
			options: ["total_price", "amount", "estimate"],
		},
	],
	request: [
		{
			id: 1,
			source: "Inquiry Details",
			target: "description",
			options: ["description", "content", "message"],
		},
		{
			id: 2,
			source: "Urgency Level",
			target: "urgency",
			options: ["urgency", "priority", "importance"],
		},
	],
	expense: [
		{
			id: 1,
			source: "Vendor / Item",
			target: "description",
			options: ["description", "vendor", "payee", "item"],
		},
		{
			id: 2,
			source: "Total Paid",
			target: "amount",
			options: ["amount", "total", "price", "cost"],
		},
		{
			id: 3,
			source: "Type",
			target: "category",
			options: ["category", "type", "tag"],
		},
	],
	invoice: [
		{
			id: 1,
			source: "Bill To",
			target: "customer_name",
			options: ["customer_name", "client", "recipient"],
		},
		{
			id: 2,
			source: "Amount Due",
			target: "total_amount",
			options: ["total_amount", "amount", "balance"],
		},
	],
};

const ImportMappingScreen = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [searchParams] = useSearchParams();
	const entityType = searchParams.get("type") || "customer";
	const file = location.state?.file;

	const [mappings, setMappings] = useState([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		const initialMappings = DEFAULT_MAPPINGS[entityType] || DEFAULT_MAPPINGS.customer;
		setMappings(initialMappings);
	}, [entityType]);

	const handleMappingChange = (id, newTarget) => {
		setMappings(
			mappings.map((m) =>
				m.id === id ? { ...m, target: newTarget, uncertain: false } : m,
			),
		);
	};

	const handleStartImport = async () => {
		setLoading(true);
		try {
			if (!file) {
				throw new Error("No file selected for import.");
			}

			// Upload file first
			const { file_url } = await api.uploadFile(file);

			await api.importData({
				file_url: file_url,
				entity_type: entityType.toUpperCase(),
				mappings,
			});
			alert(
				`${entityType.charAt(0).toUpperCase() + entityType.slice(1)} import started successfully!`,
			);
			navigate("/data-management");
		} catch (error) {
			console.error("Import failed:", error);
			alert(`Failed to start import: ${error.message}`);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="bg-background-light dark:bg-background-dark h-full flex flex-col">
			<Header
				title={`${entityType.charAt(0).toUpperCase() + entityType.slice(1)} Mapping`}
				subtitle="Verify AI suggestions"
				icon="auto_awesome"
				onBack={() => navigate(-1)}
			/>

			<main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
				<div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-start gap-3">
					<span className="material-symbols-outlined text-primary">info</span>
					<p className="text-xs leading-relaxed text-gray-700 dark:text-gray-300">
						We've automatically mapped your CSV headers to CRM fields. Review
						the connections below before proceeding.
					</p>
				</div>

				<div className="space-y-3">
					<div className="flex items-center justify-between px-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
						<span>Your Header</span>
						<span>Mapped Field</span>
					</div>

					<div className="space-y-2">
						{mappings.map((mapping) => (
							<div
								key={mapping.id}
								className={`bg-white dark:bg-surface-dark border p-3 flex items-center justify-between shadow-soft rounded-xl ${
									mapping.uncertain
										? "border-amber-400 border-l-4"
										: "border-gray-200 dark:border-gray-800"
								}`}
							>
								<div className="flex flex-col">
									<span
										className={`text-xs font-bold mb-0.5 ${mapping.uncertain ? "text-amber-500 text-opacity-80" : "text-gray-500"}`}
									>
										{mapping.uncertain ? "Uncertain Match" : "CSV Column"}
									</span>
									<span className="text-sm font-semibold">
										{mapping.source}
									</span>
								</div>
								<span className="material-symbols-outlined text-gray-300">
									trending_flat
								</span>
								<div className="w-1/2">
									<select
										className={`w-full border-none rounded-lg text-sm font-medium focus:ring-1 py-2 px-3 ${
											mapping.uncertain
												? "bg-amber-50 dark:bg-amber-900/20 focus:ring-amber-400"
												: "bg-gray-50 dark:bg-gray-800 focus:ring-primary"
										}`}
										value={mapping.target}
										onChange={(e) =>
											handleMappingChange(mapping.id, e.target.value)
										}
									>
										{mapping.options.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="bg-gray-100 dark:bg-gray-800/50 rounded-2xl p-4">
					<div className="flex items-center gap-2 mb-2 text-amber-600 dark:text-amber-500">
						<span className="material-symbols-outlined text-lg">warning</span>
						<span className="text-xs font-bold uppercase tracking-wider">
							Atomic Import Policy
						</span>
					</div>
					<p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
						This import is <strong>atomic</strong>. If a single row fails
						validation (e.g. invalid email format), the entire batch of 142
						records will be rolled back to ensure data integrity.
					</p>
				</div>
			</main>

			<div className="bg-white/95 dark:bg-surface-dark/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 p-6 safe-bottom">
				<div className="flex flex-col gap-3">
					<button
						onClick={handleStartImport}
						disabled={loading}
						className={`w-full text-white font-bold py-4 rounded-2xl shadow-glow transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
							loading ? "bg-gray-400 cursor-not-allowed" : "bg-primary hover:bg-primary-dark"
						}`}
					>
						{loading ? (
							<div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
						) : (
							<span className="material-symbols-outlined">upload_file</span>
						)}
						{loading ? "Processing..." : "Start Atomic Import"}
					</button>
					<button
						onClick={() => navigate(-1)}
						className="w-full bg-transparent text-gray-500 dark:text-gray-400 font-semibold py-2 text-sm hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
					>
						Cancel & Upload Different File
					</button>
				</div>
			</div>
		</div>
	);
};

export default ImportMappingScreen;
