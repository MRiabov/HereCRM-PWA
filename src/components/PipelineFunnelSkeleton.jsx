import React from 'react';
import Skeleton from './Skeleton';

const PipelineFunnelSkeleton = () => {
  return (
    <div className="flex flex-col items-center gap-1 mb-6">
      <Skeleton className="h-14 w-[100%] max-w-[320px]" variant="rectangular" />
      <Skeleton className="h-14 w-[90%] max-w-[288px]" variant="rectangular" />
      <Skeleton className="h-14 w-[80%] max-w-[256px]" variant="rectangular" />
      <Skeleton className="h-14 w-[70%] max-w-[224px]" variant="rectangular" />
      <Skeleton className="h-14 w-[60%] max-w-[192px]" variant="rectangular" />
      <Skeleton className="h-14 w-[50%] max-w-[160px]" variant="rectangular" />
    </div>
  );
};

export default PipelineFunnelSkeleton;
