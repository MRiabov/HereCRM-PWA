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
		id: data?.id || "",
		name: data?.name || "",
		description: data?.description || "",
		price: data?.default_price || data?.price || 0,
		duration: data?.estimated_duration || data?.duration || 60,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	if (isDelete) {
		return (
			<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-red-200 dark:border-red-900/30 overflow-hidden transition-all duration-300 w-full mt-2">
				<div className="bg-red-50 dark:bg-red-900/20 px-4 py-3 border-b border-red-100 dark:border-red-900/30 flex justify-between items-center">
					<div className="flex items-center gap-2">
						<span className="material-icons-round text-red-600 dark:text-red-400 text-sm bg-white dark:bg-surface-dark p-1 rounded-md">
							delete_forever
						</span>
						<span className="text-xs font-bold text-red-600 dark:text-red-400 tracking-wide uppercase">
							Delete Service
						</span>
					</div>
				</div>
				<div className="p-4 space-y-3">
					<p className="text-sm text-slate-600 dark:text-slate-300">
						Are you sure you want to delete this service?
					</p>
					<div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
						<div className="text-sm font-bold text-slate-900 dark:text-white">
							{data?.name || "Unknown Service"}
						</div>
						{data?.description && (
							<div className="text-xs text-slate-500 mt-1">
								{data.description}
							</div>
						)}
					</div>
				</div>
				<div className="p-3 pt-0 flex gap-3">
					<button
						disabled={isExecuted}
						onClick={() => onExecute(tool, { id: data?.id, confirm: true })}
						className={`flex-1 font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
							isExecuted
								? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
								: "bg-red-600 hover:bg-red-700 text-white hover:shadow-lg active:scale-[0.98]"
						}`}
					>
						{isExecuted ? (
							<>
								<span>Deleted</span>
								<span className="material-icons-round text-lg">check_circle</span>
							</>
						) : (
							<>
								<span>Confirm Delete</span>
								<span className="material-icons-round text-lg">delete</span>
							</>
						)}
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
						{isAdd ? "add_circle" : "edit"}
					</span>
					<span className="text-xs font-bold text-primary tracking-wide uppercase">
						{isAdd ? "Create New Service" : "Edit Service"}
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
						<span className="material-icons-round text-xs">check</span>
						{isAdd ? "CREATED" : "UPDATED"}
					</span>
				)}
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{/* Name */}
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
							className="text-sm font-bold text-slate-800 dark:text-white"
							placeholder="e.g. Standard Cleaning"
						/>
					</div>
				</div>

				{/* Description */}
				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">description</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Description
						</p>
						<EditableField
							value={editableData.description}
							onChange={(val) => handleFieldChange("description", val)}
							className="text-sm font-medium text-slate-800 dark:text-white"
							placeholder="Details about the service..."
						/>
					</div>
				</div>

				{/* Price and Duration */}
				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">attach_money</span>
					</div>
					<div className="flex-1 flex gap-4">
						<div className="flex-1">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Default Price
							</p>
							<div className="flex items-center gap-1">
								<span className="text-slate-400 font-bold">$</span>
								<EditableField
									value={editableData.price}
									onChange={(val) =>
										handleFieldChange("price", parseFloat(val) || 0)
									}
									type="number"
									className="text-sm font-bold text-slate-800 dark:text-white"
									placeholder="0.00"
								/>
							</div>
						</div>
						<div className="flex-1 border-l border-slate-100 dark:border-slate-700 pl-4">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Duration (min)
							</p>
							<div className="flex items-center gap-1">
								<span className="material-icons-round text-slate-400 text-sm">
									schedule
								</span>
								<EditableField
									value={editableData.duration}
									onChange={(val) =>
										handleFieldChange("duration", parseInt(val) || 0)
									}
									type="number"
									className="text-sm font-bold text-slate-800 dark:text-white"
									placeholder="60"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted || !editableData.name}
					onClick={() =>
						onExecute(tool, {
							...editableData,
							default_price: editableData.price,
							estimated_duration: editableData.duration,
						})
					}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || !editableData.name
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: "bg-primary hover:bg-primary-dark text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>{isAdd ? "Service Created" : "Changes Saved"}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>{isAdd ? "Create Service" : "Save Changes"}</span>
							<span className="material-icons-round text-lg">save</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
