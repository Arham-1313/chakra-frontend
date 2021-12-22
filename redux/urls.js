export const BaseAPIUrl = () => {
  return 'http://localhost:8000/cms_auth/'
}

export const getPageJsonAPI = id => {
  return `${BaseAPIUrl()}xml_pages/${id}/`
}
