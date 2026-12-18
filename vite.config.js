import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = import.meta.dirname;

// Lets /onboarding open the onboarding page while testing on your computer (npm run dev).
// Netlify already does this on the live site.
const onboardingPage = {
  name: 'onboarding-page',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/onboarding' || req.url === '/onboarding/') req.url = '/onboarding/index.html';
      next();
    });
  },
};

// Two pages from your Hook House design:
//   /     index.html     desktop design
//   /m/   m/index.html   mobile design (phones are sent here automatically)
export default defineConfig({
  plugins: [onboardingPage, react()],
  build: {
    // target: left at Vite's default (modern 'baseline-widely-available', i.e. ES2020+), which is smaller than forcing es2018.
    cssCodeSplit: true,
    sourcemap: false,
    // Inline only tiny assets; larger ones stay as cacheable files.
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        desktop: resolve(root, 'index.html'),
        mobile: resolve(root, 'm/index.html'),
      },
      output: {
        // React + ReactDOM in their own long-cacheable chunk, shared by / and /m/.
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'vendor-react';
        },
      },
    },
  },
});
