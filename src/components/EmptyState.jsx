import React from "react";

const EmptyState = ({
	title,
	description,
	icon = "inbox",
	action,
}) => {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-in fade-in duration-500">
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 shadow-sm">
				<span className="material-icons-round text-4xl text-gray-400 dark:text-gray-500">
					{icon}
				</span>
			</div>
			<h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
				{title}
			</h3>
			{description && (
				<p className="text-gray-500 dark:text-gray-400 max-w-[280px] mx-auto mb-8 leading-relaxed">
					{description}
				</p>
			)}
			{action && <div className="flex justify-center">{action}</div>}
		</div>
	);
};

export default EmptyState;
