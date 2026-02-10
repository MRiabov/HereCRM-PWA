import React from 'react';

const CardSkeleton = () => {
  return (
    <div className="w-full bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden mt-2 animate-pulse">
      <div className="h-10 bg-slate-100 dark:bg-slate-800 border-b border-border-light dark:border-border-dark flex items-center px-4">
        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
      </div>
      <div className="p-4 space-y-4">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          <div className="flex-1 space-y-2">
            <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700"></div>
          <div className="flex-1 space-y-2">
            <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
        <div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded mt-2"></div>
      </div>
    </div>
  );
};

export default CardSkeleton;
