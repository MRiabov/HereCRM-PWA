import React from 'react';
import { useNavigate } from 'react-router-dom';

const StartJobCard = ({ tool = 'StartJobTool', data, onExecute, isExecuted = false }) => {
    const navigate = useNavigate();
    const {
        job_id,
        customer_name = "Unknown Customer",
        address = "No address provided",
        time,
        status
    } = data || {};

    const handleStartJob = () => {
        onExecute(tool, {
            job_id,
            status: 'IN_PROGRESS',
            ...data
        });
    };

    const handleViewJob = () => {
        if (job_id) {
            navigate(`/jobs/${job_id}/edit`);
        }
    };

    return (
        <div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 mt-2">
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-primary text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
                        {isExecuted ? 'play_circle' : 'schedule'}
                    </span>
                    <span className="text-xs font-bold text-primary tracking-wide uppercase">
                        {isExecuted ? 'Job Started' : 'Start Job'}
                    </span>
                </div>
            </div>

            <div className="p-4 space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Customer</span>
                        <h3 className="text-base font-bold text-gray-900 dark:text-white mt-0.5">{customer_name}</h3>
                    </div>
                    {time && (
                        <div className="text-right">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Time</span>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">{time}</p>
                        </div>
                    )}
                </div>

                <div className="flex items-start gap-3 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl border border-gray-100 dark:border-gray-700">
                    <span className="material-icons-round text-gray-400 mt-0.5">location_on</span>
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Location</p>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{address}</p>
                    </div>
                </div>

                {!isExecuted ? (
                    <button
                        onClick={handleStartJob}
                        className="w-full bg-primary hover:bg-blue-600 text-white py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        <span>Start Job Now</span>
                        <span className="material-icons-round text-lg">play_arrow</span>
                    </button>
                ) : (
                    <div className="space-y-3">
                         <div className="w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border border-green-100 dark:border-green-900/30">
                            <span className="material-icons-round text-lg">check_circle</span>
                            <span>Job Status Updated</span>
                        </div>
                        <button
                            onClick={handleViewJob}
                            className="w-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-3 rounded-xl text-sm font-bold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                        >
                            <span>View Job Details</span>
                            <span className="material-icons-round text-lg">arrow_forward</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StartJobCard;
