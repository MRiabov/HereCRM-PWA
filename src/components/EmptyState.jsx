import React from "react";

const EmptyState = ({
	title,
	description,
	icon = "inbox",
	action,
	className = "",
}) => {
	return (
		<div
			className={`flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in-95 duration-300 ${className}`}
		>
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100 dark:border-gray-700/50">
				<span className="material-icons-round text-4xl text-gray-400 dark:text-gray-500">
					{icon}
				</span>
			</div>
			{title && (
				<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
					{title}
				</h3>
			)}
			{description && (
				<p className="text-gray-500 dark:text-gray-400 max-w-[280px] mx-auto mb-8 leading-relaxed">
					{description}
				</p>
			)}
			{action && <div>{action}</div>}
		</div>
	);
};

export default EmptyState;
