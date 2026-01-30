import React from 'react';
import { useNavigate } from 'react-router-dom';

const LocateEmployeeCard = ({ tool = 'LocateEmployeeTool', data, onExecute }) => {
    const navigate = useNavigate();
    const {
        employee_id,
        employee_name,
        latitude,
        longitude
    } = data || {};

    const handleViewMap = () => {
        navigate('/dispatch/map');
    };

    return (
        <div className="w-full max-w-[90%] bg-white dark:bg-surface-dark rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 mt-2">
            <div className="bg-gradient-to-r from-blue-50 to-white dark:from-slate-800 dark:to-slate-800/50 px-4 py-3 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <span className="material-icons-round text-blue-600 text-sm bg-blue-100 dark:bg-blue-900/30 p-1 rounded-md">
                        location_on
                    </span>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
                        Locate Employee
                    </span>
                </div>
            </div>

            <div className="p-4 space-y-4">
                {employee_name && (
                    <div className="flex items-center gap-2">
                        <span className="material-icons-round text-gray-400">person</span>
                        <h3 className="font-bold text-gray-900 dark:text-white">{employee_name}</h3>
                    </div>
                )}

                {(latitude && longitude) ? (
                    <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 relative group cursor-pointer" onClick={handleViewMap}>
                         <img
                            src={`https://static-maps.yandex.ru/1.x/?ll=${longitude},${latitude}&size=450,200&z=13&l=map&pt=${longitude},${latitude},pm2rdm`}
                            alt="Location Map"
                            className="w-full h-[150px] object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <span className="bg-white/90 dark:bg-slate-800/90 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-1">
                                <span className="material-icons-round text-sm">open_in_full</span>
                                INTERACTIVE MAP
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl text-center">
                        <span className="material-icons-round text-gray-400 text-3xl mb-2">map</span>
                        <p className="text-sm text-gray-500">View team locations on the interactive map.</p>
                    </div>
                )}

                <button
                    onClick={handleViewMap}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    <span>Open Dispatch Map</span>
                    <span className="material-icons-round text-lg">map</span>
                </button>
            </div>
        </div>
    );
};

export default LocateEmployeeCard;
