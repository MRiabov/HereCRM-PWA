import React from "react";
import EditableField from "../EditableField";
import AddressAutocomplete from '../../AddressAutocomplete';

const EditCustomerCard = ({ tool = "EditCustomerTool", data, onExecute, isExecuted = false }) => {
    const [editableData, setEditableData] = React.useState({
        query: data?.query || "",
        name: data?.name || "",
        phone: data?.phone || "",
        location: data?.location || "",
        details: data?.details || ""
    });

    const [isEditingLocation, setIsEditingLocation] = React.useState(false);

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: value 
        }));
    };

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-amber-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber-600 text-xl">{isExecuted ? 'check_circle' : 'edit_square'}</span>
                    <span className="text-xs font-bold text-amber-600 tracking-wide uppercase">{isExecuted ? 'Changes Saved' : 'Edit Customer'}</span>
                </div>
            </div>
            
            <div className={`p-4 space-y-4 ${isExecuted ? 'opacity-80 pointer-events-none' : ''}`}>
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">person</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Name</p>
                        <EditableField 
                            value={editableData.name || editableData.query} 
                            onChange={(val) => handleFieldChange("name", val)}
                            className="text-sm font-semibold text-slate-800 dark:text-white"
                            placeholder="Customer Name"
                        />
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">call</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Phone</p>
                        <EditableField 
                            value={editableData.phone} 
                            onChange={(val) => handleFieldChange("phone", val)}
                            className="text-sm font-medium text-slate-800 dark:text-white"
                            placeholder="Phone Number"
                        />
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">location_on</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                        {isEditingLocation ? (
                            <AddressAutocomplete 
                                value={editableData.location}
                                onChange={(val) => handleFieldChange("location", val)}
                                onSelect={(val) => {
                                    if (val && val.formatted) {
                                        handleFieldChange("location", val.formatted);
                                    }
                                    setIsEditingLocation(false);
                                }}
                                className="text-sm font-medium"
                                placeholder="Start typing address..."
                            />
                        ) : (
                            <div 
                                onClick={() => !isExecuted && setIsEditingLocation(true)}
                                className="text-sm font-medium text-slate-800 dark:text-white cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded p-1 transition-colors"
                            >
                                {editableData.location || "Address / Location"}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">notes</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Details / Notes</p>
                        <EditableField 
                            value={editableData.details} 
                            onChange={(val) => handleFieldChange("details", val)}
                            className="text-sm font-medium text-slate-800 dark:text-white"
                            placeholder="Additional notes..."
                        />
                    </div>
                </div>
            </div>

            <div className="p-3 pt-0">
                <button 
                    disabled={isExecuted}
                    onClick={() => onExecute(tool, editableData)}
                    className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                        isExecuted 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none' 
                        : 'bg-amber-600 hover:bg-amber-700 text-white hover:shadow-lg active:scale-[0.98]'
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Changes Saved</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>Save Changes</span>
                            <span className="material-icons-round text-lg">save</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default EditCustomerCard;
