import React from 'react';
import Skeleton from '../Skeleton';

const CardSkeleton = () => {
  return (
    <div className="w-full bg-white dark:bg-surface-dark rounded-xl shadow-card border border-border-light dark:border-border-dark overflow-hidden mt-2 animate-in fade-in duration-500">
      {/* Header */}
      <div className="h-10 bg-slate-50 dark:bg-slate-800/50 border-b border-border-light dark:border-border-dark px-4 flex items-center gap-2">
        <Skeleton variant="circular" className="w-5 h-5" />
        <Skeleton variant="text" className="w-24 h-3 opacity-60" />
      </div>

      {/* Body */}
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-3">
          <Skeleton variant="circular" className="w-8 h-8 shrink-0" />
          <div className="flex-1 space-y-2">
             <Skeleton variant="text" className="w-20 h-3 opacity-60" />
             <Skeleton variant="text" className="w-2/3 h-4" />
          </div>
        </div>
         <div className="flex items-center gap-3">
          <Skeleton variant="circular" className="w-8 h-8 shrink-0" />
          <div className="flex-1 space-y-2">
             <Skeleton variant="text" className="w-20 h-3 opacity-60" />
             <Skeleton variant="text" className="w-3/4 h-4" />
          </div>
        </div>
        <div className="border-t border-slate-100 dark:border-slate-700/50 my-2"></div>
        <div className="flex justify-between items-center">
             <Skeleton variant="text" className="w-24 h-4 opacity-70" />
             <Skeleton variant="text" className="w-16 h-6" />
        </div>
      </div>

      {/* Footer Button */}
      <div className="p-3 pt-0">
        <Skeleton variant="rounded" className="w-full h-12" />
      </div>
    </div>
  );
};

export default CardSkeleton;
