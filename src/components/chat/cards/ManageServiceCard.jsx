import { useState } from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const [editableData, setEditableData] = useState({
		name: data?.name || "",
		description: data?.description || "",
		price: data?.default_price || data?.price || 0,
		estimatedDuration: data?.estimated_duration || 60,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]:
				field === "price" || field === "estimatedDuration"
					? parseFloat(value) || 0
					: value,
		}));
	};

	const isDelete = tool === "DeleteServiceTool";
	const isEdit = tool === "EditServiceTool";
	const _isAdd = tool === "AddServiceTool";

	const getTitle = () => {
		if (isDelete) return "Delete Service";
		if (isEdit) return "Edit Service";
		return "Add New Service";
	};

	const getButtonText = () => {
		if (isExecuted) return "Confirmed";
		if (isDelete) return "Confirm Delete";
		if (isEdit) return "Save Changes";
		return "Create Service";
	};

	const getIcon = () => {
		if (isDelete) return "delete";
		if (isEdit) return "edit";
		return "add_circle";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-md">
						{getIcon()}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{getTitle()}
					</span>
				</div>
			</div>
			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{isDelete ? (
					<div className="text-sm text-slate-600 dark:text-slate-300">
						<p className="font-semibold mb-2">
							Are you sure you want to delete this service?
						</p>
						<div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-lg">
							<p className="font-bold text-red-700 dark:text-red-400">
								{data?.name || "Unknown Service"}
							</p>
							{data?.description && (
								<p className="text-xs text-red-600/80 dark:text-red-400/80 mt-1">
									{data.description}
								</p>
							)}
						</div>
					</div>
				) : (
					<>
						<div className="flex items-start gap-3">
							<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
								<span className="material-icons-round text-lg">label</span>
							</div>
							<div className="flex-1">
								<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
									Service Name
								</p>
								<EditableField
									value={editableData.name}
									onChange={(val) => handleFieldChange("name", val)}
									className="text-sm font-semibold text-slate-800 dark:text-white"
									placeholder="e.g., Weekly Mowing"
								/>
							</div>
						</div>

						<div className="flex items-start gap-3">
							<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
								<span className="material-icons-round text-lg">
									description
								</span>
							</div>
							<div className="flex-1">
								<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
									Description
								</p>
								<EditableField
									value={editableData.description}
									onChange={(val) => handleFieldChange("description", val)}
									className="text-sm text-slate-600 dark:text-slate-300"
									placeholder="Describe the service..."
								/>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex items-start gap-3 flex-1">
								<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
									<span className="material-icons-round text-lg">
										attach_money
									</span>
								</div>
								<div className="flex-1">
									<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
										Default Price
									</p>
									<EditableField
										value={editableData.price}
										onChange={(val) => handleFieldChange("price", val)}
										type="number"
										className="text-sm font-semibold text-slate-800 dark:text-white"
									/>
								</div>
							</div>
							<div className="flex items-start gap-3 flex-1">
								<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
									<span className="material-icons-round text-lg">schedule</span>
								</div>
								<div className="flex-1">
									<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
										Duration (min)
									</p>
									<EditableField
										value={editableData.estimatedDuration}
										onChange={(val) =>
											handleFieldChange("estimatedDuration", val)
										}
										type="number"
										className="text-sm font-semibold text-slate-800 dark:text-white"
									/>
								</div>
							</div>
						</div>
					</>
				)}
			</div>
			<div className="p-3 pt-0">
				<button
					type="button"
					disabled={isExecuted || (!isDelete && !editableData.name)}
					onClick={() => {
						const payload = isDelete
							? { id: data?.id }
							: {
									...editableData,
									id: data?.id, // include ID for updates
									default_price: editableData.price,
									estimated_duration: editableData.estimatedDuration,
								};
						onExecute(tool, payload);
					}}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || (!isDelete && !editableData.name)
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
							<span>{getButtonText()}</span>
							<span className="material-icons-round text-lg">
								{isDelete ? "delete_forever" : "save"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
