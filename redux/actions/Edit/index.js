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

export const setPageJSON = completeJsonData => {
  return async dispatch => {
    dispatch({
      type: types.SET_PAGE_JSON,
      jsonData: completeJsonData
    })
  }
}

export const addNewComponent = (completeJsonData, maxComponentId) => {
  return async dispatch => {
    dispatch({
      type: types.ADD_NEW_COMPONENT,
      jsonData: completeJsonData,
      maxComponentId: maxComponentId + 1
    })
  }
}
