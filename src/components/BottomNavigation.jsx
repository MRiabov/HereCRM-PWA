import { useUser } from "@clerk/clerk-react";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";
import NavLink from "./NavLink";

const BottomNavigation = () => {
	const location = useLocation();
	const { user } = useUser();
	const {
		isSingleUserBusiness,
		userRole,
		isOwner,
		isManager,
		isAtLeastManager,
	} = useSettings();
	const currentPath = location.pathname;

	const isChatScreen = currentPath.startsWith("/chat");

	return (
		<nav className="shrink-0 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-xl border-t border-border-light/50 dark:border-border-dark/50 shadow-[0_-4px_24px_-8px_rgba(0,0,0,0.1)] dark:shadow-[0_-4px_24px_-8px_rgba(0,0,0,0.3)] h-16 sm:h-20 pb-safe z-50 transition-all duration-300">
			<div className="flex justify-between items-center h-full max-w-md mx-auto px-2">
				{/* 1. Schedule - Visible to all */}
				<NavLink
					to="/schedule"
					icon="calendar_today"
					label="Schedule"
					active={currentPath === "/schedule"}
				/>

				{/* 2. Pipeline - Visible only to Manager/Owner */}
				{isAtLeastManager && (
					<NavLink
						to="/pipeline"
						icon="filter_alt"
						label="Pipeline"
						active={currentPath === "/pipeline"}
					/>
				)}

				{/* 3. Chat - Center Action - Visible to all except on Chat screen */}
				{!isChatScreen ? (
					<div className="relative -top-6">
						<Link
							to="/chat"
							className="w-14 h-14 bg-primary hover:bg-primary-dark rounded-full shadow-[0_8px_30px_-4px_rgba(25,230,94,0.4)] flex items-center justify-center text-white transition-all duration-300 active:scale-95 ring-[6px] ring-surface-light dark:ring-surface-dark hover:-translate-y-1"
						>
							<span className="material-icons-round text-2xl">chat_bubble</span>
						</Link>
					</div>
				) : (
					<div className="w-14"></div> // Spacer to keep layout
				)}

				{/* 4. Dispatch / Map - Visible to all, but label/path changes for Managers/Owners of multi-user businesses */}
				{isAtLeastManager && !isSingleUserBusiness ? (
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

				{/* 5. Search - Visible only to Manager/Owner */}
				{isAtLeastManager && (
					<NavLink
						to="/search"
						icon="search"
						label="Search"
						active={currentPath === "/search"}
					/>
				)}
			</div>
		</nav>
	);
};

export default BottomNavigation;
