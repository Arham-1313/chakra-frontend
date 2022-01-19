import { apiClient } from '../../../src/utils/apiClient'
import { FILE_APIS, FOLDER_APIS } from '../../../urls'
import { setCurrentFolder } from '../folder/folderActions'
import {
  GET_ALL_FILES,
  FILE_API_ERROR,
  GET_FILE_DETAILS,
  GET_ALL_FILES_PENDING,
  UPLOAD_FILE_PENDING,
  GET_FILE_DETAILS_PENDING,
  DELETE_FILE_PENDING,
  UPDATE_FILE_PENDING,
  UPLOADING_FILE_DATA
} from './fileActionType'
import { fileUploadingStatus, ITEM_TYPE } from '../../../src/constants'
import { replaceItemFromArray } from '../../../src/utils/helperFunctions'
import { setActiveItems } from '../item/itemActions'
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

export const getALLFiles = (id, params) => {
  const url = `${FOLDER_APIS.folderItem}/${id}/files/`
  return dispatch => {
    dispatch(apiDispatch(GET_ALL_FILES_PENDING, true))
    apiClient
      .get(url)
      .then(res => {
        dispatch(apiDispatch(GET_ALL_FILES_PENDING, false))
        dispatch(apiDispatch(GET_ALL_FILES, res.data))
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(GET_ALL_FILES_PENDING, false))
        // toast.error('error occured in fetching the files')
      })
  }
}

export const getFileDetails = id => {
  const url = `${FILE_APIS.fileItem}/${id}/`
  return dispatch => {
    dispatch(apiDispatch(GET_FILE_DETAILS_PENDING, true))
    apiClient
      .get(url)
      .then(res => {
        dispatch(apiDispatch(GET_FILE_DETAILS_PENDING, false))
        dispatch(apiDispatch(GET_FILE_DETAILS, res.data))
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(GET_FILE_DETAILS_PENDING, false))
        // toast.error('error occured in fetching the requested file ')
      })
  }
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
    const parentFolder = getState().folders.selectedFolder
    dispatch(apiDispatch(DELETE_FILE_PENDING, true))
    apiClient
      .delete(url)
      .then(() => {
        dispatch(apiDispatch(DELETE_FILE_PENDING, false))
        const oldCurrentFolder = Object.assign({}, parentFolder)
        const oldfiles = oldCurrentFolder.files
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

// code to dynamically send file create request and track progress

/**
 * updateProgress: it updates progress of each file being uploading
 */
const updateProgress = (fileId, dispatch, getState) => progressEvent => {
  const filesUploading = getState().files.uploadingFileData
  const newData = Object.assign({}, filesUploading)
  const newProgressObject = Object.assign({}, newData[fileId])
  let num = (progressEvent.loaded * 100) / progressEvent.total
  let newProgress = Math.round(num * 100) / 100
  newProgressObject.progress = newProgress
  newData[fileId] = newProgressObject
  dispatch(apiDispatch(UPLOADING_FILE_DATA, newData))
}

/**
 * afterRequest: handles after request is completed or error is occured
 */
const afterRequest = ({
  getState,
  status,
  dispatch,
  callback,
  postFileDynamically,
  nextFile,
  files
}) => {
  const filesUploading = getState().files.uploadingFileData
  const newData = Object.assign({}, filesUploading)
  newData[nextFile].status = status
  dispatch(apiDispatch(UPLOADING_FILE_DATA, newData))
  if (
    Object.values(newData).reduce(
      (a, b) =>
        a &&
        (b.status === fileUploadingStatus.FINISHED ||
          b.status === fileUploadingStatus.ERROR_OCCURED),
      true
    )
  ) {
    dispatch(apiDispatch(UPLOAD_FILE_PENDING, false))
    dispatch(apiDispatch(UPLOADING_FILE_DATA, {}))
    callback()
  }
  postFileDynamically(dispatch, getState, files, callback)
}

/**
 *
 * postFileDynamically: make create request of files which previously has not been made recursively
 */
const postFileDynamically = (dispatch, getState, files, callback) => {
  const url = `${FILE_APIS.fileItem}/`

  const filesUploading = getState().files.uploadingFileData
  const nextFile = Object.keys(filesUploading).find(
    elem => filesUploading[elem].status === fileUploadingStatus.NOT_STARTED
  )

  if (nextFile !== undefined) {
    let config = {
      onUploadProgress: updateProgress(nextFile, dispatch, getState)
    }
    let filesUploading = getState().files.uploadingFileData
    let newData = Object.assign({}, filesUploading)
    newData[nextFile].status = fileUploadingStatus.STARTED
    dispatch(apiDispatch(UPLOADING_FILE_DATA, newData))
    const fileToUpload = files.findIndex(
      file => file.get('unique_id') === nextFile
    )
    apiClient
      .post(url, files[fileToUpload], config)
      .then(() => {
        afterRequest({
          getState,
          status: fileUploadingStatus.FINISHED,
          dispatch,
          callback,
          postFileDynamically,
          nextFile,
          files
        })
      })
      .catch(() => {
        afterRequest({
          getState,
          status: fileUploadingStatus.ERROR_OCCURED,
          dispatch,
          callback,
          postFileDynamically,
          nextFile,
          files
        })
      })
  }
}

/**
 * uploadFiles: Action to upload multiple files
 */

export const uploadFile = (files, callback) => {
  return (dispatch, getState) => {
    dispatch(apiDispatch(UPLOAD_FILE_PENDING, true))
    let initialData = {}
    files.forEach((elem, index) => {
      initialData[elem.get('unique_id')] = {
        progress: 0,
        status: fileUploadingStatus.NOT_STARTED
      }
    })
    dispatch(apiDispatch(UPLOADING_FILE_DATA, initialData))

    Array.from(Array(Math.min(5, files.length))).forEach(() => {
      postFileDynamically(dispatch, getState, files, callback)
    })
  }
}
