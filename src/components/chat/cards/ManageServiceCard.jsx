import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const isDelete = tool === "DeleteServiceTool";
	const isEdit = tool === "EditServiceTool";
	const isAdd = tool === "AddServiceTool";

	const [editableData, setEditableData] = React.useState({
		name: data?.name || "",
		description: data?.description || "",
		default_price: data?.default_price || 0,
		estimated_duration: data?.estimated_duration || 60,
		service_id: data?.service_id || data?.id,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-emerald-500 text-sm bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-md">
						{isDelete ? "delete_outline" : "handyman"}
					</span>
					<span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">
						{isDelete
							? "Delete Service"
							: isEdit
								? "Edit Service"
								: "New Service"}
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{isDelete ? (
					<div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800/50">
						<p className="text-sm text-red-800 dark:text-red-200 font-medium">
							Are you sure you want to delete this service?
						</p>
						<p className="text-lg font-bold text-red-900 dark:text-red-100 mt-1">
							{editableData.name || "Unknown Service"}
						</p>
					</div>
				) : (
					<div className="space-y-3">
						<div>
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Service Name
							</p>
							<EditableField
								value={editableData.name}
								onChange={(val) => handleFieldChange("name", val)}
								placeholder="e.g. Window Cleaning"
								className="text-base font-bold text-slate-800 dark:text-white"
							/>
						</div>
						<div className="flex gap-4">
							<div className="flex-1">
								<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
									Price ($)
								</p>
								<EditableField
									value={editableData.default_price}
									onChange={(val) =>
										handleFieldChange("default_price", parseFloat(val) || 0)
									}
									type="number"
									placeholder="0.00"
									className="text-sm font-medium text-slate-800 dark:text-white"
								/>
							</div>
							<div className="flex-1">
								<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
									Duration (min)
								</p>
								<EditableField
									value={editableData.estimated_duration}
									onChange={(val) =>
										handleFieldChange("estimated_duration", parseInt(val) || 0)
									}
									type="number"
									placeholder="60"
									className="text-sm font-medium text-slate-800 dark:text-white"
								/>
							</div>
						</div>
						<div>
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Description
							</p>
							<EditableField
								value={editableData.description}
								onChange={(val) => handleFieldChange("description", val)}
								placeholder="Add details about what this service includes..."
								className="text-sm text-slate-600 dark:text-slate-300 italic"
							/>
						</div>
					</div>
				)}
			</div>
			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, editableData)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDelete
								? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
								: "bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>{isDelete ? "Deleted" : "Saved"}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>{isDelete ? "Confirm Delete" : "Save Service"}</span>
							<span className="material-icons-round text-lg">
								{isDelete ? "delete" : "save"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
