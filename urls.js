export const BaseAPIUrl = () => {
  return '/api'
}

export const BaseCMSUserAPIUrl = () => {
  return `${BaseAPIUrl()}/cms_auth`
}

export const BaseGeneratorAPIUrl = () => {
  return `${BaseAPIUrl()}/generator`
}

// Login and Auth related URLs

export const whoAmiAPIUrl = () => {
  return `${BaseCMSUserAPIUrl()}/whoami`
}

// Edit Page URLs
export const getPageJsonAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/`
}

export const getPublishAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/publish_page/`
}

// Add Page Modal URLs
export const getValidNodesAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/valid_nodes/`
}

export const getUserSearchAPIUrl = searchKeyword => {
  return `${BaseCMSUserAPIUrl()}/search_user?search=${searchKeyword}`
}

export const getAddPageAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/`
}

export const getLogoutAPIUrl = () => {
  return `${BaseCMSUserAPIUrl()}/logout/`
}

export const getWhoAmIAPIUrl = () => {
  return `${BaseCMSUserAPIUrl()}/whoami/`
}

export const getOauthAPIUrl = code => {
  return `${BaseCMSUserAPIUrl()}/oauth_redirect/?code=${code}`
}

export const getHomepageAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/home/`
}

export const getPreviewPageUrl = pageId => {
  return `${BaseGeneratorAPIUrl()}/preview?xml_page_pk=${pageId}`
}

export const getLinkForPageUrl = pageId => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${pageId}/page_info/`
}

export const getPageActivityAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/get_logs/`
}
export const getPageMaintainersAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/get_page_maintainers/`
}

export const basePageFileAPI = () => {
  return `${BaseGeneratorAPIUrl()}/image/`
}

export const getPageFileAPI = id => {
  return `${basePageFileAPI()}?xml_page_pk=${id}`
}
export const getDeletePageFileAPI = (file, pageId) => {
  return `${basePageFileAPI()}?xml_page_pk=${pageId}&image_name=${file.label}`
}

export const createDuplicateNodeAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/duplicate_page/`
}
