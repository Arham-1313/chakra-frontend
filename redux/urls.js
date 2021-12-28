export const BaseAPIUrl = () => {
  return 'http://localhost:8000/generator/'
}

export const getPageJsonAPI = id => {
  return `${BaseAPIUrl()}xml_pages/${id}/`
}
