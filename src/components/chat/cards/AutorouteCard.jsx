import React, { useState } from 'react';
import EditableField from '../EditableField';

const AutorouteCard = ({ data, onExecute }) => {
    const [editableData, setEditableData] = useState({
        miles: data?.miles || 42,
        timeSaved: data?.timeSaved || "1.5",
        jobsCount: data?.jobsCount || 8
    });

    const handleFieldChange = (field, value) => {
        setEditableData(prev => ({ 
            ...prev, 
            [field]: (field === 'miles' || field === 'jobsCount') ? parseInt(value) || 0 : value 
        }));
    };

    return (
        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl shadow-soft border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary">magic_button</span>
                    <span className="font-bold text-sm">Route Optimization Preview</span>
                </div>
                <span className="text-[10px] font-bold text-primary bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded uppercase">Optimized</span>
            </div>
            <div className="relative w-full h-48 bg-gray-100 dark:bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 opacity-40 dark:opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 40h400M0 80h400M0 120h400M0 160h400M40 0v200M120 0v200M200 0v200M280 0v200M360 0v200" fill="none" stroke="currentColor" strokeWidth="1"></path>
                    </svg>
                </div>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
                    <path d="M80 60 L140 40 L220 90 L300 70 L260 140 L120 160" fill="none" stroke="#0066FF" strokeDasharray="8 4" strokeLinecap="round" strokeWidth="3"></path>
                </svg>
                {/* Pins */}
                {[
                    { l: 75, t: 50, n: 1 },
                    { l: 135, t: 30, n: 2 },
                    { l: 215, t: 80, n: 3 },
                    { l: 295, t: 60, n: 4 },
                    { l: 255, t: 130, n: 5 },
                    { l: 115, t: 150, n: 6 }
                ].map((p, i) => (
                    <div 
                        key={i}
                        className="absolute w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center shadow-md transform -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${p.l}px`, top: `${p.t}px` }}
                    >
                        {p.n}
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-t-[4px] border-t-primary border-x-[3px] border-x-transparent"></div>
                    </div>
                ))}
            </div>
            <div className="p-4 grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-tight">Total Miles</span>
                    <div className="flex items-center gap-1">
                        <span className="material-icons-round text-sm text-gray-400">distance</span>
                        <div className="flex items-baseline gap-1">
                            <EditableField 
                                value={editableData.miles}
                                onChange={(val) => handleFieldChange('miles', val)}
                                type="number"
                                className="text-lg font-bold w-16"
                            />
                            <span className="text-xs font-normal text-gray-400">mi</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold tracking-tight">Time Saved</span>
                    <div className="flex items-center gap-1">
                        <span className="material-icons-round text-sm text-green-500">timer</span>
                        <div className="flex items-baseline gap-1">
                            <EditableField 
                                value={editableData.timeSaved}
                                onChange={(val) => handleFieldChange('timeSaved', val)}
                                className="text-lg font-bold text-green-500 w-16"
                            />
                            <span className="text-xs font-normal text-green-500">hrs</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="px-4 pb-4 flex flex-col gap-2">
                <button 
                    onClick={() => onExecute && onExecute('ApplyAutorouteTool', editableData)}
                    className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md"
                >
                    <span className="material-icons-round text-sm">check_circle</span>
                    Apply to Schedule (<EditableField 
                        value={editableData.jobsCount}
                        onChange={(val) => handleFieldChange('jobsCount', val)}
                        type="number"
                        className="inline-block w-8 text-center"
                    /> jobs)
                </button>
                <button 
                    onClick={() => onExecute && onExecute('UndoTool', { tool: 'AutorouteTool', data })}
                    className="w-full bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 dark:border-gray-700 active:scale-[0.98] transition-all"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default AutorouteCard;
