import { apiClient } from '../../../../src/utils/apiClient'
import { FILE_APIS } from '../../../../urls'
import { setCurrentFolder } from '../Folder/folderActions'
import {
  GET_ALL_FILES,
  FILE_API_ERROR,
  GET_ALL_FILES_PENDING,
  UPLOAD_FILE_PENDING,
  DELETE_FILE_PENDING,
  UPDATE_FILE_PENDING
} from './fileActionType'
import { ITEM_TYPE } from '../../../../src/constants'
import { replaceItemFromArray } from '../../../../src/utils/helperFunctions'
import { setActiveItems } from '../Item/itemActions'
// import toast from 'react-hot-toast'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data
  }
}

const apiError = error => {
  return {
    type: FILE_API_ERROR,
    error
  }
}

export const getAllRootFilesRequest = () => dispatch => {
  const url = FILE_APIS.getRootFiles
  dispatch(apiDispatch(GET_ALL_FILES_PENDING, true))
  apiClient
    .get(url)
    .then(res => {
      dispatch(apiDispatch(GET_ALL_FILES_PENDING, false))
      dispatch(apiDispatch(GET_ALL_FILES, res.data))
    })
    .catch(err => {
      dispatch(apiError(err))
      dispatch(apiDispatch(GET_ALL_FILES_PENDING, false))
    })
}

export const renameFile = (
  id,
  data,
  callback = () => {
    return
  }
) => {
  const url = `${FILE_APIS.fileItem}/${id}${FILE_APIS.renameFile}`
  return (dispatch, getState) => {
    dispatch(apiDispatch(UPDATE_FILE_PENDING, true))
    apiClient
      .post(url, data)
      .then(res => {
        dispatch(apiDispatch(UPDATE_FILE_PENDING, false))
        const currentFolder = Object.assign(
          {},
          getState().folders.selectedFolder
        )
        const files = [...getState().files.Files]
        if (currentFolder && currentFolder.files) {
          const newFiles = replaceItemFromArray(
            res.data.id,
            res.data,
            currentFolder.files
          )
          currentFolder.files = newFiles
          dispatch(setCurrentFolder(currentFolder))
        }
        const newFiles = replaceItemFromArray(res.data.id, res.data, files)
        dispatch(apiDispatch(GET_ALL_FILES, newFiles))
        dispatch(setActiveItems([{ type: ITEM_TYPE.file, obj: res.data }]))
        callback(res.data)
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(UPDATE_FILE_PENDING, false))
        // toast.error('error occured in updating the requested file ')
      })
  }
}

export const deleteFile = (id, callback = () => {}) => {
  const url = `${FILE_APIS.fileItem}/${id}/`
  return (dispatch, getState) => {
    dispatch(apiDispatch(DELETE_FILE_PENDING, true))
    apiClient
      .delete(url)
      .then(() => {
        const parentFolder = getState().folders.selectedFolder
        const oldfiles = getState().files.Files
        dispatch(apiDispatch(DELETE_FILE_PENDING, false))
        const oldCurrentFolder = Object.assign({}, parentFolder)
        const newfiles = oldfiles.filter(file => id !== file.id)
        oldCurrentFolder.files = newfiles
        dispatch(setCurrentFolder(oldCurrentFolder))
        dispatch(apiDispatch(GET_ALL_FILES, newfiles))
        callback(id)
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(DELETE_FILE_PENDING, false))
        // toast.error('error occured in deleting the request file ')
      })
  }
}

export const uploadFile = (file, callback) => {
  const url = `${FILE_APIS.fileItem}/`
  return dispatch => {
    dispatch(apiDispatch(UPLOAD_FILE_PENDING, true))
    apiClient
      .post(url, file)
      .then(res => {
        dispatch(apiDispatch(UPLOAD_FILE_PENDING, false))
        callback(res.data)
      })
      .catch(() => {
        dispatch(apiDispatch(UPLOAD_FILE_PENDING, false))
      })
  }
}
