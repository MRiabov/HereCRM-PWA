const EmptyState = ({
	icon = "inventory_2",
	title = "No data found",
	description,
	action,
	className = "",
}) => {
	return (
		<div
			className={`flex flex-col items-center justify-center py-16 px-4 text-center animate-in fade-in zoom-in duration-300 ${className}`}
		>
			<div className="w-20 h-20 bg-gray-50 dark:bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
				<span className="material-icons-round text-4xl text-gray-300 dark:text-gray-600">
					{icon}
				</span>
			</div>
			<h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
				{title}
			</h3>
			{description && (
				<p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-6">
					{description}
				</p>
			)}
			{action && (
				<button
					type="button"
					onClick={action.onClick}
					className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-green-500/20 active:scale-95 transition-all flex items-center gap-2"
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
