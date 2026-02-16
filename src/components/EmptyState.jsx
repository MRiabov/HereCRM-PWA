import React from "react";

const EmptyState = ({
	title = "No items found",
	message = "There's nothing to show here right now.",
	icon = "inbox",
	action,
}) => {
	return (
		<div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-in fade-in zoom-in-95 duration-500">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4 mx-auto shadow-sm">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
				{title}
			</h3>
			<p className="text-sm text-gray-500 dark:text-gray-400 max-w-[250px] mx-auto mb-6">
				{message}
			</p>
			{action && <div>{action}</div>}
		</div>
	);
};

export default EmptyState;
