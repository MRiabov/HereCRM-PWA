import React, { useState } from "react";
import EditableField from "../EditableField";

const ServiceToolCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [editableData, setEditableData] = useState({
		name: data?.name || "",
		description: data?.description || "",
		default_price: parseFloat(data?.default_price) || 0,
		estimated_duration: parseInt(data?.estimated_duration) || 60,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]:
				field === "default_price"
					? parseFloat(value) || 0
					: field === "estimated_duration"
						? parseInt(value) || 0
						: value,
		}));
	};

	if (tool !== "AddServiceTool") {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="bg-gradient-to-r from-orange-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
					<div className="flex items-center gap-2">
						<span className="material-icons-round text-orange-500 text-sm bg-orange-100 dark:bg-orange-900/30 p-1 rounded-md">
							warning
						</span>
						<span className="text-xs font-bold text-orange-500 tracking-wide uppercase">
							Service Tool
						</span>
					</div>
				</div>
				<div className="p-4">
					<p className="text-sm text-slate-600 dark:text-slate-300">
						This action is not currently supported by the API.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-purple-500 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
						{isExecuted ? "check_circle" : "design_services"}
					</span>
					<span className="text-xs font-bold text-purple-500 tracking-wide uppercase">
						{isExecuted ? "Service Created" : "New Service"}
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				<div className="space-y-3">
					<div>
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Name
						</p>
						<EditableField
							value={editableData.name}
							onChange={(val) => handleFieldChange("name", val)}
							className="text-sm font-semibold text-slate-800 dark:text-white"
							placeholder="Service Name"
						/>
					</div>
					<div>
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Description
						</p>
						<EditableField
							value={editableData.description}
							onChange={(val) => handleFieldChange("description", val)}
							className="text-sm text-slate-600 dark:text-slate-300"
							placeholder="Service Description"
						/>
					</div>
					<div className="flex gap-4">
						<div className="flex-1">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Price ($)
							</p>
							<EditableField
								value={editableData.default_price}
								onChange={(val) => handleFieldChange("default_price", val)}
								type="number"
								className="text-sm font-medium text-slate-800 dark:text-white"
							/>
						</div>
						<div className="flex-1">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Duration (min)
							</p>
							<EditableField
								value={editableData.estimated_duration}
								onChange={(val) => handleFieldChange("estimated_duration", val)}
								type="number"
								className="text-sm font-medium text-slate-800 dark:text-white"
							/>
						</div>
					</div>
				</div>
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || !editableData.name}
					onClick={() => {
						onExecute(tool, editableData);
					}}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || !editableData.name
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-purple-500 hover:bg-purple-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>Created</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>Create Service</span>
							<span className="material-icons-round text-lg">add</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ServiceToolCard;
