const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test.beforeEach(async ({ page }) => {
  await mockApi(page)
})

test('a failed root folder request shows an error toast', async ({ page }) => {
  await page.goto('/fman/')
  await expect(page.getByText('Error occurred in fetching root folders')).toBeVisible()
})

test('a failed folder request shows an error toast', async ({ page }) => {
  await page.goto('/fman/2/')
  await expect(page.getByText('Error occurred in fetching requested folder')).toBeVisible()
})
