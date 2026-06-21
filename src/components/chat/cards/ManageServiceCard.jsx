import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({
	tool,
	data,
	onExecute,
	isExecuted = false,
}) => {
	const [editableData, setEditableData] = React.useState({
		name: data?.name || "New Service",
		description: data?.description || "",
		default_price: parseFloat(data?.default_price) || 0,
		estimated_duration: parseInt(data?.estimated_duration) || 60,
	});

	const isDelete = tool === "DeleteServiceTool";
	const isEdit = tool === "EditServiceTool";
	const isAdd = tool === "AddServiceTool";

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

	const executeLabel = isDelete
		? "Confirm Delete"
		: isEdit
			? "Save Changes"
			: "Create Service";

	const executeIcon = isDelete
		? "delete"
		: isEdit
			? "save"
			: "add_circle";

	const headerLabel = isDelete
		? "Delete Service"
		: isEdit
			? "Edit Service"
			: "New Service";

    const headerColor = isDelete ? "text-red-500" : "text-primary";
    const bgHeader = isDelete
        ? "from-red-50 to-white dark:from-red-900/20 dark:to-slate-800/50"
        : "from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50";
    const iconBg = isDelete ? "bg-red-100 dark:bg-red-900/30" : "bg-blue-100 dark:bg-blue-900/30";

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className={`bg-gradient-to-r ${bgHeader} px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center`}>
				<div className="flex items-center gap-2">
					<span className={`material-icons-round ${headerColor} text-sm ${iconBg} p-1 rounded-md`}>
						{isExecuted ? "check_circle" : "verified"}
					</span>
					<span className={`text-xs font-bold ${headerColor} tracking-wide uppercase`}>
						{isExecuted ? `${headerLabel} Confirmed` : headerLabel}
					</span>
				</div>
			</div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                {isDelete && (
                    <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg border border-red-100 dark:border-red-900/30 text-xs text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
                        <span className="material-icons-round text-sm">warning</span>
                        Are you sure you want to delete this service?
                    </div>
                )}

				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">category</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Service Name
						</p>
						<EditableField
							value={editableData.name}
							onChange={(val) => handleFieldChange("name", val)}
                            readOnly={isDelete}
							className={`text-sm font-semibold ${isDelete ? "text-slate-600 dark:text-slate-400" : "text-slate-800 dark:text-white"}`}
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
                            readOnly={isDelete}
							className="text-sm font-medium text-slate-600 dark:text-slate-300"
                            placeholder="No description provided"
						/>
					</div>
				</div>

				<div className="flex items-start gap-3">
					<div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
						<span className="material-icons-round text-lg">attach_money</span>
					</div>
					<div className="flex-1">
						<p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">
							Default Price
						</p>
                        <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">$</span>
                            <EditableField
                                value={editableData.default_price}
                                onChange={(val) => handleFieldChange("default_price", val)}
                                type="number"
                                readOnly={isDelete}
                                className="text-sm font-bold text-slate-900 dark:text-white w-24"
                            />
                        </div>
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
							value={editableData.estimated_duration}
							onChange={(val) => handleFieldChange("estimated_duration", val)}
                            type="number"
                            readOnly={isDelete}
							className="text-sm font-medium text-slate-800 dark:text-white w-24"
						/>
					</div>
				</div>
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={() => {
                        // Merge original data with edited data
						const payload = {
                            ...data,
							name: editableData.name,
							description: editableData.description,
							default_price: editableData.default_price,
							estimated_duration: editableData.estimated_duration,
						};
						onExecute(tool, payload);
					}}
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
							<span>Executed</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>{executeLabel}</span>
							<span className="material-icons-round text-lg">
								{executeIcon}
							</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
