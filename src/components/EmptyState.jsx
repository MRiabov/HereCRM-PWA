import React from "react";

const EmptyState = ({
	icon = "search_off",
	title = "No items found",
	message = "Try adjusting your filters or search query.",
	actionLabel,
	onAction,
}) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-in fade-in duration-500">
			<div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
				<span className="material-symbols-outlined text-3xl text-gray-400 dark:text-gray-500">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
				{title}
			</h3>
			<p className="text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6">
				{message}
			</p>
			{actionLabel && onAction && (
				<button
					onClick={onAction}
					className="bg-primary hover:bg-primary-dark text-white font-medium py-2 px-6 rounded-xl transition-colors shadow-sm active:scale-95"
				>
					{actionLabel}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
