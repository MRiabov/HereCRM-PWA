import React from "react";

const EmptyState = ({ title, description, icon, action }) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4 text-center">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-6 ring-4 ring-gray-50/50 dark:ring-gray-800/30">
				<span className="material-symbols-outlined text-4xl text-gray-300 dark:text-gray-600">
					{icon || "inbox"}
				</span>
			</div>
			{title && (
				<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
					{title}
				</h3>
			)}
			{description && (
				<p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6 leading-relaxed">
					{description}
				</p>
			)}
			{action && (
				<div className="mt-2">
					{action}
				</div>
			)}
		</div>
	);
};

export default EmptyState;
