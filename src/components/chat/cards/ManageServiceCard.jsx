import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [editableData, setEditableData] = React.useState({
		name: data?.name || data?.service_name || "",
		description: data?.description || "",
		price: data?.price || 0,
		duration: data?.duration || data?.estimated_duration || 60,
		serviceId: data?.id || data?.service_id,
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]:
				field === "price" || field === "duration" ? parseFloat(value) || 0 : value,
		}));
	};

	const isDelete = tool === "DeleteServiceTool";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span
						className={`material-icons-round text-sm p-1 rounded-md ${isDelete ? "bg-red-100 text-red-600 dark:bg-red-900/30" : "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30"}`}
					>
						{isExecuted
							? "check_circle"
							: isDelete
								? "delete"
								: "build"}
					</span>
					<span
						className={`text-xs font-bold tracking-wide uppercase ${isDelete ? "text-red-600" : "text-emerald-600"}`}
					>
						{isExecuted
							? isDelete
								? "Service Deleted"
								: "Service Saved"
							: isDelete
								? "Delete Service"
								: tool === "AddServiceTool"
									? "New Service Draft"
									: "Edit Service"}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}
			>
				{isDelete ? (
					<div className="flex items-start gap-3">
						<div className="mt-0.5 p-1.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500">
							<span className="material-icons-round text-lg">warning</span>
						</div>
						<div className="flex-1">
							<p className="text-sm text-slate-700 dark:text-slate-300">
								Are you sure you want to delete the service{" "}
								<span className="font-bold">{editableData.name}</span>?
							</p>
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
									placeholder="Service Name"
								/>
							</div>
						</div>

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
									placeholder="Service Description"
								/>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex items-start gap-3 flex-1">
								<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
									<span className="material-icons-round text-lg">attach_money</span>
								</div>
								<div className="flex-1">
									<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
										Price
									</p>
									<EditableField
										value={editableData.price}
										onChange={(val) => handleFieldChange("price", val)}
										type="number"
										className="text-sm font-medium text-slate-800 dark:text-white"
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
										value={editableData.duration}
										onChange={(val) => handleFieldChange("duration", val)}
										type="number"
										className="text-sm font-medium text-slate-800 dark:text-white"
									/>
								</div>
							</div>
						</div>
					</>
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
								: "bg-primary hover:bg-emerald-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<>
							<span>{isDelete ? "Deleted" : "Confirmed"}</span>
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
								{isDelete ? "delete_forever" : "check"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
