const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test.beforeEach(async ({ page }) => {
  await mockApi(page)
})

test('a section opens with its root folder expanded and children visible', async ({ page }) => {
  await page.goto('/home/1/')
  await expect(page.getByText('Alpha Docs')).toBeVisible()
  await expect(page.getByText('Alpha Landing')).toBeVisible()
})

test('switching sections expands the new root', async ({ page }) => {
  await page.goto('/home/1/')
  await expect(page.getByText('Alpha Landing')).toBeVisible()
  await page.getByRole('link', { name: 'Beta' }).click()
  await expect(page.getByText('Beta Docs')).toBeVisible()
  await expect(page.getByText('Beta Landing')).toBeVisible()
})

test('clicking the root collapses it', async ({ page }) => {
  await page.goto('/home/1/')
  await expect(page.getByText('Alpha Landing')).toBeVisible()
  await page.getByText('Alpha', { exact: true }).last().click()
  await expect(page.getByText('Alpha Landing')).toBeHidden()
})
