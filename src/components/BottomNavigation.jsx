import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import NavLink from "./NavLink";
import QuickActions from "./QuickActions";

const BottomNavigation = () => {
	const location = useLocation();
	const { isSingleUserBusiness, isAtLeastManager } = useSettings();
	const currentPath = location.pathname;
	const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

	useEffect(() => {
		const handleToggle = () => {
			setIsQuickActionsOpen((prev) => !prev);
		};
		window.addEventListener("toggle-quick-actions", handleToggle);
		return () =>
			window.removeEventListener("toggle-quick-actions", handleToggle);
	}, []);

	return (
		<>
			<QuickActions
				isOpen={isQuickActionsOpen}
				onClose={() => setIsQuickActionsOpen(false)}
			/>
			<nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark h-16 sm:h-20 pb-safe z-50">
				<div className="flex justify-between items-center h-full max-w-md mx-auto px-2">
					{/* 1. Schedule - Visible to all */}
					<NavLink
						to="/schedule"
						icon="calendar_today"
						label="Schedule"
						active={currentPath === "/schedule"}
					/>

					{/* 2. Pipeline (Manager) OR Chat (Employee) */}
					{isAtLeastManager ? (
						<NavLink
							to="/pipeline"
							icon="filter_alt"
							label="Pipeline"
							active={currentPath === "/pipeline"}
						/>
					) : (
						<NavLink
							to="/chat"
							icon="chat_bubble"
							label="Chat"
							active={currentPath.startsWith("/chat")}
						/>
					)}

					{/* 3. Quick Actions (Center) */}
					<div className="relative -top-6">
						<button
							type="button"
							onClick={() => setIsQuickActionsOpen(!isQuickActionsOpen)}
							className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 cubic-bezier(0.34,1.56,0.64,1) active:scale-90 ring-4 ring-background-light dark:ring-background-dark ${
								isQuickActionsOpen
									? "bg-slate-800 dark:bg-slate-700 text-white rotate-[135deg] shadow-slate-900/30"
									: "bg-primary hover:bg-primary-dark text-white shadow-primary/40 hover:shadow-primary/60 hover:scale-105"
							}`}
						>
							<span className="material-icons-round text-3xl font-bold">
								add
							</span>
						</button>
					</div>

					{/* 4. Chat (Manager) OR Map (Employee) */}
					{isAtLeastManager ? (
						<NavLink
							to="/chat"
							icon="chat_bubble"
							label="Chat"
							active={currentPath.startsWith("/chat")}
						/>
					) : (
						<NavLink
							to="/dispatch/map"
							icon="map"
							label="Map"
							active={currentPath === "/dispatch/map"}
						/>
					)}

					{/* 5. Dispatch/Map (Manager) OR Nothing/Spacer (Employee) */}
					{isAtLeastManager ? (
						!isSingleUserBusiness ? (
							<NavLink
								to="/dispatch"
								icon="group"
								label="Dispatch"
								active={currentPath === "/dispatch"}
							/>
						) : (
							<NavLink
								to="/dispatch/map"
								icon="map"
								label="Map"
								active={currentPath === "/dispatch/map"}
							/>
						)
					) : (
						// Spacer for Employee to balance 4 items?
						<div className="w-full" />
					)}
				</div>
			</nav>
		</>
	);
};

export default BottomNavigation;
