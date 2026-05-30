import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool = "AddServiceTool",
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [editableData, setEditableData] = React.useState({
		name: data?.name || data?.service_name || "New Service",
		description: data?.description || "Service Description",
		price: parseFloat(data?.price) || parseFloat(data?.unit_price) || 0,
		duration: parseInt(data?.duration) || parseInt(data?.estimated_duration) || 60,
		category: data?.category || "General",
	});

	const handleFieldChange = (field, value) => {
		setEditableData((prev) => ({
			...prev,
			[field]: field === "price" || field === "duration" ? parseFloat(value) || 0 : value,
		}));
	};

	const getTitle = () => {
		switch (tool) {
			case "AddServiceTool":
				return isExecuted ? "Service Added" : "Add New Service";
			case "EditServiceTool":
				return isExecuted ? "Service Updated" : "Edit Service";
			case "DeleteServiceTool":
				return isExecuted ? "Service Deleted" : "Delete Service";
			default:
				return "Manage Service";
		}
	};

	const getIcon = () => {
		if (isExecuted) return "check_circle";
		switch (tool) {
			case "AddServiceTool":
				return "add_circle";
			case "EditServiceTool":
				return "edit";
			case "DeleteServiceTool":
				return "delete";
			default:
				return "build";
		}
	};

	const getButtonText = () => {
		if (isExecuted) return "Confirmed";
		switch (tool) {
			case "AddServiceTool":
				return "Create Service";
			case "EditServiceTool":
				return "Update Service";
			case "DeleteServiceTool":
				return "Delete Service";
			default:
				return "Execute";
		}
	};

	const getButtonColor = () => {
		if (isExecuted) return "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none";
		if (tool === "DeleteServiceTool") return "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]";
		return "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className={`material-icons-round text-sm p-1 rounded-md ${tool === "DeleteServiceTool" ? "text-red-500 bg-red-100 dark:bg-red-900/30" : "text-primary bg-blue-100 dark:bg-blue-900/30"}`}>
						{getIcon()}
					</span>
					<span className={`text-xs font-bold tracking-wide uppercase ${tool === "DeleteServiceTool" ? "text-red-500" : "text-primary"}`}>
						{getTitle()}
					</span>
				</div>
			</div>

			<div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				{/* Service Name */}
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
							readOnly={tool === "DeleteServiceTool"}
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
							className="text-sm text-slate-600 dark:text-slate-300"
							readOnly={tool === "DeleteServiceTool"}
						/>
					</div>
				</div>

				{/* Price & Duration */}
				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">attach_money</span>
					</div>
					<div className="flex-1 flex gap-4">
						<div className="flex-1">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Price ($)
							</p>
							<EditableField
								value={editableData.price}
								onChange={(val) => handleFieldChange("price", val)}
								type="number"
								className="text-sm font-medium text-slate-800 dark:text-white"
								readOnly={tool === "DeleteServiceTool"}
							/>
						</div>
						<div className="w-24">
							<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
								Duration (m)
							</p>
							<EditableField
								value={editableData.duration}
								onChange={(val) => handleFieldChange("duration", val)}
								type="number"
								className="text-sm font-medium text-slate-800 dark:text-white"
								readOnly={tool === "DeleteServiceTool"}
							/>
						</div>
					</div>
				</div>

				{tool === "DeleteServiceTool" && (
					<div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-lg">
						<p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
							<span className="material-icons-round text-sm">warning</span>
							Are you sure you want to delete this service? This action cannot be undone.
						</p>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => {
						const payload = {
							...data,
							name: editableData.name,
							description: editableData.description,
							price: editableData.price,
							duration: editableData.duration,
							category: editableData.category,
						};
						onExecute(tool, payload);
					}}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${getButtonColor()}`}
				>
					{isExecuted ? (
						<>
							<span>{getButtonText()}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>{getButtonText()}</span>
							<span className="material-icons-round text-lg">
								{tool === "DeleteServiceTool" ? "delete_forever" : "arrow_forward_ios"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
