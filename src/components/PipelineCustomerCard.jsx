import React from 'react';

const PipelineCustomerCard = ({
  customer,
  onStatusChange,
  onViewProfile,
  onCall,
  onWhatsApp,
  showWhatsApp,
}) => {
  const getStatusColor = (stage) => {
    switch (stage) {
      case 'NOT_CONTACTED':
        return 'text-blue-600 dark:text-blue-400';
      case 'CONTACTED':
        return 'text-blue-500 dark:text-blue-400';
      case 'QUOTED':
        return 'text-blue-600 dark:text-blue-400';
      case 'CONVERTED_ONCE':
        return 'text-green-600 dark:text-green-400';
      case 'CONVERTED_RECURRENT':
        return 'text-purple-600 dark:text-purple-400';
      case 'NOT_INTERESTED':
        return 'text-orange-600 dark:text-orange-400';
      case 'LOST':
        return 'text-gray-500 dark:text-gray-400';
      default:
        return 'text-gray-500 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary font-bold">
            {customer.name.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">{customer.name}</h3>
            {customer.job_count > 0 && (
              <p className="text-[10px] text-gray-500 font-medium">
                {customer.job_count} Jobs • ${customer.total_value?.toLocaleString()} total
              </p>
            )}
          </div>
        </div>

        <div className="relative group/status flex items-center">
          <select
            value={customer.pipeline_stage}
            onChange={(e) => onStatusChange(customer.id, e.target.value)}
            className={`appearance-none bg-none bg-transparent text-base md:text-[10px] font-bold pl-0 pr-4 py-0 rounded-[2px] uppercase cursor-pointer focus:outline-none transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700 ${getStatusColor(
              customer.pipeline_stage
            )}`}
            style={{ backgroundImage: 'none' }}
          >
            <option value="NOT_CONTACTED">Not Contacted</option>
            <option value="CONTACTED">Lead</option>
            <option value="QUOTED">Quoted</option>
            <option value="CONVERTED_ONCE">Converted</option>
            <option value="CONVERTED_RECURRENT">Returning</option>
            <option value="NOT_INTERESTED">Not Interested</option>
            <option value="LOST">Lost</option>
          </select>
          <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none opacity-30 group-hover/status:opacity-60 transition-opacity">
            expand_more
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onViewProfile(customer.id)}
          className="flex-1 bg-white dark:bg-surface-dark border-2 border-primary text-primary py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-sm">visibility</span> View Profile
        </button>
        <div className="flex-[1.5] flex gap-2">
          <button
            type="button"
            onClick={() => onCall(customer.phone)}
            className={`flex-1 ${
              customer.phone
                ? 'bg-primary text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'
            } py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
            disabled={!customer.phone}
          >
            <span className="material-symbols-outlined text-sm">call</span> Call
          </button>
          {showWhatsApp && (
            <button
              type="button"
              onClick={() => onWhatsApp(customer.phone)}
              className={`flex-1 ${
                customer.phone
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'
              } py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
              disabled={!customer.phone}
              title="WhatsApp"
            >
              <span className="material-symbols-outlined text-sm">chat</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PipelineCustomerCard;
