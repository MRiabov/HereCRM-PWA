import React, { useState, useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';

const QuickScheduleBottomSheet = ({ job, onClose, onConfirm }) => {
    const { employees, isSingleUserBusiness } = useSettings();
    const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().split('T')[0]);
    const [scheduledTime, setScheduledTime] = useState(() => {
        const now = new Date();
        const mins = now.getMinutes();
        const roundedMins = Math.round(mins / 30) * 30;
        now.setMinutes(roundedMins);
        return now.toTimeString().substring(0, 5);
    });
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isSingleUserBusiness && employees.length === 1 && !selectedEmployeeId) {
            setSelectedEmployeeId(employees[0].id);
        }
    }, [isSingleUserBusiness, employees, selectedEmployeeId]);

    if (!job) return null;

    const handleConfirm = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            await onConfirm({
                jobId: job.id,
                scheduledAt: `${scheduledDate}T${scheduledTime}:00`,
                employeeId: selectedEmployeeId ? parseInt(selectedEmployeeId) : null
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity animate-in fade-in duration-300 pointer-events-auto" 
                onClick={onClose} 
            />
            
            {/* Sheet */}
            <div className="relative bg-white dark:bg-surface-dark rounded-t-[32px] p-6 shadow-2xl animate-slide-up h-[45%] flex flex-col pointer-events-auto z-[101]">
                {/* Drag handle decoration */}
                <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6 shrink-0" />
                
                <div className="flex-1 overflow-y-auto no-scrollbar">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
                                {job.description || 'Job'}
                            </h3>
                            <div className="flex items-center gap-1.5 text-gray-500">
                                <span className="material-symbols-outlined text-sm">person</span>
                                <span className="text-sm font-medium">{job.customer?.name || 'No customer'}</span>
                            </div>
                        </div>
                        <button 
                            onClick={onClose}
                            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider ml-1">Schedule Date</label>
                                <input 
                                    type="date" 
                                    value={scheduledDate}
                                    onChange={(e) => setScheduledDate(e.target.value)}
                                    className="form-input pointer-events-auto relative z-10"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider ml-1">Start Time</label>
                                <input 
                                    type="time" 
                                    value={scheduledTime}
                                    onChange={(e) => setScheduledTime(e.target.value)}
                                    className="form-input pointer-events-auto relative z-10"
                                />
                            </div>
                        </div>

                        {!isSingleUserBusiness && employees && employees.length > 1 && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider ml-1">Assign Technician</label>
                                <select 
                                    value={selectedEmployeeId}
                                    onChange={(e) => setSelectedEmployeeId(e.target.value)}
                                    className="form-input pointer-events-auto relative z-10 cursor-pointer"
                                >
                                    <option value="">Select Technician</option>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.name || emp.email}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>
                </div>

                <div className="pt-6 mt-auto">
                    <button 
                        onClick={handleConfirm}
                        disabled={isSubmitting}
                        className="form-button-primary shadow-primary/20 pointer-events-auto"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Scheduling...</span>
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined text-xl">event_available</span>
                                <span>Confirm Schedule</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuickScheduleBottomSheet;
