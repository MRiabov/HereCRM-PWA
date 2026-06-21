import React from "react";

const EmptyState = ({
	title = "Nothing to see here",
	message = "No items found.",
	icon = "info",
	action = null,
	actionLabel = null,
}) => {
	return (
		<div className="text-center py-16 px-4 relative z-10">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
				{title}
			</h3>
			<p className="text-sm text-gray-500 dark:text-gray-400 max-w-[200px] mx-auto">
				{message}
			</p>
			{action && actionLabel && (
				<button
					onClick={action}
					className="mt-6 px-6 py-2 bg-primary text-white text-sm font-bold rounded-xl shadow-md hover:bg-primary-dark transition-colors"
				>
					{actionLabel}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
