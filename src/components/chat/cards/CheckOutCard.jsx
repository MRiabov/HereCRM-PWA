import React from 'react';

const CheckOutCard = ({ data, onExecute, isExecuted = false }) => {
    const {
        duration = "0h 0m",
        verified = true,
        jobs = [],
        end_time = new Date().toISOString()
    } = data || {};

    const [notes, setNotes] = React.useState('');

    const formattedTime = new Date(end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const formattedDate = new Date(end_time).toLocaleDateString([], { month: 'short', day: 'numeric' });

    const handleSubmit = () => {
        if (onExecute) {
            onExecute('CheckOutTool', { ...data, notes });
        }
    };

    return (
        <div className="w-full flex flex-col gap-4 mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* System Acknowledgment Bubble */}
            <div className="flex flex-col items-start space-y-2">
                <div className="chat-bubble-system bg-gray-100 dark:bg-surface-dark px-4 py-2.5 rounded-2xl max-w-[85%] border border-gray-200 dark:border-gray-800">
                    <p className="text-sm font-medium dark:text-gray-200">Understood. I've prepared your shift summary for today.</p>
                </div>

                {/* Main Card */}
                <div className="w-full max-w-[95%] bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden mt-2">
                    {/* Header */}
                    <div className="bg-primary p-5 text-white">
                        <div className="flex justify-between items-start">
                            <div>
                                <span className="text-[10px] font-bold opacity-80 uppercase tracking-widest">{isExecuted ? 'Shift Submitted' : 'Shift Ended'}</span>
                                <h3 className="text-2xl font-bold mt-0.5">Total: {duration}</h3>
                            </div>
                            {verified && (
                                <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/30">
                                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                                    <span className="text-[10px] font-bold">Location Verified</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-5">
                        {/* Jobs List */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800 pb-2">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Completed Work</span>
                                <span className="text-xs font-bold text-primary">{jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'} Total</span>
                            </div>
                            <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar">
                                {jobs.length > 0 ? (
                                    jobs.map((job, idx) => (
                                        <div key={job.id || idx} className="flex items-start gap-3">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
                                            <div className="flex-1">
                                                <div className="flex justify-between">
                                                    <p className="text-sm font-semibold dark:text-gray-200 line-clamp-1">{job.description || `Job #${job.id}`}</p>
                                                    <p className="text-xs text-gray-500 shrink-0">
                                                        {job.duration_seconds ? `${Math.round(job.duration_seconds / 3600 * 10) / 10}h` : ''}
                                                    </p>
                                                </div>
                                                <p className="text-xs text-gray-500 line-clamp-1">{job.customer_name} • {job.location || 'Unknown'}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-400 italic">No jobs completed this shift.</p>
                                )}
                            </div>
                        </div>

                        {/* Notes Section */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">End of Day Notes (Optional)</label>
                            {isExecuted ? (
                                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 border border-gray-200 dark:border-gray-700">
                                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                                        {data.notes || "No notes provided."}
                                    </p>
                                </div>
                            ) : (
                                <textarea 
                                    className="w-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-3 text-sm focus:ring-primary focus:border-primary placeholder:text-gray-400 dark:text-white"
                                    placeholder="Any vehicle issues or follow-ups needed?"
                                    rows="3"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                />
                            )}
                        </div>

                        {/* Submit Button */}
                        {!isExecuted && (
                            <button 
                                onClick={handleSubmit}
                                className="w-full bg-primary text-white py-4 rounded-xl text-base font-bold active:scale-[0.98] transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">assignment_turned_in</span>
                                Submit Timesheet
                            </button>
                        )}
                    </div>

                    {/* Footer Warning/Info */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-3 px-5 flex justify-center border-t border-gray-100 dark:border-gray-800">
                        <p className="text-[10px] text-gray-400 font-medium text-center">
                            {isExecuted ? `Submitted on ${formattedDate} at ${formattedTime}` : 'Submission includes GPS proof of visit at checkout.'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckOutCard;
