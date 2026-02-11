import React, { useState } from "react";
import EditableField from "../EditableField";

const ManageServiceCard = ({ tool, data, onExecute, isExecuted = false }) => {
    const isDelete = tool === "DeleteServiceTool";
    const isAdd = tool === "AddServiceTool";
    const isEdit = tool === "EditServiceTool";

    const [editableData, setEditableData] = useState({
        ...data,
        // Ensure defaults
        name: data?.name || "",
        description: data?.description || "",
        default_price: data?.default_price || data?.price || 0,
        estimated_duration: data?.estimated_duration || data?.duration || 0,
    });

    const handleFieldChange = (field, value) => {
        setEditableData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const getTitle = () => {
        if (isAdd) return isExecuted ? "Service Added" : "Add New Service";
        if (isEdit) return isExecuted ? "Service Updated" : "Edit Service";
        if (isDelete) return isExecuted ? "Service Deleted" : "Delete Service";
        return "Manage Service";
    };

    const getIcon = () => {
        if (isExecuted) return "check_circle";
        if (isAdd) return "add_circle";
        if (isEdit) return "edit";
        if (isDelete) return "delete";
        return "settings";
    };

    const colorClass = isDelete ? "text-red-600" : "text-primary";
    const bgClass = isDelete ? "bg-red-50 dark:bg-red-900/20" : "bg-blue-50 dark:bg-blue-900/20";
    const btnClass = isDelete
        ? "bg-red-600 hover:bg-red-700 text-white"
        : "bg-primary hover:bg-primary-dark text-white";

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className={`px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center ${bgClass}`}>
                <div className="flex items-center gap-2">
                    <span className={`material-icons-round ${colorClass} text-xl`}>
                        {getIcon()}
                    </span>
                    <span className={`text-xs font-bold ${colorClass} tracking-wide uppercase`}>
                        {getTitle()}
                    </span>
                </div>
            </div>

            <div className={`p-4 space-y-4 ${isExecuted ? "opacity-80 pointer-events-none" : ""}`}>
                {isDelete ? (
                    <div className="text-center p-4">
                        <p className="text-gray-700 dark:text-gray-300 font-medium">
                            Are you sure you want to delete the service:
                        </p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">
                            {data.name || "Unknown Service"}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Service Name</label>
                            <EditableField
                                value={editableData.name}
                                onChange={(val) => handleFieldChange("name", val)}
                                className="font-bold text-gray-900 dark:text-white"
                                placeholder="e.g. Standard Cleaning"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Price ($)</label>
                                <EditableField
                                    value={editableData.default_price}
                                    onChange={(val) => handleFieldChange("default_price", parseFloat(val) || 0)}
                                    type="number"
                                    className="font-medium text-gray-900 dark:text-white"
                                    placeholder="0.00"
                                    formatDisplay={(val) => `$${Number(val).toFixed(2)}`}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Duration (min)</label>
                                <EditableField
                                    value={editableData.estimated_duration}
                                    onChange={(val) => handleFieldChange("estimated_duration", parseInt(val) || 0)}
                                    type="number"
                                    className="font-medium text-gray-900 dark:text-white"
                                    placeholder="0"
                                    formatDisplay={(val) => `${val} min`}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Description</label>
                            <EditableField
                                value={editableData.description}
                                onChange={(val) => handleFieldChange("description", val)}
                                className="text-sm text-gray-600 dark:text-gray-400"
                                placeholder="Describe the service..."
                                multiline
                            />
                        </div>
                    </>
                )}
            </div>

            <div className="p-3 pt-0">
                <button
                    disabled={isExecuted}
                    onClick={() => onExecute(tool, isDelete ? data : editableData)}
                    className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                        isExecuted
                            ? "bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-default shadow-none"
                            : `${btnClass} hover:shadow-lg active:scale-[0.98]`
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>{isDelete ? "Deleted" : "Saved"}</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>{isDelete ? "Confirm Delete" : (isAdd ? "Create Service" : "Save Changes")}</span>
                            <span className="material-icons-round text-lg">{isDelete ? "delete" : "save"}</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default ManageServiceCard;
