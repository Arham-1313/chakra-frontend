import { apiClient } from './apiClient'
import { OAUTH, WHOAMI } from './backend_urls'

async function getUser(code) {
  let log = false
  let user = null
  if (code !== undefined && code !== null) {
    user = await apiClient
      .get(`${OAUTH.concat(code)}`, { withCredentials: true })
      .then(res => {
        return res.data.user
      })
      .catch(err => {
        console.log(err)
        return null
      })
    if (user !== null) {
      log = true
    }
  } else {
    await apiClient
      .get(`${WHOAMI}`, { withCredentials: true })
      .then(res => {
        if (res.status === 200) {
          user = res.data
          log = true
        } else {
          log = false
          user = null
        }
      })
      .catch(err => {
        log = false
        user = null
        console.log(err)
      })
  }
  const payload = {
    user: user,
    log: log,
  }
  return payload
}

export default getUser
