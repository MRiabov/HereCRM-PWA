import React from "react";
import Skeleton from "./Skeleton";

const ChatSkeleton = () => {
	const messages = [
		{ type: "received", width: "60%", height: 40 },
		{ type: "sent", width: "40%", height: 32 },
		{ type: "received", width: "70%", height: 60 },
		{ type: "sent", width: "50%", height: 32 },
		{ type: "received", width: "30%", height: 32 },
	];

	return (
		<div className="flex flex-col gap-4 p-4 animate-pulse">
			{messages.map((msg, index) => (
				<div
					key={index}
					className={`flex ${
						msg.type === "sent" ? "justify-end" : "justify-start"
					} w-full`}
				>
					<div
						className={`rounded-2xl p-4 ${
							msg.type === "sent"
								? "bg-primary/20 rounded-br-sm"
								: "bg-gray-100 dark:bg-gray-800 rounded-bl-sm"
						}`}
						style={{
							width: msg.width,
							height: msg.height,
						}}
					/>
				</div>
			))}
		</div>
	);
};

export default ChatSkeleton;
