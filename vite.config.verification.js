import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(process.cwd(), 'verification.html'),
      }
    }
  },
  resolve: {
    alias: [
      {
        find: '@clerk/clerk-react',
        replacement: path.resolve(process.cwd(), 'src/mocks/clerk-react.jsx')
      }
    ]
  },
  server: {
    port: 3000,
    open: '/verification.html',
    host: true
  }
});
