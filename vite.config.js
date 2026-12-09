import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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
    rollupOptions: {
      input: {
        desktop: resolve(__dirname, 'index.html'),
        mobile: resolve(__dirname, 'm/index.html'),
      },
    },
  },
});