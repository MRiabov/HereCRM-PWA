import React from "react";

const EmptyState = ({
	title = "Nothing here",
	message = "No items found.",
	icon = "inbox",
	action,
}) => {
	return (
		<div className="text-center py-16 px-4 relative z-10 animate-in fade-in duration-500">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
				{title}
			</h3>
			<p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto leading-relaxed">
				{message}
			</p>
			{action && <div className="mt-6">{action}</div>}
		</div>
	);
};

export default EmptyState;
