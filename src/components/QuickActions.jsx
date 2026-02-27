import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useSettings } from "../context/SettingsContext";

const QuickActions = () => {
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();
	const location = useLocation();
	const { settings } = useSettings();
	const { user } = useUser();

	const isChatScreen = location.pathname.startsWith("/chat");

	useEffect(() => {
		const handleToggle = () => {
			setIsOpen((prev) => !prev);
		};
		window.addEventListener("toggle-quick-actions", handleToggle);
		return () =>
			window.removeEventListener("toggle-quick-actions", handleToggle);
	}, []);

	const userRole = user?.publicMetadata?.role?.toUpperCase() || "EMPLOYEE";
	const isAtLeastManager = userRole === "OWNER" || userRole === "MANAGER";

	const allActions = [
		{
			label: "Invoice",
			icon: "receipt_long",
			color: "text-blue-600 dark:text-blue-400",
			bgColor: "bg-blue-100 dark:bg-blue-900/40",
			path: "/invoices/new",
			settingKey: "workflow_invoicing",
			restricted: true,
		},
		{
			label: "Quote",
			icon: "description",
			color: "text-orange-600 dark:text-orange-400",
			bgColor: "bg-orange-100 dark:bg-orange-900/40",
			path: "/quotes/new",
			settingKey: "workflow_quoting",
			restricted: true,
		},
		{
			label: "Job",
			icon: "construction",
			color: "text-emerald-600 dark:text-emerald-400",
			bgColor: "bg-emerald-100 dark:bg-emerald-900/40",
			path: "/jobs/new",
		},
		{
			label: "Request",
			icon: "assignment",
			color: "text-amber-600 dark:text-amber-400",
			bgColor: "bg-amber-100 dark:bg-amber-900/40",
			path: "/requests/new",
		},
		{
			label: "Client",
			icon: "person_add",
			color: "text-slate-600 dark:text-slate-400",
			bgColor: "bg-slate-100 dark:bg-slate-800",
			path: "/customers/new",
		},
		{
			label: "Expense",
			icon: "receipt",
			color: "text-purple-600 dark:text-purple-400",
			bgColor: "bg-purple-100 dark:bg-purple-900/40",
			path: "/expenses/new",
		},
		{
			label: "Broadcast",
			icon: "campaign",
			color: "text-pink-600 dark:text-pink-400",
			bgColor: "bg-pink-100 dark:bg-pink-900/40",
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
		if (action.path.startsWith("/marketing") && import.meta.env.VITE_ENABLE_MARKETING === "false") {
			return false;
		}
		return true;
	});

	const toggleMenu = () => setIsOpen(!isOpen);

	const handleAction = (path) => {
		setIsOpen(false);
		navigate(path);
	};

	return (
		<div
			className={`absolute z-[60] flex flex-col items-end pointer-events-none ${isChatScreen ? "bottom-20 right-4" : "bottom-4 right-2"}`}
		>
			{/* Backdrop with blur */}
			{isOpen && (
				<div
					className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[-1] transition-opacity duration-300 pointer-events-auto"
					onClick={() => setIsOpen(false)}
				/>
			)}

			{/* Actions Menu */}
			<div
				className={`flex flex-col-reverse items-end gap-4 mb-5 transition-all duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isOpen ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "opacity-0 translate-y-8 scale-75 pointer-events-none"}`}
			>
				{actions.map((action, index) => (
					<button
						key={action.path}
						onClick={() => handleAction(action.path)}
						className="flex flex-row-reverse items-center gap-4 group"
						style={{
							transitionDelay: isOpen ? `${index * 40}ms` : "0ms",
						}}
					>
						<div
							className={`w-12 h-12 rounded-2xl ${action.bgColor} ${action.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-active:scale-95 transition-all duration-200 border border-white/10`}
						>
							<span className="material-icons-round text-2xl">
								{action.icon}
							</span>
						</div>
						<span className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-card border border-border-light dark:border-border-dark text-sm font-bold text-text-light dark:text-text-dark transform group-hover:-translate-x-1 transition-transform">
							{action.label}
						</span>
					</button>
				))}
			</div>

			{/* Main Toggle Button - Hidden on Chat Screen as it's in the footer */}
			{!isChatScreen && (
				<button
					onClick={toggleMenu}
					className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 cubic-bezier(0.34,1.56,0.64,1) active:scale-90 pointer-events-auto ${
						isOpen
							? "bg-slate-800 dark:bg-slate-700 text-white rotate-[135deg] shadow-slate-900/30"
							: "bg-primary text-white shadow-primary/40 hover:shadow-primary/60 hover:scale-105"
					}`}
				>
					<span className="material-icons-round text-3xl font-bold">add</span>
				</button>
			)}
		</div>
	);
};

export default QuickActions;
