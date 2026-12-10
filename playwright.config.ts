import { defineConfig, devices } from '@playwright/test';

// Tests sur le build de production (vite build + vite preview), plus proche de Cloudflare que le serveur de dev.
// Plusieurs worktrees en parallèle : PORT=4174 npx playwright test
// Tester une preview Cloudflare : BASE_URL=<url de la preview> npx playwright test
const PORT = Number(process.env.PORT) || 4173; // PORT vide ou invalide : port par défaut
const BASE_URL = process.env.BASE_URL;

// Formulaire de contact : le build de test renseigne une clé Turnstile (la clé de test publique de Cloudflare) et
// remplace le script Turnstile par un faux, sans réseau : il donne un jeton, ou appelle error-callback si la page a posé
// window.__turnstileFail. L'envoi (POST /api/contact) est intercepté dans les tests.
const TURNSTILE_STUB = `(function(){var o;function go(){setTimeout(function(){window.__turnstileFail?o['error-callback']():o.callback('test-token')},0)}window.turnstile={render:function(e,p){o=p;go();return 'w'},reset:function(){go()},remove:function(){}}})()`;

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
        env: {
          VITE_TURNSTILE_SITEKEY: '1x00000000000000000000AA',
          VITE_TURNSTILE_SRC: `data:text/javascript,${encodeURIComponent(TURNSTILE_STUB)}`,
        },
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
