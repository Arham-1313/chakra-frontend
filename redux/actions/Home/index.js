import axios from 'axios'
import { createDuplicateNodeAPI, getHomepageAPIUrl } from '../../../urls'
import * as types from '../../types'

export const getHomepageNode = () => {
  return async dispatch => {
    try {
      const res = await axios.get(getHomepageAPIUrl(), {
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
      const res = await axios.post(createDuplicateNodeAPI(pageId), {
        withCredentials: true,
        title: title
      })
      callback()
    } catch (err) {
      console.log(err)
    }
  }
}
