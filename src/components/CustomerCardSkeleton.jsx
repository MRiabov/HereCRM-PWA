import React from 'react';
import Skeleton from './Skeleton';

const CustomerCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-soft border border-border-light dark:border-border-dark mb-4 animate-in fade-in duration-500">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3 w-full">
          <Skeleton variant="circular" className="w-10 h-10 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" className="w-1/3 h-4" />
            <Skeleton variant="text" className="w-1/2 h-3 opacity-60" />
          </div>
        </div>
        <Skeleton variant="rounded" className="w-24 h-6" />
      </div>
      <div className="flex gap-2">
        <Skeleton variant="rounded" className="flex-1 h-9" />
        <Skeleton variant="rounded" className="flex-[1.5] h-9" />
      </div>
    </div>
  );
};

export default CustomerCardSkeleton;
