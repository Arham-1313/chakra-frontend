const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:3000' },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'yarn start',
    url: 'http://localhost:3000/login/',
    reuseExistingServer: !process.env.CI
  }
})
