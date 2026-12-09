import { defineConfig, devices } from '@playwright/test';

// Tests sur le build de production (vite build + vite preview), plus proche de Cloudflare que le serveur de dev.
// Plusieurs worktrees en parallèle : PORT=4174 npx playwright test
// Tester une preview Cloudflare : BASE_URL=<url de la preview> npx playwright test
const PORT = Number(process.env.PORT) || 4173; // PORT vide ou invalide : port par défaut
const BASE_URL = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results/artifacts',
  fullyParallel: true,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL ?? `http://localhost:${PORT}`,
    locale: 'fr-FR', // le site choisit la langue d'après le navigateur : français par défaut dans les tests
    trace: 'retain-on-failure',
  },
  webServer: BASE_URL
    ? undefined
    : {
        command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: false, // évite de tester par erreur le serveur d'un autre worktree
        timeout: 180_000,
      },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile-android', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-ios', use: { ...devices['iPhone 14'] } },
  ],
});
