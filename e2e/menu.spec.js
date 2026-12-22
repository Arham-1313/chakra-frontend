const { test, expect } = require('@playwright/test')
const { mockApi, MENU } = require('./mockApi')

const [home, damChat, talks] = MENU
const homeSaved = { Home: { ...home.Home, sub_menu: [] } }

test.use({ viewport: { width: 1440, height: 1200 } })

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.goto('/menu/')
  await choose(page, 0, 'ICED')
})

async function choose (page, index, option) {
  await page.locator('.MuiSelect-select').nth(index).click()
  await page.getByRole('option', { name: option, exact: true }).click()
}

const openMainTabs = page => choose(page, 1, 'Main menu tabs')

const row = (page, title) => page.locator(`[id="${title}"]`)

const savedMenu = async (page, action) => {
  const [request] = await Promise.all([
    page.waitForRequest(request => request.method() === 'PUT'),
    action()
  ])
  await expect(page.getByText('Menu updated')).toBeVisible()
  return request.postDataJSON().menu
}

const countSaves = page => {
  const saves = []
  page.on('request', request => request.method() === 'PUT' && saves.push(request))
  return saves
}

const editRow = async (page, title, values) => {
  await row(page, title).locator('svg').first().click()
  const inputs = page.locator('.MuiOutlinedInput-input[type=text]')
  for (const [index, value] of values.entries()) await inputs.nth(index).fill(value)
}

const saveRow = (page, title) => row(page, title).locator('svg').first().click()

const create = async (page, title, link) => {
  const inputs = page.locator('.MuiFilledInput-input')
  await inputs.nth(0).fill(title)
  await inputs.nth(1).fill(link)
  await page.getByRole('button', { name: 'Create Node' }).click()
}

test('a main tab is renamed and keeps its sub menu', async ({ page }) => {
  await openMainTabs(page)
  await editRow(page, 'Dam Chat', ['Tools'])
  const menu = await savedMenu(page, () => saveRow(page, 'Dam Chat'))
  expect(menu).toEqual([homeSaved, { Tools: damChat['Dam Chat'] }, talks])
})

test('a new main tab is added without losing the others', async ({ page }) => {
  await openMainTabs(page)
  const menu = await savedMenu(page, () => create(page, 'People', '/people'))
  const people = { People: { link: '/people', hidden: 'False', sub_menu: [] } }
  expect(menu).toEqual([homeSaved, damChat, talks, people])
})

test('a main tab is deleted only after confirming', async ({ page }) => {
  const saves = countSaves(page)
  await openMainTabs(page)
  await row(page, 'Dam Chat').locator('svg').nth(1).click()
  await expect(page.getByRole('dialog', { name: 'Remove tab' })).toBeVisible()
  await expect(page.getByText('Its sub menu will be removed too.')).toBeVisible()
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
  expect(saves).toHaveLength(0)

  await row(page, 'Dam Chat').locator('svg').nth(1).click()
  const menu = await savedMenu(page, () => page.getByRole('button', { name: 'Remove' }).click())
  expect(menu).toEqual([homeSaved, talks])
})

test('main tabs are reordered, including the first one', async ({ page }) => {
  await openMainTabs(page)
  await page.locator('[data-rbd-drag-handle-draggable-id="Home"]').first().focus()
  const menu = await savedMenu(page, async () => {
    await page.keyboard.press('Space')
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(300)
    await page.keyboard.press('Space')
  })
  expect(menu).toEqual([damChat, homeSaved, talks])
})

test('a main tab is hidden', async ({ page }) => {
  await openMainTabs(page)
  const menu = await savedMenu(page, () => row(page, 'Home').getByRole('checkbox').check())
  expect(menu[0]).toEqual({ Home: { ...homeSaved.Home, hidden: 'True' } })
})

test('empty and repeated tab names are not saved', async ({ page }) => {
  const saves = countSaves(page)
  await openMainTabs(page)
  await create(page, 'Home', '/home')
  await expect(page.getByText('Node with same name already exists')).toBeVisible()
  await editRow(page, 'Dam Chat', [' '])
  await saveRow(page, 'Dam Chat')
  await expect(page.getByText('Node name cannot be empty')).toBeVisible()
  expect(saves).toHaveLength(0)
})

test('the reason is shown when the server rejects a menu', async ({ page }) => {
  await openMainTabs(page)
  await page.route('**/generator/menu/7', route =>
    route.fulfill({ status: 400, json: { menu: ['The tab "Home" needs a link'] } })
  )
  await create(page, 'People', '/people')
  await expect(page.getByText('The tab "Home" needs a link')).toBeVisible()
})

test('renaming an item twice inside a tab keeps the items under it', async ({ page }) => {
  await choose(page, 1, 'Dam Chat')
  await page.getByRole('button', { name: 'View menu items' }).click()
  await editRow(page, 'Explorer', ['Atlas'])
  await savedMenu(page, () => saveRow(page, 'Explorer'))
  await editRow(page, 'Atlas', ['Viewer'])
  const menu = await savedMenu(page, () => saveRow(page, 'Atlas'))
  const [explorer, archive] = damChat['Dam Chat'].sub_menu
  expect(menu[1]['Dam Chat'].sub_menu).toEqual([{ Viewer: explorer.Explorer }, archive])
})

test('a tab with a slash in its name can be opened', async ({ page }) => {
  await choose(page, 1, 'Talks/Seminars')
  await page.getByRole('button', { name: 'View menu items' }).click()
  await expect(row(page, 'Past')).toBeVisible()
})
