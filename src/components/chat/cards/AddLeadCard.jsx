import React from "react";
import EditableField from "../EditableField";
import AddressAutocomplete from '../../AddressAutocomplete';

const AddLeadCard = ({ tool = "AddLeadTool", data, onExecute, isExecuted = false }) => {
    const [editableData, setEditableData] = React.useState({
        name: data?.name || "",
        phone: data?.phone || "",
        street: data?.street || data?.location || "",
        city: data?.city || "",
        country: data?.country || "",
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
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">{isExecuted ? 'check_circle' : 'person_add'}</span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">{isExecuted ? 'Lead Saved' : 'New Lead Draft'}</span>
                </div>
                {!isExecuted && (
                    <button className="text-xs font-medium text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors flex items-center gap-1">
                        Edit <span className="material-icons-round text-[14px]">edit</span>
                    </button>
                )}
            </div>
            
            <div className={`p-4 space-y-4 ${isExecuted ? 'opacity-80 pointer-events-none' : ''}`}>
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">person</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Name</p>
                        <EditableField 
                            value={editableData.name} 
                            onChange={(val) => handleFieldChange("name", val)}
                            className="text-sm font-semibold text-slate-800 dark:text-white"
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
                                value={editableData.street}
                                onChange={(val) => handleFieldChange("street", val)}
                                onSelect={(val) => {
                                    if (val) {
                                        setEditableData(prev => ({
                                            ...prev,
                                            street: val.formatted || prev.street,
                                            city: val.city || prev.city,
                                            country: val.country || prev.country
                                        }));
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
                                {editableData.street || "Address / Location"}
                            </div>
                        )}
                        {editableData.city && !isEditingLocation && (
                            <div className="mt-1">
                                <EditableField 
                                    value={editableData.city} 
                                    onChange={(val) => handleFieldChange("city", val)}
                                    className="text-xs text-slate-500 dark:text-slate-400"
                                    placeholder="City"
                                />
                            </div>
                        )}
                        {(data?.latitude && data?.longitude) && (
                            <div className="mt-2 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                                <a 
                                    href={`https://www.google.com/maps?q=${data.latitude},${data.longitude}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="block relative group"
                                >
                                    <img 
                                        src={`https://static-maps.yandex.ru/1.x/?ll=${data.longitude},${data.latitude}&size=450,150&z=14&l=map&pt=${data.longitude},${data.latitude},pm2rdm`}
                                        alt="Location Map"
                                        className="w-full h-[100px] object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                        <span className="bg-white/90 dark:bg-slate-800/90 px-2 py-1 rounded text-[10px] font-bold text-slate-600 dark:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                                            VIEW ON GOOGLE MAPS
                                        </span>
                                    </div>
                                </a>
                            </div>
                        )}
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
                        : 'bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]'
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Lead Saved</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>Confirm & Save Lead</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddLeadCard;
