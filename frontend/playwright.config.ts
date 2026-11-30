import { defineConfig, devices } from '@playwright/test'

const slowMo = Number(process.env.SLOWMO ?? 0)
const recordVideo = process.env.PW_VIDEO === '1'
const isFullHD = process.env.PW_FULLHD === '1'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: 'http://127.0.0.1:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    viewport: isFullHD ? { width: 1920, height: 1080 } : undefined,
    launchOptions: {
      slowMo,
      args: isFullHD ? ['--start-maximized'] : [],
    },
    video: recordVideo
      ? {
          mode: 'on',
          size: isFullHD ? { width: 1920, height: 1080 } : { width: 1280, height: 720 },
        }
      : 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5173',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 60 * 1000,
  },
})

