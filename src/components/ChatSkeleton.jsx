import React from 'react';
import Skeleton from './Skeleton';

const ChatSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 p-4 animate-in fade-in">
             <div className="flex gap-3 w-full">
                 <Skeleton variant="circular" className="w-8 h-8 shrink-0 self-end mb-1" />
                 <div className="flex flex-col gap-1 w-full max-w-sm">
                     <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50">
                        <Skeleton className="w-3/4 h-4 mb-2" />
                        <Skeleton className="w-1/2 h-4" />
                     </div>
                 </div>
             </div>
             <div className="flex gap-3 w-full justify-end">
                 <div className="flex flex-col gap-1 w-full max-w-sm items-end">
                     <div className="bg-primary/20 p-3.5 rounded-2xl rounded-br-sm shadow-sm w-full">
                        <Skeleton className="w-2/3 h-4 mb-2 bg-primary/40" />
                        <Skeleton className="w-1/2 h-4 bg-primary/40" />
                     </div>
                 </div>
             </div>
             <div className="flex gap-3 w-full">
                 <Skeleton variant="circular" className="w-8 h-8 shrink-0 self-end mb-1" />
                 <div className="flex flex-col gap-1 w-full max-w-sm">
                     <div className="bg-white dark:bg-surface-dark p-3.5 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 dark:border-slate-700/50">
                        <Skeleton className="w-full h-4 mb-2" />
                        <Skeleton className="w-2/3 h-4 mb-2" />
                        <Skeleton className="w-1/2 h-4" />
                     </div>
                 </div>
             </div>
        </div>
    );
};

export default ChatSkeleton;
