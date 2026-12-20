export const LOGIN_STATE_KEY = 'chakra_login_state'
export const LOGIN_STATE_HEADER = 'X-Chakra-Login-State'

const browserStorage = () => window.sessionStorage

export function createLoginState (storage = browserStorage()) {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  const state = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  storage.setItem(LOGIN_STATE_KEY, state)
  return state
}

// The stored value is single use: it is cleared whether or not it matches.
export function consumeLoginState (returned, storage = browserStorage()) {
  const expected = storage.getItem(LOGIN_STATE_KEY)
  storage.removeItem(LOGIN_STATE_KEY)
  return Boolean(expected) && returned === expected
}
