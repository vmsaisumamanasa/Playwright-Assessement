
import { defineConfig } from '@playwright/test';
const capabilities = (browser, os) => ({
  browserName: browser,
  'LT:Options': {
    platform: os,
    browserVersion: 'latest',
    build: 'Playwright Assignment',
    name: 'Simple Form Test',
    user: 'vmsaisumamanasa',
    accessKey: 'LT_JbJM1ucmpIdpwBlOWjXTrVSJbEuXcHmnRBkK3Nfhjcza3VE',
    network: true,
    video: true,
    console: true,
    terminal: true
  }
});

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,

  use: {
    headless: false,
    trace: 'on',
    video: 'off' 
  },

  projects: [
    {
      name: 'Chromium-Windows',
      use: {
        browserName: 'chromium',
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities('pw-chromium', 'Windows 10')))}`
        }
      }
    },
    {
      name: 'Chromium-macOS',
      use: {
        browserName: 'chromium',
        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities('pw-chromium', 'macOS Monterey')))}`
        }
      }
    }
  ]
});

