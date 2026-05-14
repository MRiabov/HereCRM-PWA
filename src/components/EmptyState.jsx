import React from "react";

const EmptyState = ({ title, description, icon, action }) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-in fade-in zoom-in duration-300">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-6">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon || "info"}
				</span>
			</div>
			<h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
				{title}
			</h3>
			<p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6 leading-relaxed">
				{description}
			</p>
			{action && (
				<button
					type="button"
					onClick={action.onClick}
					className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2"
				>
					{action.icon && (
						<span className="material-icons-round text-xl">{action.icon}</span>
					)}
					{action.label}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
