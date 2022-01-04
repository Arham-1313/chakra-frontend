export const BaseAPIUrl = () => {
  return 'http://localhost:3000/api'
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
export const getPageJsonAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/`
}

// Add Page Modal URLs
export const getValidNodesAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/valid_nodes/`
}

export const getUserSearchAPIUrl = searchKeyword => {
  return `${BaseCMSUserAPIUrl()}/search_user/?search=${searchKeyword}`
}

export const getAddPageAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/`
}
