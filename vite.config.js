import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Two pages from your Hook House design:
//   /     index.html     desktop design
//   /m/   m/index.html   mobile design (phones are sent here automatically)
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        desktop: resolve(__dirname, 'index.html'),
        mobile: resolve(__dirname, 'm/index.html'),
      },
    },
  },
});
