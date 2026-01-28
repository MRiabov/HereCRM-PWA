import React, { useState } from 'react';
import EditableField from '../EditableField';
import AddressAutocomplete from '../../AddressAutocomplete';

const AddRequestCard = ({ tool = 'AddRequestTool', data, onExecute, isExecuted = false }) => {
    
    // Normalize data structure
    const initialCustomerName = data?.customer_name || data?.customer_details?.name || "Unknown Customer";
    const initialAddress = data?.location || data?.customer_details?.address || "";
    const initialPhone = data?.customer_phone || data?.customer_details?.phone || "";

    const initialLineItems = Array.isArray(data?.line_items) 
        ? data.line_items.map(item => ({
            description: item.description || "Service",
            quantity: parseFloat(item.quantity) || 1,
            unit_price: parseFloat(item.unit_price) || 0,
            total_price: (parseFloat(item.quantity) || 1) * (parseFloat(item.unit_price) || 0)
        }))
        : [];

    const [editableData, setEditableData] = useState({
        customerName: initialCustomerName,
        phone: initialPhone,
        description: data?.description || "",
        location: initialAddress,
        urgency: data?.urgency || 'Medium',
        expectedValue: data?.expected_value || 0,
        lineItems: initialLineItems
    });

    const [isEditingLocation, setIsEditingLocation] = useState(false);

    // Effect to recalculate total when line items change
    React.useEffect(() => {
        if (editableData.lineItems.length > 0) {
            const newTotal = editableData.lineItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
            setEditableData(prev => ({ ...prev, expectedValue: newTotal }));
        }
    }, [editableData.lineItems]);

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: value 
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
            
            return { ...prev, lineItems: newItems };
        });
    };

    const addLineItem = () => {
        setEditableData(prev => ({
            ...prev,
            lineItems: [
                ...prev.lineItems, 
                { description: "New Item", quantity: 1, unit_price: 0, total_price: 0 }
            ]
        }));
    };

    const removeLineItem = (index) => {
        setEditableData(prev => ({
            ...prev,
            lineItems: prev.lineItems.filter((_, i) => i !== index)
        }));
    };

    const handleUrgencyChange = (u) => {
        if (!isExecuted) {
            handleFieldChange('urgency', u);
        }
    };

    return (
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden transition-all duration-300 w-full mt-2">
            <div className={`bg-primary px-4 py-3 flex items-center justify-between`}>
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-white text-lg">add_task</span>
                    <h2 className="text-white font-bold text-sm">New Request</h2>
                </div>
                <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest">{isExecuted ? 'Creating...' : 'Draft'}</span>
            </div>
            
            <div className={`p-4 space-y-4 ${isExecuted ? 'opacity-80 pointer-events-none' : ''}`}>
                
                {/* Customer Section */}
                <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Customer</label>
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                            {editableData.customerName.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <EditableField 
                                value={editableData.customerName} 
                                onChange={(val) => handleFieldChange('customerName', val)}
                                className="text-sm font-semibold text-slate-800 dark:text-gray-200 block w-full truncate"
                            />
                            {editableData.phone && (
                                <div className="text-xs text-slate-500 truncate">{editableData.phone}</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Location Section */}
                <div>
                     <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Location</label>
                     {isEditingLocation ? (
                         <AddressAutocomplete 
                             value={editableData.location}
                             onChange={(val) => handleFieldChange('location', val)}
                             onSelect={(val) => {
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
                             className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800 text-sm font-medium cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-gray-300"
                         >
                             {editableData.location || <span className="text-slate-400 italic">No address specified</span>}
                         </div>
                     )}
                </div>

                {/* Description Section */}
                <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Problem Description</label>
                    <EditableField 
                        value={editableData.description} 
                        onChange={(val) => handleFieldChange('description', val)}
                        className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-lg text-sm p-3 min-h-[80px]"
                        multiline={true}
                        placeholder="Describe the job details..."
                    />
                </div>

                {/* Urgency Section */}
                <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Urgency</label>
                    <div className="flex gap-2">
                        {['Low', 'Medium', 'High'].map((u) => (
                            <button 
                                key={u}
                                onClick={() => handleUrgencyChange(u)}
                                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all text-center ${
                                    editableData.urgency === u
                                    ? u === 'High' ? 'bg-red-50 border-red-200 text-red-600 ring-2 ring-offset-1 ring-red-500' 
                                      : u === 'Medium' ? 'bg-orange-50 border-orange-200 text-orange-600 ring-2 ring-offset-1 ring-orange-500'
                                      : 'bg-gray-50 border-gray-200 text-gray-600 ring-2 ring-offset-1 ring-gray-500'
                                    : 'bg-white dark:bg-transparent border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                            >
                                {u}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Line Items Section */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Line Items</label>
                        <button onClick={addLineItem} className="text-[10px] font-bold text-primary hover:text-blue-600 flex items-center gap-1 uppercase tracking-wider">
                            <span className="material-icons-round text-[14px]">add</span> Add Item
                        </button>
                    </div>
                    <div className="space-y-2">
                        {editableData.lineItems.map((item, index) => (
                            <div key={index} className="flex flex-col gap-1 p-2 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                                <div className="flex items-start justify-between gap-2">
                                    <EditableField 
                                        value={item.description} 
                                        onChange={(val) => handleLineItemChange(index, 'description', val)}
                                        className="text-xs font-medium text-slate-800 dark:text-gray-200 flex-1"
                                    />
                                    <button onClick={() => removeLineItem(index)} className="text-slate-400 hover:text-red-500">
                                        <span className="material-icons-round text-[14px]">close</span>
                                    </button>
                                </div>
                                <div className="flex items-center gap-3 text-[10px] text-slate-500">
                                    <div className="flex items-center gap-1">
                                        <span>Qty:</span>
                                        <EditableField 
                                            value={item.quantity} 
                                            onChange={(val) => handleLineItemChange(index, 'quantity', val)}
                                            type="number"
                                            className="w-10 font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1"
                                        />
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span>Price:</span>
                                        <span className="font-medium">$</span>
                                        <EditableField 
                                            value={item.unit_price} 
                                            onChange={(val) => handleLineItemChange(index, 'unit_price', val)}
                                            type="number"
                                            className="w-14 font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1"
                                        />
                                    </div>
                                    <div className="ml-auto font-bold text-slate-700 dark:text-gray-300">
                                        ${(item.quantity * item.unit_price).toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Expected Value */}
                <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Est. Value</label>
                    <div className="relative">
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                        <EditableField 
                            value={editableData.expectedValue} 
                            onChange={(val) => handleFieldChange('expectedValue', val)}
                            type="number"
                            readOnly={editableData.lineItems.length > 0}
                            className={`w-full pl-5 pr-2 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-lg text-sm font-bold ${editableData.lineItems.length > 0 ? 'text-primary' : ''}`}
                            placeholder="0.00"
                        />
                    </div>
                </div>

            </div>

            <div className="p-4 pt-0">
                <button 
                    disabled={isExecuted}
                    onClick={() => {
                        const payload = {
                            description: editableData.description,
                            customer_name: editableData.customerName,
                            customer_phone: editableData.phone,
                            location: editableData.location,
                            urgency: editableData.urgency,
                            expected_value: parseFloat(editableData.expectedValue) || 0,
                            items: editableData.lineItems.map(item => ({
                                description: item.description,
                                quantity: parseFloat(item.quantity) || 0,
                                unit_price: parseFloat(item.unit_price) || 0
                            })),
                            customer_details: {
                                name: editableData.customerName,
                                phone: editableData.phone,
                                address: editableData.location
                            },
                            // Pass time if available in data, usually "anytime" from tool default
                            time: data?.time || "anytime"
                        };
                        onExecute(tool, payload);
                    }}
                    className={`w-full font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-[0.98] ${
                        isExecuted 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-default shadow-none' 
                        : 'bg-primary hover:bg-primary-dark text-white'
                    }`}
                >
                    {isExecuted ? (
                        <>
                            <span>Request Created</span>
                            <span className="material-icons-round text-sm">check</span>
                        </>
                    ) : (
                        <>
                            <span>Create Request</span>
                            <span className="material-icons-round text-sm">send</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default AddRequestCard;