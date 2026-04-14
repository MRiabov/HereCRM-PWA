import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import posthog from "posthog-js";
import { PostHogProvider } from "posthog-js/react";
import App from "./App";
import { API_BASE_URL } from "./services/api";
import "./index.css";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
	throw new Error("Missing Publishable Key");
}

if (import.meta.env.VITE_POSTHOG_KEY) {
	posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
		api_host: `${API_BASE_URL}/analytics/proxy`,
		ui_host: "https://eu.posthog.com",
		person_profiles: "identified_only",
		enable_exception_autocapture: true
	});
}

// Handle Service Worker updates
if ("serviceWorker" in navigator) {
	let refreshing = false;
	navigator.serviceWorker.addEventListener("controllerchange", () => {
		if (refreshing) return;
		refreshing = true;
		window.location.reload();
	});
}

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
			<PostHogProvider client={posthog}>
				<App />
			</PostHogProvider>
		</ClerkProvider>
	</React.StrictMode>,
);
