import React from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useSettings } from "../context/SettingsContext";

const QuickActions = ({ isOpen, onClose }) => {
	const navigate = useNavigate();
	const { settings } = useSettings();
	const { user } = useUser();

	const userRole = user?.publicMetadata?.role?.toUpperCase() || "EMPLOYEE";
	const isAtLeastManager = userRole === "OWNER" || userRole === "MANAGER";

	const allActions = [
		{
			label: "Invoice",
			icon: "receipt_long",
			color: "text-blue-500",
			bgColor: "bg-blue-50 dark:bg-blue-900/20",
			path: "/invoices/new",
			settingKey: "workflow_invoicing",
			restricted: true,
		},
		{
			label: "Quote",
			icon: "description",
			color: "text-orange-500",
			bgColor: "bg-orange-50 dark:bg-orange-900/20",
			path: "/quotes/new",
			settingKey: "workflow_quoting",
			restricted: true,
		},
		{
			label: "Job",
			icon: "construction",
			color: "text-emerald-500",
			bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
			path: "/jobs/new",
		},
		{
			label: "Request",
			icon: "assignment",
			color: "text-amber-500",
			bgColor: "bg-amber-50 dark:bg-amber-900/20",
			path: "/requests/new",
		},
		{
			label: "Client",
			icon: "person_add",
			color: "text-slate-500",
			bgColor: "bg-slate-50 dark:bg-slate-900/20",
			path: "/customers/new",
		},
		{
			label: "Expense",
			icon: "receipt",
			color: "text-purple-500",
			bgColor: "bg-purple-50 dark:bg-purple-900/20",
			path: "/expenses/new",
		},
		{
			label: "Broadcast",
			icon: "campaign",
			color: "text-pink-500",
			bgColor: "bg-pink-50 dark:bg-pink-900/20",
			path: "/marketing/new",
			restricted: true,
		},
	];

	const actions = allActions.filter((action) => {
		if (action.restricted && !isAtLeastManager) {
			return false;
		}
		if (action.settingKey && settings) {
			return settings[action.settingKey] !== "never";
		}
		if (
			action.path.startsWith("/marketing") &&
			import.meta.env.VITE_ENABLE_MARKETING === "false"
		) {
			return false;
		}
		return true;
	});

	const handleAction = (path) => {
		onClose();
		navigate(path);
	};

	return (
		<>
			{/* Backdrop */}
			{isOpen && (
				<div
					data-testid="backdrop"
					className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] z-[60] transition-opacity duration-300 pointer-events-auto"
					onClick={onClose}
					onKeyDown={(e) => {
						if (e.key === "Escape") onClose();
					}}
					role="button"
					tabIndex={0}
					aria-label="Close Quick Actions"
				/>
			)}

			{/* Actions Menu */}
			<div
				data-testid="quick-actions-menu"
				className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[70] flex flex-col-reverse items-center gap-4 transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "opacity-0 translate-y-8 scale-75 pointer-events-none"}`}
			>
				{actions.map((action, index) => (
					<button
						type="button"
						key={action.path}
						onClick={() => handleAction(action.path)}
						className="flex flex-row-reverse items-center gap-4 group"
						style={{
							transitionDelay: isOpen ? `${index * 40}ms` : "0ms",
						}}
					>
						<span className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-card border border-border-light dark:border-border-dark text-sm font-bold text-text-light dark:text-text-dark transform group-hover:scale-105 transition-transform">
							{action.label}
						</span>
						<div
							className={`w-12 h-12 rounded-full ${action.bgColor} ${action.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-active:scale-90 transition-all duration-200 border border-white/20`}
						>
							<span className="material-icons-round text-2xl">
								{action.icon}
							</span>
						</div>
					</button>
				))}
			</div>
		</>
	);
};

export default QuickActions;
