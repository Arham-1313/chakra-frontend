import axios from 'axios'
import {
  GET_PAGE_ACTIVITY,
  GET_PAGE_FILES,
  GET_PAGE_MAINTAINERS,
} from '../../types'
import {
  basePageFileAPI,
  getDeletePageFileAPI,
  getPageActivityAPI,
  getPageFileAPI,
  getPageMaintainersAPI,
} from '../../urls'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data,
  }
}

export const getPageActivities = (id, params) => {
  const url = getPageActivityAPI(id)
  return dispatch => {
    axios
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_PAGE_ACTIVITY, res.data))
      })
      .catch(error => {})
  }
}
export const getPageMaintainers = id => {
  const url = getPageMaintainersAPI(id)
  return dispatch => {
    axios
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
    axios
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
    axios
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
    axios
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
