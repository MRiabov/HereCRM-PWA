import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [serviceData, setServiceData] = React.useState({
		service_id: data?.service_id || data?.id,
		name: data?.name || "",
		description: data?.description || "",
		default_price: data?.default_price || data?.price || 0,
		estimated_duration: data?.estimated_duration || data?.duration || 60,
	});

	// Update local state if data prop changes
	React.useEffect(() => {
		if (data) {
			setServiceData((prev) => ({
				...prev,
				service_id: data.service_id || data.id || prev.service_id,
				name: data.name || prev.name,
				description: data.description || prev.description,
				default_price: data.default_price !== undefined ? data.default_price : (data.price !== undefined ? data.price : prev.default_price),
				estimated_duration: data.estimated_duration !== undefined ? data.estimated_duration : (data.duration !== undefined ? data.duration : prev.estimated_duration),
			}));
		}
	}, [data]);

	const handleChange = (field, value) => {
		setServiceData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const isDelete = tool === "DeleteServiceTool";

	const getTitle = () => {
		if (isDelete) return "Delete Service";
		if (tool === "EditServiceTool") return "Edit Service";
		return "Add New Service";
	};

	const getIcon = () => {
		if (isDelete) return "delete_forever";
		if (tool === "EditServiceTool") return "edit";
		return "add_circle";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center bg-gradient-to-r ${
				isDelete
					? "from-red-50 to-white dark:from-red-900/20 dark:to-slate-800/50"
					: "from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800/50"
			}`}>
				<div className="flex items-center gap-2">
					<span className={`material-icons-round text-sm p-1 rounded-md ${
						isDelete
							? "text-red-500 bg-red-100 dark:bg-red-900/30"
							: "text-blue-500 bg-blue-100 dark:bg-blue-900/30"
					}`}>
						{getIcon()}
					</span>
					<span className={`text-xs font-bold tracking-wide uppercase ${
						isDelete ? "text-red-500" : "text-blue-500"
					}`}>
						{getTitle()}
					</span>
				</div>
				{isExecuted && (
					<span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
						<span className="material-icons-round text-[14px]">check</span>
						{isDelete ? "Deleted" : "Saved"}
					</span>
				)}
			</div>

			<div className={`p-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
				{isDelete ? (
					<div className="text-center py-4">
						<p className="text-slate-600 dark:text-slate-300 mb-2">
							Are you sure you want to delete this service?
						</p>
						<div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg border border-red-100 dark:border-red-900/30 inline-block">
							<p className="font-bold text-red-700 dark:text-red-400">
								{serviceData.name || `Service ID: ${serviceData.service_id}`}
							</p>
						</div>
					</div>
				) : (
					<div className="space-y-4">
						<div className="flex items-start gap-3">
							<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
								<span className="material-icons-round text-lg">label</span>
							</div>
							<div className="flex-1">
								<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
									Service Name
								</p>
								<EditableField
									value={serviceData.name}
									onChange={(val) => handleChange("name", val)}
									placeholder="Enter service name..."
									className="text-sm font-semibold text-slate-800 dark:text-white"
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
									value={serviceData.description}
									onChange={(val) => handleChange("description", val)}
									placeholder="Enter description..."
									className="text-sm text-slate-600 dark:text-slate-300"
								/>
							</div>
						</div>

						<div className="flex gap-4">
							<div className="flex-1 flex items-start gap-3">
								<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
									<span className="material-icons-round text-lg">attach_money</span>
								</div>
								<div>
									<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
										Price
									</p>
									<EditableField
										value={serviceData.default_price}
										onChange={(val) => handleChange("default_price", parseFloat(val) || 0)}
										type="number"
										className="text-sm font-medium text-slate-800 dark:text-white"
									/>
								</div>
							</div>
							<div className="flex-1 flex items-start gap-3">
								<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
									<span className="material-icons-round text-lg">schedule</span>
								</div>
								<div>
									<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
										Duration (min)
									</p>
									<EditableField
										value={serviceData.estimated_duration}
										onChange={(val) => handleChange("estimated_duration", parseInt(val) || 0)}
										type="number"
										className="text-sm font-medium text-slate-800 dark:text-white"
									/>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>

			<div className="p-3 pt-0">
				<button
					onClick={() => onExecute(tool, serviceData)}
					disabled={isExecuted || (!isDelete && !serviceData.name)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted || (!isDelete && !serviceData.name)
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: isDelete
								? "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]"
								: "bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]"
					}`}
				>
					{isExecuted ? (
						<span>{isDelete ? "Deleted" : "Saved"}</span>
					) : (
						<>
							<span>
								{isDelete
									? "Confirm Delete"
									: tool === "EditServiceTool"
										? "Update Service"
										: "Create Service"}
							</span>
							<span className="material-icons-round text-lg">
								{isDelete ? "delete" : "arrow_forward"}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
