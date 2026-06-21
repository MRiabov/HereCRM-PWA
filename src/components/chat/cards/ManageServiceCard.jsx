import React from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
	const isDelete = tool === "DeleteServiceTool";

    // Initial state setup
    const initialService = {
        name: data?.name || "",
        price: data?.price || data?.default_price || 0,
        description: data?.description || "",
        id: data?.id || data?.service_id,
    };

	const [service, setService] = React.useState(initialService);

	const handleChange = (field, value) => {
		setService((prev) => ({
			...prev,
			[field]: field === "price" ? parseFloat(value) || 0 : value,
		}));
	};

	const handleExecute = () => {
        // Prepare payload based on tool
        const payload = { ...service };
        if (isDelete) {
            // For delete, we might just need the ID or name depending on backend
            // But passing the whole object is usually safe
        }
		onExecute(tool, payload);
	};

    const getActionLabel = () => {
        if (isExecuted) {
            if (isDelete) return "Service Deleted";
            if (tool === "EditServiceTool") return "Service Updated";
            return "Service Added";
        }
        if (isDelete) return "Confirm Delete";
        if (tool === "EditServiceTool") return "Update Service";
        return "Add Service";
    };

    const getIcon = () => {
        if (isDelete) return "delete";
        if (tool === "EditServiceTool") return "edit";
        return "add_circle";
    };

    const getColorClass = () => {
        if (isDelete) return "text-red-500 bg-red-100 dark:bg-red-900/30";
        return "text-blue-500 bg-blue-100 dark:bg-blue-900/30";
    };

    const getButtonClass = () => {
        if (isExecuted) return "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none";
        if (isDelete) return "bg-red-500 hover:bg-red-600 text-white hover:shadow-lg active:scale-[0.98]";
        return "bg-blue-500 hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]";
    };

	return (
		<div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
			<div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
				<div className="flex items-center gap-2">
					<span className={`material-icons-round text-sm p-1 rounded-md ${getColorClass()}`}>
						{getIcon()}
					</span>
					<span className={`text-xs font-bold tracking-wide uppercase ${isDelete ? "text-red-500" : "text-blue-500"}`}>
						{tool.replace("Tool", "").replace(/([A-Z])/g, " $1").trim()}
					</span>
				</div>
			</div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                {isDelete ? (
                    <div className="text-center py-2">
                        <p className="text-slate-600 dark:text-slate-300 mb-2">
                            Are you sure you want to delete this service?
                        </p>
                        <div className="font-bold text-lg text-slate-800 dark:text-white">
                            {service.name || "Unnamed Service"}
                        </div>
                        {service.price > 0 && (
                             <div className="text-slate-500 dark:text-slate-400 text-sm">
                                ${service.price.toFixed(2)}
                             </div>
                        )}
                    </div>
                ) : (
                    <>
                        <div>
                            <label className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 block">
                                Service Name
                            </label>
                            <EditableField
                                value={service.name}
                                onChange={(val) => handleChange("name", val)}
                                placeholder="e.g., Gutter Cleaning"
                                className="text-sm font-semibold text-slate-800 dark:text-white"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="w-1/3">
                                <label className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 block">
                                    Price ($)
                                </label>
                                <EditableField
                                    value={service.price}
                                    onChange={(val) => handleChange("price", val)}
                                    type="number"
                                    placeholder="0.00"
                                    className="text-sm font-semibold text-slate-800 dark:text-white"
                                />
                            </div>
                             <div className="flex-1">
                                <label className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 block">
                                    Description
                                </label>
                                <EditableField
                                    value={service.description}
                                    onChange={(val) => handleChange("description", val)}
                                    placeholder="Service details..."
                                    className="text-sm text-slate-600 dark:text-slate-300"
                                />
                            </div>
                        </div>
                    </>
                )}
			</div>

			<div className="p-3 pt-0">
				<button
					disabled={isExecuted}
					onClick={handleExecute}
					className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${getButtonClass()}`}
				>
					{isExecuted ? (
						<>
							<span>{getActionLabel()}</span>
							<span className="material-icons-round text-lg">check_circle</span>
						</>
					) : (
						<>
							<span>{getActionLabel()}</span>
							<span className="material-icons-round text-lg">{isDelete ? "delete_forever" : "save"}</span>
						</>
					)}
				</button>
			</div>
		</div>
	);
};

export default ManageServiceCard;
