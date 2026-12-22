const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test.use({ viewport: { width: 1440, height: 1200 } })

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.goto('/edit/10/')
  await expect(page.getByText('Page Index')).toBeVisible()
  await expect(page.getByText('Welcome (FullWidthContainer)')).toBeVisible()
})

async function expandSection (page) {
  await page.getByRole('button', { name: 'Expand' }).first().click()
}

async function capturePutBody (page, action) {
  const [request] = await Promise.all([
    page.waitForRequest(req => req.method() === 'PUT' && req.url().includes('/generator/xml_pages/10/')),
    action()
  ])
  return request.postDataJSON().page_data
}

test('loads /edit/<id>/ and shows fixture components in Page Index', async ({ page }) => {
  await expect(page.getByText('Welcome (FullWidthContainer)')).toBeVisible()
  await expandSection(page)
  await expect(page.getByText('Welcome (TitleBar)')).toBeVisible()
  await expect(page.getByText('Iframe', { exact: true })).toBeVisible()
})

test('clicking a component in the tree opens its form on the right', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await expect(page.getByText('Title Bar')).toBeVisible()
  await expect(page.locator('textarea[name="leftTitle"]')).toHaveValue('Welcome')
})

test('editing a text field and saving sends updated text in PUT body', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('About Chakra')

  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Save Item' }).click()
  )
  const titleBar = saved.children[1].children[2].children[0]
  expect(titleBar.children[0].innerText).toBe('About Chakra')
})

test('adding a new section places it last before Footer in Body', async ({ page }) => {
  await page.getByRole('button', { name: 'Add New Section' }).click()
  await expect(page.getByRole('dialog', { name: 'Add new section:' })).toBeVisible()
  await page.locator('button[name="HalfWidthContainer"]').click()

  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Create new section' }).click()
  )
  const bodyChildren = saved.children[1].children
  expect(bodyChildren[bodyChildren.length - 1].label).toBe('Footer')
  expect(bodyChildren[bodyChildren.length - 2].label).toBe('HalfWidthContainer')
})

test('deleting a component through the confirm dialog removes it from PUT body', async ({ page }) => {
  await expandSection(page)
  // DeleteIcon renders an unlabelled <svg> inside the CSS-module rowContents toolbar; narrowest selector until a11y adds a button name.
  const iframeRow = page.locator('[class*="rowContents"]', { hasText: 'Iframe' })
  await iframeRow.locator('svg').last().click()

  await expect(page.getByRole('heading', { name: 'Remove Iframe' }).last()).toBeVisible()
  const saved = await capturePutBody(page, () =>
    page.getByRole('button', { name: 'Remove' }).last().click()
  )
  const sectionChildren = saved.children[1].children[2].children
  expect(sectionChildren.some(child => child.label === 'Iframe')).toBe(false)
})

test('shows saving overlay while a delayed PUT is in flight', async ({ page }) => {
  await expandSection(page)
  await page.getByText('Welcome (TitleBar)').click()
  await page.locator('textarea[name="leftTitle"]').fill('Delayed Save')

  let releaseSave
  const saveGate = new Promise(resolve => {
    releaseSave = resolve
  })

  await page.route('**/api/generator/xml_pages/10/**', async route => {
    if (route.request().method() === 'PUT') {
      await saveGate
      return route.fulfill({
        json: { body_id: '2', json: route.request().postDataJSON().page_data }
      })
    }
    return route.fallback()
  })

  await page.getByRole('button', { name: 'Save Item' }).click()
  await expect(page.getByText('Saving…')).toBeVisible()

  releaseSave()
  await expect(page.getByText('Saving…')).toBeHidden()
})
