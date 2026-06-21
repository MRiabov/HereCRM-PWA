import React from 'react';
import Skeleton from './Skeleton';

const PipelineFunnelSkeleton = () => {
  return (
    <div className="flex flex-col items-center gap-1 w-full p-6 animate-in fade-in duration-500">
      <Skeleton className="h-14 w-full" style={{ width: '100%', maxWidth: '320px' }} />
      <Skeleton className="h-14" style={{ width: '90%', maxWidth: '288px' }} />
      <Skeleton className="h-14" style={{ width: '80%', maxWidth: '256px' }} />
      <Skeleton className="h-14" style={{ width: '70%', maxWidth: '224px' }} />
      <Skeleton className="h-14" style={{ width: '60%', maxWidth: '192px' }} />
      <Skeleton className="h-20" style={{ width: '60%', maxWidth: '192px', clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }} />
    </div>
  );
};

export default PipelineFunnelSkeleton;
