import { apiClient } from '../../../src/utils/apiClient.js'
import {
  confmanShorturl,
  confmanShorturlApprove,
  confmanShorturlReject,
  deleteUpdateShortURLAPI,
  getLinkForPageUrl
} from '../../../urls'
import {
  GET_SHORTURLS,
  APPROVE_SHORTURLS,
  DENY_SHORTURLS,
  GET_PAGE_LINKS
} from '../../types.js'

export const fetchShorturls = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(confmanShorturl())
      const data = res.data
      dispatch({ type: GET_SHORTURLS, payload: data })
      callback(res.status)
    } catch (err) {
      console.log(err)
      callback(err)
    }
  }
}

export const fetchPageLink = (index, id) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getLinkForPageUrl(id))
      const data = res.data
      data['index'] = index
      dispatch({ type:GET_PAGE_LINKS, payload: data })
    } catch ({ response }) {
      console.log(response)
    }
  } 
}

export const approveShorturls = (id, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(confmanShorturlApprove(id))
      const data = res.data
      dispatch({ type: APPROVE_SHORTURLS, payload: data })
      callback(res)
    } catch ({ response }) {
      console.log(response)
      callback(response)
    }
  }
}

export const denyShorturls = (id, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(confmanShorturlReject(id))
      const data = res.data
      dispatch({ type: DENY_SHORTURLS, payload: data })
      callback(res)
    } catch ({ response }) {
      console.log(response)
      callback(response)
    }
  }
}

export const deleteShorturl = (id, callback) => {
  return dispatch => {
    apiClient
      .delete(deleteUpdateShortURLAPI(id))
      .then(res => {
        callback(res)
      })
      .catch(error => {
        console.log(error)
      })
  }
}

export const updateShorturl = (id, data, callback) => {
  return dispatch => {
    apiClient
      .patch(deleteUpdateShortURLAPI(id), data)
      .then(res => {
        callback(res)
      })
      .catch(error => {
        console.log(error.response)
        callback(error.response)
      })
  }
}
