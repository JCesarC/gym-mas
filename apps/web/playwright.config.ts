import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4273',
    channel: 'chrome',
    viewport: { width: 360, height: 740 },
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: true,
    locale: 'es-MX',
  },
  projects: [
    { name: 'light', use: { colorScheme: 'light' } },
    { name: 'dark', use: { colorScheme: 'dark' } },
    {
      name: 'desktop',
      use: {
        colorScheme: 'dark',
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
        hasTouch: false,
        isMobile: false,
      },
    },
  ],
  webServer: {
    command:
      'vite build --outDir .e2e/dist && vite preview ' +
      '--outDir .e2e/dist --host 127.0.0.1 --port 4273 ' +
      '--strictPort --bypass-lock',
    url: 'http://127.0.0.1:4273',
    reuseExistingServer: false,
  },
});
