import React from "react";
import { Link } from "react-router-dom";

const NavLink = ({ to, icon, label, active }) => (
	<Link
		to={to}
		aria-current={active ? "page" : undefined}
		className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 group relative ${active ? "text-primary" : "text-gray-400 dark:text-gray-500 hover:text-primary"}`}
	>
		<div
			className={`absolute top-0 w-12 h-0.5 bg-primary rounded-b-full transition-all duration-300 ${active ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
		/>
		<span
			className={`material-icons-round text-2xl mb-0.5 transition-transform duration-200 ${active ? "-translate-y-0.5" : "group-hover:scale-110"}`}
		>
			{icon}
		</span>
		<span
			className={`text-[10px] font-medium transition-all ${active ? "font-bold" : ""}`}
		>
			{label}
		</span>
	</Link>
);

export default NavLink;
