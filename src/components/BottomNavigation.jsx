import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import NavLink from "./NavLink";
import QuickActions from "./QuickActions";

const BottomNavigation = () => {
	const location = useLocation();
	const { isSingleUserBusiness, isAtLeastManager } = useSettings();
	const currentPath = location.pathname;
	const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

	return (
		<nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg border-t border-border-light dark:border-border-dark h-16 sm:h-20 pb-safe z-50">
			<div className="flex items-center h-full max-w-md mx-auto px-2 relative">
				{/* Left Section */}
				<div className="flex-1 flex justify-around items-center">
					<NavLink
						to="/schedule"
						icon="calendar_today"
						label="Schedule"
						active={currentPath === "/schedule"}
					/>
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
				</div>

				{/* Center Button - Quick Actions */}
				<div className="relative -top-6 mx-2 shrink-0">
					<button
						onClick={() => setIsQuickActionsOpen(!isQuickActionsOpen)}
						aria-label="Quick Actions"
						className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ring-4 ring-background-light dark:ring-background-dark ${isQuickActionsOpen ? "bg-slate-800 dark:bg-slate-700 rotate-[135deg]" : "bg-primary text-white hover:bg-primary-dark"}`}
					>
						<span className="material-icons-round text-3xl text-white">
							add
						</span>
					</button>
					<QuickActions
						isOpen={isQuickActionsOpen}
						onClose={() => setIsQuickActionsOpen(false)}
					/>
				</div>

				{/* Right Section */}
				<div className="flex-1 flex justify-around items-center">
					{isAtLeastManager ? (
						<>
							<NavLink
								to="/chat"
								icon="chat_bubble"
								label="Chat"
								active={currentPath.startsWith("/chat")}
							/>
							{!isSingleUserBusiness ? (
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
							)}
						</>
					) : (
						<>
							<NavLink
								to="/clients"
								icon="people"
								label="Clients"
								active={currentPath.startsWith("/clients")}
							/>
							<NavLink
								to="/dispatch/map"
								icon="map"
								label="Map"
								active={currentPath === "/dispatch/map"}
							/>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};

export default BottomNavigation;
