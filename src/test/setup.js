import "@testing-library/jest-dom";
import { vi } from "vitest";

// Fix for "@vitejs/plugin-react can't detect preamble"
// This usually happens when the HMR/Fast Refresh code is included in tests
globalThis.__vite_plugin_react_preamble_installed__ = true;

// Mock environment variables
vi.stubEnv("VITE_API_BASE_URL", "http://localhost/api/v1/pwa");
vi.stubEnv("VITE_API_URL", "http://localhost/api/v1/pwa");

// Mock window.alert
global.alert = vi.fn();

// Mock URL.createObjectURL and other browser APIs if needed

global.URL.createObjectURL = vi.fn();

// Mock localStorage

const localStorageMock = (() => {
	let store = {};

	return {
		getItem: (key) => store[key] || null,

		setItem: (key, value) => {
			store[key] = value.toString();
		},

		clear: () => {
			store = {};
		},

		removeItem: (key) => {
			delete store[key];
		},
	};
})();

Object.defineProperty(window, "localStorage", {
	value: localStorageMock,
});
