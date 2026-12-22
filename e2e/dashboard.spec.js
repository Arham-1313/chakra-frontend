const { test, expect } = require('@playwright/test')
const { mockApi, ALPHA_LANDING_LINK } = require('./mockApi')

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

test('a page link is copied with the keyboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/home/1/')
  const copy = page.getByRole('button', { name: 'Copy link to Alpha Landing' })
  await copy.focus()
  await expect(copy).toBeFocused()
  await expect(page.getByText('Copied!')).toBeHidden()

  await page.keyboard.press('Enter')
  await expect(copy).toHaveText('Copied!')
  await expect(page.getByRole('status')).toHaveText('Link copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(ALPHA_LANDING_LINK)
  await expect(copy).toBeFocused()
  await expect(page.getByText('Copied!')).toBeHidden()
})

test('a page without a link has no copy button and never says it was copied', async ({ page }) => {
  await page.goto('/home/5/')
  await expect(page.getByText('Beta Landing')).toBeVisible()
  await expect(page.getByRole('button', { name: /Copy link/ })).toHaveCount(0)
  await expect(page.getByText('Copied!')).toBeHidden()
})
