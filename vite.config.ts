import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/everyday-tool-redesign-clinic/',
  plugins: [react()],
});
