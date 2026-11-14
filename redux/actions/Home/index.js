import { apiClient } from '../../../src/utils/apiClient'
import { GET_ROOT_NODES, SET_ACTIVE_NODE, NODE_REQUESTED, NODE_LOADED, NODE_FAILED, CREATE_PAGE } from '../../types'
import {
  getNodeDataUrl,
  getRootNodesAPIUrl,
  duplicatePageAPIUrl,
  getAddPageAPIUrl,
  getAllNodesAPIUrl,
  getTemplatesAPIUrl,
  publishAllPagesUrl,
  getPublishStateUrl,
  FILE_APIS,
  FOLDER_APIS
} from '../../../urls'

export const getRootNodes = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getRootNodesAPIUrl())
      dispatch({ type: GET_ROOT_NODES, payload: res.data })
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}

export const getAllNodes = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllNodesAPIUrl())
      callback(res)
    } catch (err) {
      callback(err)
    }
  }
}

export const setActiveNode = (activeNode, callback) => {
  return async dispatch => {
    dispatch({ type: SET_ACTIVE_NODE, payload: activeNode })
    callback(200)
  }
}

export const fetchNode = id => {
  return async dispatch => {
    dispatch({ type: NODE_REQUESTED, id })
    try {
      const res = await apiClient.get(getNodeDataUrl(id))
      dispatch({ type: NODE_LOADED, payload: res.data })
    } catch (err) {
      dispatch({ type: NODE_FAILED, id })
    }
  }
}

export const duplicatePage = (pageId, title, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(duplicatePageAPIUrl(pageId), {
        title: title,
      })
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const createPage = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(getAddPageAPIUrl(), data)
      dispatch({ type: CREATE_PAGE, payload: res.data })
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const createNode = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(FOLDER_APIS.create_node, data)
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}
export const createStaticNode = (id, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.get(`${FOLDER_APIS.folderItem}/${id}/${FOLDER_APIS.create_static}`)
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const getTemplates = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getTemplatesAPIUrl())
      callback(res)
    } catch (err) {
      callback(err)
    }
  }
}

export const publishAll = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(publishAllPagesUrl(), data)
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const getPublishState = (id, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.get(getPublishStateUrl(id))
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}
