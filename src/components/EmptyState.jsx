import React from "react";

const EmptyState = ({
	title = "Nothing to see here",
	message = "There are no items to display at this time.",
	icon = "inbox",
	action,
	actionLabel,
}) => {
	return (
		<div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-in fade-in zoom-in-95 duration-500">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-6 shadow-sm">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
				{title}
			</h3>
			<p className="text-gray-500 dark:text-gray-400 max-w-[280px] mx-auto mb-8 leading-relaxed">
				{message}
			</p>
			{action && actionLabel && (
				<button
					onClick={action}
					className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-all active:scale-95 btn-smooth"
				>
					<span className="material-icons-round text-lg">add</span>
					{actionLabel}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
