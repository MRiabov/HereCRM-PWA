import React from "react";
import Skeleton from "./Skeleton";

const ChatSkeleton = () => {
	return (
		<div className="flex flex-col gap-4 p-4">
			{/* Received message */}
			<div className="flex gap-3 w-full">
				<Skeleton
					variant="circular"
					width="32px"
					height="32px"
					className="shrink-0 self-end mb-1"
				/>
				<div className="flex flex-col gap-1 w-full max-w-sm">
					<Skeleton
						variant="rounded"
						width="70%"
						height="40px"
						className="rounded-bl-sm"
					/>
					<Skeleton
						variant="text"
						width="40px"
						height="10px"
						className="ml-1"
					/>
				</div>
			</div>

			{/* Sent message */}
			<div className="flex gap-3 justify-end w-full">
				<div className="flex flex-col gap-1 items-end max-w-[85%]">
					<Skeleton
						variant="rounded"
						width="180px"
						height="60px"
						className="rounded-br-sm"
					/>
					<Skeleton
						variant="text"
						width="40px"
						height="10px"
						className="mr-1"
					/>
				</div>
			</div>

			{/* Received message */}
			<div className="flex gap-3 w-full">
				<Skeleton
					variant="circular"
					width="32px"
					height="32px"
					className="shrink-0 self-end mb-1"
				/>
				<div className="flex flex-col gap-1 w-full max-w-sm">
					<Skeleton
						variant="rounded"
						width="50%"
						height="40px"
						className="rounded-bl-sm"
					/>
					<Skeleton
						variant="text"
						width="40px"
						height="10px"
						className="ml-1"
					/>
				</div>
			</div>
		</div>
	);
};

export default ChatSkeleton;
