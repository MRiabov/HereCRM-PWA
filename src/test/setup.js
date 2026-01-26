import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Fix for "@vitejs/plugin-react can't detect preamble"
// This usually happens when the HMR/Fast Refresh code is included in tests
globalThis.__vite_plugin_react_preamble_installed__ = true;

// Mock window.alert
global.alert = vi.fn();

// Mock URL.createObjectURL and other browser APIs if needed
global.URL.createObjectURL = vi.fn();