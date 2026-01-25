import React, { useState } from 'react';
import EditableField from '../EditableField';

const ETASharingCard = ({ data, onExecute }) => {
    const [editableData, setEditableData] = useState({
        technicianName: data?.technicianName || "Dave Miller",
        jobId: data?.jobId || "204",
        etaMinutes: data?.etaMinutes || 14,
        arrivalAt: data?.arrivalAt || "3:12 PM",
        status: data?.status || "EN ROUTE"
    });

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: field === 'etaMinutes' ? parseInt(value) || 0 : value 
        }));
    };

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
            <div className="bg-primary/5 dark:bg-primary/10 p-4 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Active Trip</span>
                    <span className="text-[10px] font-bold text-white bg-green-500 px-2 py-0.5 rounded-full uppercase">{editableData.status}</span>
                </div>
                <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-gray-900 dark:text-white leading-tight">Technician:</span>
                        <EditableField 
                            value={editableData.technicianName}
                            onChange={(val) => handleFieldChange('technicianName', val)}
                            className="text-sm font-bold text-gray-900 dark:text-white leading-tight"
                        />
                    </div>
                    <div className="flex items-center gap-1">
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">Heading to Job #</p>
                        <EditableField 
                            value={editableData.jobId}
                            onChange={(val) => handleFieldChange('jobId', val)}
                            className="text-[11px] text-gray-500 dark:text-gray-400"
                        />
                    </div>
                </div>
            </div>
            <div className="p-4">
                <div className="flex items-end justify-between mb-4">
                    <div>
                        <p className="text-[9px] font-semibold text-gray-400 dark:text-gray-500 uppercase">Estimated Arrival</p>
                        <div className="flex items-baseline gap-1">
                            <EditableField 
                                value={editableData.etaMinutes}
                                onChange={(val) => handleFieldChange('etaMinutes', val)}
                                type="number"
                                className="text-3xl font-black text-gray-900 dark:text-white w-20"
                            />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">mins</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="material-symbols-outlined text-primary text-3xl">local_shipping</span>
                    </div>
                </div>
                <div className="mb-4">
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full relative overflow-hidden">
                        <div className="absolute left-0 top-0 h-full w-[65%] bg-primary rounded-full"></div>
                    </div>
                    <div className="flex justify-between mt-1 text-[9px] text-gray-400">
                        <span>Departed</span>
                        <div className="flex items-center gap-1">
                            <span className="font-bold">Arriving at</span>
                            <EditableField 
                                value={editableData.arrivalAt}
                                onChange={(val) => handleFieldChange('arrivalAt', val)}
                                className="font-bold"
                            />
                        </div>
                    </div>
                </div>
                <button 
                    onClick={() => onExecute && onExecute('ShareETATool', editableData)}
                    className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md"
                >
                    <span className="material-symbols-outlined text-lg">share</span> Share ETA with Customer
                </button>
            </div>
        </div>
    );
};

export default ETASharingCard;
