import axios from 'axios'

import { getPageJsonAPI } from '../../urls'
import * as types from '../../types'
import { ClickAwayListener } from '@mui/material'

export const getPageJson = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await axios.get(getPageJsonAPI(pageId))
      dispatch({ type: types.GET_PAGE_JSON, payload: res.data })
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}

export const setActiveComponentId = componentId => {
  return async dispatch => {
    dispatch({ type: types.SET_COMPOENENT_ID, componentId: componentId })
  }
}

export const setPageJSON = (pageId, completeJsonData, callback) => {
  return async dispatch => {
    try {
      const res = await axios.put(getPageJsonAPI(pageId), {
        page_data: completeJsonData
      })
      dispatch({
        type: types.SET_PAGE_JSON,
        jsonData: res.data.json,
        maxIdUsed: res.data.max_id
      })
    } catch (err) {
      callback(err)
    }
  }
}

export const addNewComponent = (pageId, completeJsonData, maxComponentId) => {
  return async dispatch => {
    dispatch({
      type: types.ADD_NEW_COMPONENT,
      jsonData: completeJsonData,
      maxComponentId: maxComponentId + 1
    })
  }
}
