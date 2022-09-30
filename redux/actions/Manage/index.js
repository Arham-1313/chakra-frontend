import { apiClient } from '../../../src/utils/apiClient'
import {
  GET_PAGE_ACTIVITY,
  GET_PAGE_FILES,
  GET_PAGE_MAINTAINERS,
  SET_MANAGE_PAGE_JSON,
  SET_PAGE_JSON,
<<<<<<< HEAD
=======
  GET_ALL_SHORTURLS
>>>>>>> Add screens for SubDomain and Short-URL
} from '../../types'
import {
  basePageFileAPI,
  createShortURLAPI,
  getDeletePageFileAPI,
  getPageActivityAPI,
  getPageFileAPI,
  getPageJsonAPIUrl,
<<<<<<< HEAD
  getPageMaintainersAPI,
  updatePageHeadApi,
=======
  getPageMaintainersAPI, 
  getShortURLSAPI, 
  getSubdomainAvailabilityURL, 
  updatePageHeadApi
>>>>>>> Add screens for SubDomain and Short-URL
} from '../../../urls'
import { getPageInfo } from '../Common'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data,
  }
}

export const getPageActivities = (id, params) => {
  const url = getPageActivityAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        const getTime = activity => {
          return new Date(activity.time).getTime()
        }
        res.data.sort((a, b) =>
          getTime(a) > getTime(b) ? -1 : getTime(a) > getTime(b) ? 1 : 0
        )
        dispatch(apiDispatch(GET_PAGE_ACTIVITY, res.data))
      })
      .catch(error => {})
  }
}
export const getPageMaintainers = id => {
  const url = getPageMaintainersAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_PAGE_MAINTAINERS, res.data))
      })
      .catch(error => {})
  }
}

export const getPageFiles = id => {
  const url = getPageFileAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_PAGE_FILES, res.data.images))
      })
      .catch(error => {})
  }
}

export const createPageFile = (data, callback) => {
  const url = basePageFileAPI()
  return (dispatch, getState) => {
    apiClient
      .post(url, data)
      .then(res => {
        const oldFiles = getState().manage.files
        const newFiles = [...oldFiles, res.data.image]
        dispatch(apiDispatch(GET_PAGE_FILES, newFiles))
      })
      .catch(error => {})
  }
}
export const deletePageFile = (file, pageId) => {
  return (dispatch, getState) => {
    const url = getDeletePageFileAPI(file, pageId)
    apiClient
      .delete(url, { withCredentials: true })
      .then(res => {
        const oldFiles = getState().manage.files
        const newFiles = oldFiles.filter(
          oldFile => oldFile.label !== file.label
        )
        dispatch(apiDispatch(GET_PAGE_FILES, newFiles))
      })
      .catch(error => {})
  }
}

export const getManagePageJson = (pageId, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getPageJsonAPIUrl(pageId))
      dispatch(apiDispatch(SET_MANAGE_PAGE_JSON, res.data.json))
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}

export const updateManagePageJson = (
  pageId,
  title,
  description,
  search_keywords,
  callback = () => {}
) => {
  return async dispatch => {
    try {
      const res = await apiClient.put(updatePageHeadApi(pageId), {
        title: title,
        description: description,
        search_keywords: search_keywords,
      })
      dispatch(apiDispatch(SET_PAGE_JSON, res.data.json))
      dispatch(getPageInfo(pageId))
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}
export const createShortURL = (pageId, shorturl, callback = () => {}) => {
  return async dispatch => {
    try {
      console.log("jjhljhjlhljhljljhjlhjlh")
      const res = await apiClient.create(createShortURLAPI(pageId), {
        shorturl: shorturl,
      })
      dispatch(apiDispatch(GET_ALL_SHORTURLS, res.data))
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}

export const deletePage = (id, callback) => {
  return dispatch => {
    apiClient
      .delete(getPageJsonAPIUrl(id))
      .then(res => {
        callback(res.status)
      })
      .catch(err => {
        callback(err)
      })
  }
}

export const getShortURLS = id => {
  console.log("here in url")
  const url = getShortURLSAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        console.log(res)
        dispatch(apiDispatch(GET_ALL_SHORTURLS, res))
      })
      .catch(error => {console.log(error)})
  }
}


///exported afterwards to different file
export const getSubdomainAvailability = (id, callback) => {
  return dispatch => {
    apiClient
      .get(getSubdomainAvailabilityURL(), {
        params: {
          folder_pk: id
        }
      })
      .then(res => {
        callback(res.data)
      })
      .catch(err => {
        console.log(err)
      })
  }
}

///exported afterwards to different file
export const getSubDomain = (id, callback) => {
  return dispatch => {
    apiClient
      .get(getSubdomainAvailabilityURL(), {
        params: {
          folder_pk: id
        }
      })
      .then(res => {
        callback(res.data)
      })
      .catch(err => {
        console.log(err)
      })
  }
}

export const createEditSubdomain = (already,data, callback) => {
  if(already){
    return dispatch => {
      apiClient
        .put(getSubdomainAvailabilityURL(),data)
        .then(res => {
          callback(res.status)
        })
        .catch(err => {
          callback(err)
        })
    }
  }
  else{
      return dispatch => {
        apiClient
          .create(getSubdomainAvailabilityURL(),data)
          .then(res => {
            callback(res.status)
          })
          .catch(err => {
            callback(err)
          })
      }
  }
}
