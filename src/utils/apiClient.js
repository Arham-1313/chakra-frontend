import axios from 'axios'

// No default Content-Type: axios 1.x sends objects as JSON by itself, and a fixed
// JSON header would make it serialise FormData uploads to JSON instead of multipart.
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
