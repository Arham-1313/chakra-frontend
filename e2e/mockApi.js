const USER = { id: 1, is_chakra_admin: false, is_josh_user: false }

const page = (id, title, link = '') => ({
  id,
  title,
  status: 'draft',
  link,
  can_duplicate: false
})

const ALPHA_LANDING_LINK = 'https://iitr.ac.in/alpha/landing'

const folder = (id, name) => ({ id, folder_name: name })

const NODES = {
  1: { id: 1, folder_name: 'Alpha', folders: [folder(2, 'Alpha Docs')], pages: [page(10, 'Alpha Landing', ALPHA_LANDING_LINK)] },
  2: { id: 2, folder_name: 'Alpha Docs', folders: [], pages: [] },
  5: { id: 5, folder_name: 'Beta', folders: [folder(6, 'Beta Docs')], pages: [page(11, 'Beta Landing')] },
  6: { id: 6, folder_name: 'Beta Docs', folders: [], pages: [] }
}

const ROOTS = [folder(1, 'Alpha'), folder(5, 'Beta')]

// Reports the viewport it is rendered in so tests can assert on it.
const PREVIEW_HTML = `<!doctype html><body style="margin:0">
<p id="w"></p><div style="width:100%;height:50px;background:#ccc"></div>
<script>document.getElementById('w').textContent = String(window.innerWidth)</script>`

const PAGE_INFO = { parents: '/Alpha', title: 'Alpha Landing', link: '' }
const EDIT_PAGE_FIXTURE = require('./fixtures/editPage')

const menuItem = (link, rest = {}) => ({ link, ...rest })

const MENU = [
  { Home: menuItem('https://iced.iitr.ac.in/', { hidden: 'False' }) },
  {
    'Dam Chat': menuItem('#', {
      hidden: 'False',
      sub_menu: [
        { Explorer: menuItem('#', { sub_menu: [{ Map: menuItem('/map') }] }) },
        { Archive: menuItem('/archive') }
      ]
    })
  },
  { 'Talks/Seminars': menuItem('/talks', { hidden: 'True', sub_menu: [{ Past: menuItem('/past') }] }) }
]

const menuDetail = (id, request) => ({
  id,
  menu: request.method() === 'PUT' ? request.postDataJSON().menu : MENU
})

const ROUTES = [
  [/\/generator\/menu\/$/, () => [{ id: 7, folder: 'ICED' }]],
  [/\/generator\/menu\/(\d+)\/?$/, menuDetail],
  [/\/chakra_auth\/whoami\/$/, () => USER],
  [/\/user_permissions\/get_folders\/$/, () => ROOTS],
  [/\/generator\/node\/(\d+)\/$/, id => NODES[id]],
  [/\/generator\/xml_pages\/\d+\/page_info\/$/, () => PAGE_INFO],
  [/\/generator\/preview$/, () => PREVIEW_HTML]
]

async function mockApi (page, { loggedIn = true } = {}) {
  let pageJson = structuredClone(EDIT_PAGE_FIXTURE.json)

  await page.route('**/api/**', route => {
    const { pathname } = new URL(route.request().url())
    if (!loggedIn) return route.fulfill({ status: 403, json: {} })
    if (/\/generator\/xml_pages\/\d+\/eng\/?$/.test(pathname)) {
      return route.fulfill({ json: { json: pageJson } })
    }
    if (/\/generator\/xml_pages\/\d+\/?$/.test(pathname)) {
      if (route.request().method() === 'PUT') {
        pageJson = route.request().postDataJSON().page_data
      }
      return route.fulfill({ json: { body_id: EDIT_PAGE_FIXTURE.body_id, json: pageJson } })
    }
    for (const [pattern, body] of ROUTES) {
      const match = pathname.match(pattern)
      if (!match) continue
      const data = body(match[1], route.request())
      return typeof data === 'string'
        ? route.fulfill({ contentType: 'text/html', body: data })
        : route.fulfill({ json: data })
    }
    return route.fulfill({ status: 404, json: {} })
  })
}

module.exports = { mockApi, MENU, ALPHA_LANDING_LINK }
