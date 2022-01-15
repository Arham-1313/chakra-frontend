import { apiClient } from '../../../src/utils/apiClient'
import {
  createDuplicateNodeAPI,
  getHomepageAPIUrl,
  getAddPageAPIUrl,
  getValidNodesAPIUrl
} from '../../../urls'
import * as types from '../../types'

export const getHomepageNode = () => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getHomepageAPIUrl(), {
        withCredentials: true
      })
      dispatch({ type: types.GET_HOME_DATA, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const setActiveNode = activeNode => {
  return async dispatch => {
    try {
      dispatch({ type: types.SET_ACTIVE_NODE, payload: activeNode })
    } catch (err) {
      console.log(err)
    }
  }
}

export const createDuplicateNode = (pageId, title, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(createDuplicateNodeAPI(pageId), {
        withCredentials: true,
        title: title
      })
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const makeNewPage = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(getAddPageAPIUrl(), data, {
        withCredentials: true
      })
      callback(res)
    } catch (err) {
      callback(err.response)
    }
  }
}

export const fetchNodes = () => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getValidNodesAPIUrl(), {
        withCredentials: true
      })
      dispatch({ type: types.SET_NODES, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}
