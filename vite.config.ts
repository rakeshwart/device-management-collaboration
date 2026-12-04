import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const pagesRepoName =
  process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'device-management-collaboration';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? `/${pagesRepoName}/` : '/',
  plugins: [react(), tailwindcss()],
});
