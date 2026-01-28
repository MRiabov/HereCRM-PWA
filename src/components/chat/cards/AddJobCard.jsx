import React from 'react';
import EditableField from '../EditableField';
import AddressAutocomplete from '../../AddressAutocomplete';

const AddJobCard = ({ tool = 'AddJobTool', data, onExecute, isExecuted = false }) => {
 
    
    // Initialize line items from data or default to empty array
    // Ensure we handle the case where the LLM might give us single objects instead of arrays or other weirdness
    const initialLineItems = Array.isArray(data?.line_items) 
        ? data.line_items.map(item => ({
            description: item.description || "Service",
            quantity: parseFloat(item.quantity) || 1,
            unit_price: parseFloat(item.unit_price) || 0,
            total_price: (parseFloat(item.quantity) || 1) * (parseFloat(item.unit_price) || 0)
        }))
        : [];

    const [editableData, setEditableData] = React.useState({
        customerName: data?.customer_name || data?.customer_query || "Unknown Customer",
        service: data?.description || data?.service || "General Service",
        location: data?.location || "Address not specified",
        total: data?.price || data?.total || 0,
        lineItems: initialLineItems,
        // New fields
        scheduledStart: (() => {
            const val = data?.iso_time || data?.time;
            if (!val) return "";
            try {
                // If it is already in datetime-local format, return it
                if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(val)) return val;

                const d = new Date(val);
                if (isNaN(d.getTime())) return val; // Return original if parsing fails (fallback to text behavior if possible, but type=datetime-local forces format)

                // Convert to YYYY-MM-DDThh:mm for datetime-local
                const offset = d.getTimezoneOffset() * 60000;
                return (new Date(d.getTime() - offset)).toISOString().slice(0, 16);
            } catch (e) {
                return "";
            }
        })(),
        estimatedDuration: data?.estimated_duration || 60 // Use provided duration or default 60 minutes
    });

    const [isEditingLocation, setIsEditingLocation] = React.useState(false);

    const isLocationMissing = !editableData.location || 
                             editableData.location === "Address not specified" || 
                             editableData.location.trim() === "";

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: field === 'total' ? parseFloat(value) || 0 : value 
        }));
    };

    const handleLineItemChange = (index, field, value) => {
        setEditableData(prev => {
            const newItems = [...prev.lineItems];
            newItems[index] = { ...newItems[index], [field]: value };
            
            // Auto-calculate total for the line item if quantity or price changes
            if (field === 'quantity' || field === 'unit_price') {
                const qty = field === 'quantity' ? parseFloat(value) || 0 : newItems[index].quantity;
                const price = field === 'unit_price' ? parseFloat(value) || 0 : newItems[index].unit_price;
                newItems[index].total_price = qty * price;
            }
            
            // Calculate new total
            const newTotal = newItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

            return { ...prev, lineItems: newItems, total: newTotal };
        });
    };

    const addLineItem = () => {
        setEditableData(prev => {
            const newItems = [
                ...prev.lineItems, 
                { description: "New Item", quantity: 1, unit_price: 0, total_price: 0 }
            ];
            // Calculate new total (sum of existing + 0 for new item, or just sum of all)
            const newTotal = newItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

            return {
                ...prev,
                lineItems: newItems,
                total: newTotal
            };
        });
    };

    const removeLineItem = (index) => {
        setEditableData(prev => {
            const newItems = prev.lineItems.filter((_, i) => i !== index);

            // Only update total if there are still items left, matching original behavior
            // where clearing list didn't trigger the effect (length > 0 check)
            let newTotal = prev.total;
            if (newItems.length > 0) {
                newTotal = newItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
            }

            return {
                ...prev,
                lineItems: newItems,
                total: newTotal
            };
        });
    };

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">{isExecuted ? 'check_circle' : 'verified'}</span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">{isExecuted ? 'Job Confirmed' : 'New Job Draft'}</span>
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
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Customer</p>
                        <EditableField 
                            value={editableData.customerName} 
                            onChange={(val) => handleFieldChange('customerName', val)}
                            className="text-sm font-semibold text-slate-800 dark:text-white"
                        />
                    </div>
                </div>

                {/* Line Items Section */}
                {editableData.lineItems.length > 0 ? (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Line Items</p>
                             <button onClick={addLineItem} className="text-xs text-primary hover:text-blue-600 flex items-center gap-1">
                                <span className="material-icons-round text-[14px]">add</span> Add Item
                            </button>
                        </div>
                        <div className="space-y-2">
                            {editableData.lineItems.map((item, index) => (
                                <div key={index} className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                    <div className="flex items-start justify-between gap-2">
                                        <EditableField 
                                            value={item.description} 
                                            onChange={(val) => handleLineItemChange(index, 'description', val)}
                                            className="text-sm font-medium text-slate-800 dark:text-white flex-1"
                                        />
                                        <button onClick={() => removeLineItem(index)} className="text-slate-400 hover:text-red-500">
                                            <span className="material-icons-round text-[16px]">close</span>
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <span>Qty:</span>
                                            <EditableField 
                                                value={item.quantity} 
                                                onChange={(val) => handleLineItemChange(index, 'quantity', val)}
                                                type="number"
                                                className="w-12 font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded px-1"
                                            />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span>Price:</span>
                                            <span className="font-medium">$</span>
                                            <EditableField 
                                                value={item.unit_price} 
                                                onChange={(val) => handleLineItemChange(index, 'unit_price', val)}
                                                type="number"
                                                className="w-16 font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded px-1"
                                            />
                                        </div>
                                        <div className="ml-auto font-semibold text-slate-700 dark:text-slate-300">
                                            ${(item.quantity * item.unit_price).toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                            <span className="material-icons-round text-lg">build</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Service</p>
                                    <EditableField 
                                        value={editableData.service} 
                                        onChange={(val) => handleFieldChange('service', val)}
                                        className="text-sm font-medium text-slate-800 dark:text-white"
                                    />
                                </div>
                                <button onClick={addLineItem} className="text-xs text-primary hover:text-blue-600 mt-1">
                                    + Split into items
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">location_on</span>
                    </div>
                    <div className="flex-1">
                        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Location</p>
                        {isEditingLocation ? (
                            <AddressAutocomplete 
                                value={editableData.location === "Address not specified" ? "" : editableData.location}
                                onChange={(val) => handleFieldChange('location', val)}
                                onSelect={(val) => {
                                    // val is location.properties from GeoApify
                                    if (val && val.formatted) {
                                        handleFieldChange('location', val.formatted);
                                    }
                                    setIsEditingLocation(false);
                                }}
                                className="text-sm font-medium"
                                placeholder="Start typing address..."
                            />
                        ) : (
                            <div 
                                onClick={() => !isExecuted && setIsEditingLocation(true)}
                                className={`text-sm font-medium cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded p-1 transition-colors ${isLocationMissing ? 'text-red-500 italic' : 'text-slate-800 dark:text-white'}`}
                            >
                                {editableData.location}
                            </div>
                        )}
                        {isLocationMissing && !isExecuted && (
                            <p className="text-[10px] text-red-500 font-bold mt-1 flex items-center gap-1">
                                <span className="material-icons-round text-[14px]">error_outline</span>
                                Location is required to confirm job
                            </p>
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

                {/* Date & Time Section */}
                <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">
                        <span className="material-icons-round text-lg">event</span>
                    </div>
                    <div className="flex-1 flex gap-4">
                        <div className="flex-1">
                            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Start Time</p>
                            <EditableField 
                                value={editableData.scheduledStart} 
                                onChange={(val) => handleFieldChange('scheduledStart', val)}
                                type="datetime-local"
                                formatDisplay={(val) => {
                                    if (!val) return "Schedule Time...";
                                    try {
                                        const date = new Date(val);
                                        if (isNaN(date.getTime())) return val;
                                        return date.toLocaleString([], {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        });
                                    } catch (e) {
                                        return val;
                                    }
                                }}
                                placeholder="Schedule Time..."
                                className="text-sm font-medium text-slate-800 dark:text-white"
                            />
                        </div>
                        <div className="w-24">
                            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-0.5">Duration (m)</p>
                            <EditableField 
                                value={editableData.estimatedDuration} 
                                onChange={(val) => handleFieldChange('estimatedDuration', parseInt(val) || 60)}
                                type="number"
                                className="text-sm font-medium text-slate-800 dark:text-white"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="border-t border-slate-100 dark:border-slate-700/50 my-2"></div>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Total Estimate</span>
                    <div className="flex items-center gap-1">
                        <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                        <EditableField 
                            value={editableData.total} 
                            onChange={(val) => handleFieldChange('total', val)}
                            type="number"
                            // If we have line items, calculate total from them and disable manual edit if strict
                            // But usually best to allow override or make it read-only if line items exist
                            readOnly={editableData.lineItems.length > 0}
                            className={`text-xl font-bold text-slate-900 dark:text-white w-24 ${editableData.lineItems.length > 0 ? 'opacity-80' : ''}`}
                        />
                    </div>
                </div>
            </div>
            <div className="p-3 pt-0">
                <button 
                    disabled={isExecuted || isLocationMissing}
                    onClick={() => {
                        const payload = {
                            customer_name: editableData.customerName,
                            customer_query: tool === 'ScheduleJobTool' ? editableData.customerName : undefined,
                            description: editableData.service,
                            location: editableData.location,
                            price: editableData.total,
                            line_items: editableData.lineItems.length > 0 ? editableData.lineItems : undefined,
                            
                            // Map other fields if necessary, or just spread standard defaults
                            status: data?.status || (tool === 'ScheduleJobTool' ? 'scheduled' : 'pending'),
                            city: data?.city,
                            country: data?.country,
                            customer_phone: data?.customer_phone,
                            time: editableData.scheduledStart,
                            iso_time: null, // Let backend parse 'time' string
                            estimated_duration: editableData.estimatedDuration,
                            job_id: data?.job_id
                        };
                        onExecute(tool, payload);
                    }}
                    className={`w-full font-semibold py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 ${
                        isExecuted || isLocationMissing
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none' 
                        : 'bg-primary hover:bg-blue-600 text-white hover:shadow-lg active:scale-[0.98]'
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Confirmed</span>
                            <span className="material-icons-round text-lg">check_circle</span>
                        </>
                    ) : (
                        <>
                            <span>{tool === 'ScheduleJobTool' ? 'Confirm Schedule' : 'Confirm & Create Job'}</span>
                            <span className="material-icons-round text-lg">arrow_forward_ios</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddJobCard;
