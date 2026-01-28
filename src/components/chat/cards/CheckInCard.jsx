import React from 'react';
import EditableField from '../EditableField';

const CheckInCard = ({ tool = 'CheckInTool', data, onExecute, isExecuted = false }) => {
    const [note, setNote] = React.useState(data?.note || '');
    
    // Default time to "now" if not provided, for the "Started at" display
    const checkInTime = data?.timestamp 
        ? new Date(data.timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        : new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

    return (
        <div className="flex flex-col items-start space-y-3 w-full mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="w-full bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="bg-green-50 dark:bg-green-900/10 p-4 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Shift Started</h3>
                            <p className="text-[11px] font-medium text-green-600 dark:text-green-400">Started at {checkInTime}</p>
                        </div>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-md flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-green-600 dark:text-green-400" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                        <span className="text-[10px] font-bold text-green-700 dark:text-green-400 uppercase">Verified</span>
                    </div>
                </div>
                
                <div className="p-5 space-y-5">
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Morning Note</label>
                        <div className="relative">
                           <EditableField
                                value={note}
                                onChange={setNote}
                                placeholder="Add optional note about your morning..."
                                className="w-full bg-gray-50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 rounded-xl text-sm focus:ring-primary focus:border-primary py-3 px-4 placeholder:text-gray-400"
                                disabled={isExecuted}
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <button 
                            onClick={() => onExecute('ShowScheduleTool', {})}
                            className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-xl text-sm font-bold active:scale-[0.98] transition-all shadow-md hover:bg-primary-dark"
                        >
                            <span className="material-symbols-outlined text-lg">calendar_today</span>
                            View Daily Schedule
                        </button>
                    </div>

                    {!isExecuted && (
                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <button
                                onClick={() => onExecute(tool, { note })}
                                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 active:bg-gray-200 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
                            >
                                <span className="material-symbols-outlined text-base">save</span>
                                Save
                            </button>
                            <button
                                onClick={() => onExecute('UndoTool', { tool, data })}
                                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 active:bg-gray-200 transition-colors hover:bg-gray-200 dark:hover:bg-gray-700"
                            >
                                <span className="material-symbols-outlined text-base">undo</span>
                                Undo
                            </button>
                        </div>
                    )}
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800/50 p-3 px-4 flex justify-between items-center border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-gray-400 text-sm">location_on</span>
                        <span className="text-[11px] text-gray-500 font-medium">Headquarters Zone</span>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400">ID: {data?.employeeId || '4892-SH'}</span>
                </div>
            </div>
        </div>
    );
};

export default CheckInCard;
