import React from "react";
import Skeleton from "./Skeleton";

const ChatSkeleton = () => {
	return (
		<div className="flex flex-col gap-4 p-4 animate-pulse">
			{/* Received Message */}
			<div className="flex gap-3 max-w-[80%]">
				<Skeleton className="w-8 h-8 rounded-full shrink-0" />
				<div className="flex flex-col gap-1 w-full">
					<Skeleton className="h-20 w-full rounded-2xl rounded-bl-sm" />
					<Skeleton className="h-3 w-12 self-start" />
				</div>
			</div>

			{/* Sent Message */}
			<div className="flex gap-3 max-w-[80%] self-end flex-row-reverse">
				<div className="flex flex-col gap-1 w-full items-end">
					<Skeleton className="h-12 w-3/4 rounded-2xl rounded-br-sm bg-primary/20" />
					<Skeleton className="h-3 w-12 self-end" />
				</div>
			</div>

			{/* Received Message */}
			<div className="flex gap-3 max-w-[80%]">
				<Skeleton className="w-8 h-8 rounded-full shrink-0" />
				<div className="flex flex-col gap-1 w-full">
					<Skeleton className="h-16 w-2/3 rounded-2xl rounded-bl-sm" />
					<Skeleton className="h-3 w-12 self-start" />
				</div>
			</div>
		</div>
	);
};

export default ChatSkeleton;
