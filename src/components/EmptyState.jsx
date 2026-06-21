import React from "react";

const EmptyState = ({
	title = "No items found",
	description,
	icon = "search",
	action,
}) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-in fade-in duration-500">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4 transition-colors">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
				{title}
			</h3>
			{description && (
				<p className="text-sm text-gray-500 dark:text-gray-400 max-w-[250px] mx-auto mb-6">
					{description}
				</p>
			)}
			{action && (
				<button
					onClick={action.onClick}
					className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2"
				>
					{action.icon && (
						<span className="material-icons-round text-lg">{action.icon}</span>
					)}
					{action.label}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
