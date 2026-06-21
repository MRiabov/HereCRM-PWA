import React from "react";
import { useNavigate } from "react-router-dom";

const FormLayout = ({
	title,
	onClose,
	children,
	actions,
	loading = false,
	error,
}) => {
	const navigate = useNavigate();

	const handleClose = () => {
		if (onClose) {
			onClose();
		} else {
			navigate(-1);
		}
	};

	return (
		<div className="form-screen relative">
			<header className="form-header">
				<div className="flex items-center gap-4">
					<button
						onClick={handleClose}
						className="p-1 -ml-1 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
					>
						<span className="material-symbols-outlined text-2xl font-light">
							close
						</span>
					</button>
					<h1 className="text-xl font-bold text-gray-900 dark:text-white">
						{title}
					</h1>
				</div>
				{/* Could add extra header actions here */}
			</header>

			<main className="form-main no-scrollbar">
				{error && (
					<div className="mb-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl p-4 flex items-start gap-3">
						<span className="material-symbols-outlined text-error-red shrink-0">
							error
						</span>
						<p className="text-sm text-error-red pt-0.5">{error}</p>
					</div>
				)}
				{children}
			</main>

			{actions && <div className="form-footer">{actions}</div>}

			{loading && (
				<div className="absolute inset-0 z-50 bg-white/50 dark:bg-black/50 backdrop-blur-sm flex items-center justify-center">
					<div className="bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4">
						<div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
						<p className="text-sm font-medium text-gray-600 dark:text-gray-300">
							Processing...
						</p>
					</div>
				</div>
			)}
		</div>
	);
};

export default FormLayout;
