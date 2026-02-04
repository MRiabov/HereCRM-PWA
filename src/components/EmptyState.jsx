import React from "react";

const EmptyState = ({ title, description, icon, action }) => {
	return (
		<div className="flex flex-col items-center justify-center p-8 text-center h-full">
			<div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
				<span className="material-icons-round text-3xl text-gray-400 dark:text-gray-500">
					{icon || "info"}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
				{title}
			</h3>
			<p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6">
				{description}
			</p>
			{action && (
				<button
					onClick={action.onClick}
					className="bg-primary text-white px-6 py-2 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
				>
					{action.label}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
