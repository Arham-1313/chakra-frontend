import axios from 'axios'

export const apiClient = axios.create({
  withCredentials: true,
})

apiClient.interceptors.request.use((config) => {
  if (typeof document !== 'undefined') {
    const cookie = document.cookie.split('; ').find((row) => row.startsWith('chakra_csrftoken='))
    if (cookie) {
      config.headers['X-CSRFToken'] = cookie.split('=')[1]
    }
  }
  return config
})
