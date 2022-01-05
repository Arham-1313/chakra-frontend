export const BaseAPIUrl = () => {
  return 'http://localhost:3000/api/generator/'
}

export const getPageJsonAPI = id => {
  return `${BaseAPIUrl()}xml_pages/${id}/`
}

export const getHomepageAPI = () => {
  return `${BaseAPIUrl()}home/`
}

export const getPreviewPageUrl = pageId => {
  return `${BaseAPIUrl()}preview?xml_page_pk=${pageId}`
}

export const getLinkForPageUrl = pageId => {
  return `${BaseAPIUrl()}xml_pages/${pageId}/page_info/`
}

export const getPageActivityAPI = id => {
  return `${BaseAPIUrl()}xml_pages/${id}/get_logs/`
}
export const getPageMaintainersAPI = id => {
  return `${BaseAPIUrl()}xml_pages/${id}/get_page_maintainers/`
}

export const basePageFileAPI = () => {
  return `${BaseAPIUrl()}image/`
}

export const getPageFileAPI = id => {
  return `${basePageFileAPI()}?xml_page_pk=${id}`
}
export const getDeletePageFileAPI = (file, pageId) => {
  return `${basePageFileAPI()}?xml_page_pk=${pageId}&image_name=${file.label}`
}
