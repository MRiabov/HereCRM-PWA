import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [serviceData, setServiceData] = React.useState({
		id: data?.id || "",
		name: data?.name || "",
		description: data?.description || "",
		price: data?.price || "",
		duration: data?.duration || "",
	});

	const isDelete = tool === "DeleteServiceTool";
	const isAdd = tool === "AddServiceTool";

	const handleFieldChange = (field, value) => {
		setServiceData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const getTitle = () => {
		if (isExecuted) {
			if (isDelete) return "Service Deleted";
			if (isAdd) return "Service Added";
			return "Service Updated";
		}
		if (isDelete) return "Delete Service";
		if (isAdd) return "Add New Service";
		return "Edit Service";
	};

	const getIcon = () => {
		if (isExecuted) return "check_circle";
		if (isDelete) return "delete";
		if (isAdd) return "add_circle";
		return "edit_square";
	};

	const getColor = () => {
		if (isExecuted) return "text-slate-500 bg-slate-100 dark:bg-slate-800";
		if (isDelete) return "text-red-600 bg-red-600 hover:bg-red-700";
		return "text-emerald-600 bg-emerald-600 hover:bg-emerald-700";
	};

	const getHeaderColor = () => {
		if (isDelete) return "text-red-600";
		return "text-emerald-600";
	};

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-emerald-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span
						className={`material-icons-round text-xl ${getHeaderColor()}`}
					>
						{getIcon()}
					</span>
					<span
						className={`text-xs font-bold tracking-wide uppercase ${getHeaderColor()}`}
					>
						{getTitle()}
					</span>
				</div>
			</div>

			<div
				className={`p-4 space-y-4 ${isExecuted || isDelete ? "opacity-80 pointer-events-none" : ""}`}
			>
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
							value={serviceData.description}
							onChange={(val) => handleFieldChange("description", val)}
							className="text-sm font-medium text-slate-800 dark:text-white"
							placeholder="Service Description"
						/>
					</div>
				</div>

				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">attach_money</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Price
						</p>
						<EditableField
							value={serviceData.price}
							onChange={(val) => handleFieldChange("price", val)}
							className="text-sm font-medium text-slate-800 dark:text-white"
							placeholder="0.00"
							type="number"
						/>
					</div>
				</div>

				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">schedule</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Duration (minutes)
						</p>
						<EditableField
							value={serviceData.duration}
							onChange={(val) => handleFieldChange("duration", val)}
							className="text-sm font-medium text-slate-800 dark:text-white"
							placeholder="60"
							type="number"
						/>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => onExecute(tool, serviceData)}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
						isExecuted
							? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none"
							: `${isDelete ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"} text-white hover:shadow-lg active:scale-[0.98]`
					}`}
				>
					{isExecuted ? (
						<>
							<span>{getTitle()}</span>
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
