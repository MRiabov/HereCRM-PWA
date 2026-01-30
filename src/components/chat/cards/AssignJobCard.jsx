import React, { useState } from 'react';
import { useSettings } from '../../../context/SettingsContext';

const AssignJobCard = ({ tool = 'AssignJobTool', data, onExecute, isExecuted = false }) => {
    const { employees } = useSettings();
    const {
        job_id,
        customer_name = "Unknown Customer",
        service = "Service",
        address,
        current_employee_id
    } = data || {};

    const [selectedEmployeeId, setSelectedEmployeeId] = useState(current_employee_id || '');

    const handleAssign = () => {
        if (!selectedEmployeeId) return;

        onExecute(tool, {
            job_id,
            employee_id: selectedEmployeeId,
            ...data
        });
    };

    const selectedEmployee = employees.find(e => e.id.toString() === selectedEmployeeId.toString());

    return (
        <div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 mt-2">
            <div className="bg-gradient-to-r from-purple-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-purple-600 text-sm bg-purple-100 dark:bg-purple-900/30 p-1 rounded-md">
                        {isExecuted ? 'assignment_turned_in' : 'assignment_ind'}
                    </span>
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-wide uppercase">
                        {isExecuted ? 'Job Assigned' : 'Assign Job'}
                    </span>
                </div>
            </div>

            <div className="p-4 space-y-4">
                 <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Job Details</span>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mt-0.5">{customer_name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{service}</p>
                    {address && <p className="text-xs text-gray-500 mt-1">{address}</p>}
                </div>

                {!isExecuted ? (
                    <div className="space-y-3">
                         <div>
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">Select Technician</label>
                            <div className="relative">
                                <select
                                    value={selectedEmployeeId}
                                    onChange={(e) => setSelectedEmployeeId(e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-xl focus:ring-purple-500 focus:border-purple-500 block p-3 pr-8 appearance-none"
                                >
                                    <option value="" disabled>Select a technician...</option>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.name || emp.email}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                    <span className="material-icons-round text-gray-500">expand_more</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleAssign}
                            disabled={!selectedEmployeeId}
                            className={`w-full py-3 rounded-xl text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 ${
                                !selectedEmployeeId
                                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed shadow-none'
                                : 'bg-purple-600 hover:bg-purple-700 text-white hover:shadow-lg active:scale-[0.98]'
                            }`}
                        >
                            <span>Confirm Assignment</span>
                            <span className="material-icons-round text-lg">check</span>
                        </button>
                    </div>
                ) : (
                    <div className="w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border border-green-100 dark:border-green-900/30">
                        <span className="material-icons-round text-lg">check_circle</span>
                        <span>Assigned to {selectedEmployee?.name || 'Technician'}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssignJobCard;
