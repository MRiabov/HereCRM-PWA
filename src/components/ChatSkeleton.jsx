import React from "react";
import Skeleton from "./Skeleton";

const ChatSkeleton = () => {
	return (
		<div className="flex flex-col gap-6 px-4 py-6">
			{/* Received Message */}
			<div className="flex gap-3 w-full">
				<Skeleton variant="circular" width={32} height={32} className="shrink-0 self-end mb-1" />
				<div className="flex flex-col gap-1 w-full max-w-sm">
					<Skeleton className="rounded-2xl rounded-bl-sm h-16 w-3/4" />
					<Skeleton variant="text" width={40} className="ml-1" />
				</div>
			</div>

			{/* Sent Message */}
			<div className="flex gap-3 justify-end w-full">
				<div className="flex flex-col gap-1 items-end w-full max-w-sm">
					<Skeleton className="rounded-2xl rounded-br-sm h-12 w-1/2" />
					<Skeleton variant="text" width={40} className="mr-1" />
				</div>
			</div>

			{/* Received Message (Longer) */}
			<div className="flex gap-3 w-full">
				<Skeleton variant="circular" width={32} height={32} className="shrink-0 self-end mb-1" />
				<div className="flex flex-col gap-1 w-full max-w-sm">
					<Skeleton className="rounded-2xl rounded-bl-sm h-24 w-full" />
					<Skeleton variant="text" width={40} className="ml-1" />
				</div>
			</div>
		</div>
	);
};

export default ChatSkeleton;
