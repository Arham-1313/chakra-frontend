const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

const REQUESTS = [
  { id: 1, user_name: 'Asha Rao', sub_domain: 'robotics', approval_status: 'Pending' },
  { id: 2, user_name: 'Vikram Shah', sub_domain: 'chess', approval_status: 'Approved' }
]

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.route('**/chakra_auth/whoami/', route =>
    route.fulfill({ json: { id: 1, is_chakra_admin: true, is_conf_admin: true } })
  )
  await page.route('**/subdomains', route => route.fulfill({ json: REQUESTS }))
  await page.goto('/cfman/subdomain/')
})

test('a list of requests is shown and hidden with the keyboard', async ({ page }) => {
  const show = page.getByRole('button', { name: 'Show pending requests' })
  await expect(show).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText('robotics')).toBeHidden()

  await show.focus()
  await page.keyboard.press('Enter')
  const hide = page.getByRole('button', { name: 'Hide pending requests' })
  await expect(hide).toBeFocused()
  await expect(hide).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('robotics')).toBeVisible()
  await expect(page.locator(`#${await hide.getAttribute('aria-controls')}`)).toContainText('robotics')

  await page.keyboard.press('Space')
  await expect(show).toHaveAttribute('aria-expanded', 'false')
  await expect(page.getByText('robotics')).toBeHidden()
})

test('each list has its own button', async ({ page }) => {
  await page.getByRole('button', { name: 'Show approved requests' }).click()
  await expect(page.getByText('chess')).toBeVisible()
  await expect(page.getByText('robotics')).toBeHidden()
  await expect(page.getByRole('button', { name: 'Show declined requests' })).toBeVisible()
})
