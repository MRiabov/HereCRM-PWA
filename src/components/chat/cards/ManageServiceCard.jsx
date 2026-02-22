import React, { useState } from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [editableData, setEditableData] = useState({
		name: data?.name || "",
		description: data?.description || "",
		default_price: data?.default_price || 0,
		estimated_duration: data?.estimated_duration || 60,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const isDelete = tool === "DeleteServiceTool";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						build
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isDelete ? "Delete Service" : "Manage Service"}
					</span>
				</div>
				{isExecuted && (
					<span className="text-xs font-bold text-green-500 flex items-center gap-1">
						Done <span className="material-icons-round text-[14px]">check</span>
					</span>
				)}
			</div>

			<div className="p-4 space-y-4">
				{isDelete ? (
					<div className="flex flex-col items-center text-center space-y-2">
						<span className="material-icons-round text-4xl text-red-500">
							warning
						</span>
						<p className="text-sm text-slate-700 dark:text-slate-300">
							Are you sure you want to delete the service:
						</p>
						<p className="font-bold text-lg text-slate-900 dark:text-white">
							{data?.name || "Unknown Service"}
						</p>
					</div>
				) : (
					<>
						<div>
							<span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
								Service Name
							</span>
							<EditableField
								value={editableData.name}
								onChange={(val) => handleFieldChange("name", val)}
								readOnly={isExecuted}
								className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
							/>
						</div>
						<div>
							<span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
								Description
							</span>
							<EditableField
								value={editableData.description}
								onChange={(val) => handleFieldChange("description", val)}
								readOnly={isExecuted}
								className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
							/>
						</div>
						<div className="flex gap-4">
							<div className="flex-1">
								<span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
									Price ($)
								</span>
								<EditableField
									value={editableData.default_price}
									type="number"
									onChange={(val) =>
										handleFieldChange("default_price", parseFloat(val) || 0)
									}
									readOnly={isExecuted}
									className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
								/>
							</div>
							<div className="flex-1">
								<span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
									Duration (min)
								</span>
								<EditableField
									value={editableData.estimated_duration}
									type="number"
									onChange={(val) =>
										handleFieldChange(
											"estimated_duration",
											parseInt(val) || 60,
										)
									}
									readOnly={isExecuted}
									className="text-sm font-medium text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-800/50 p-2 rounded border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
								/>
							</div>
						</div>
					</>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() =>
						onExecute(
							tool,
							isDelete ? { id: data.id } : { ...data, ...editableData },
						)
					}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDelete
								? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
								: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>{isDelete ? "Deleted" : "Saved"}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>
								{isDelete
									? "Confirm Delete"
									: tool === "AddServiceTool"
										? "Create Service"
										: "Update Service"}
							</span>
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
