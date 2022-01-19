import { apiClient } from '../../../src/utils/apiClient'
import { FOLDER_APIS } from '../../../urls'
import {
  DELETE_FOLDER_PENDING,
  GET_ALL_FOLDERS,
  GET_ALL_ROOT_FOLDERS,
  GET_FOLDER,
  GET_FOLDERS_PENDING,
  GET_FOLDER_PENDING,
  FOLDER_API_ERROR,
  CREATE_FOLDER_PENDING,
  SET_ACTIVE_FOLDER,
  UPDATE_FOLDER_PENDING,
  GET_PARENT_FOLDERS,
  GET_PARENT_FOLDERS_PENDING
} from './folderActionType'
import { GET_ALL_FILES } from '../file/fileActionType'
import { replaceItemFromArray } from '../../../src/utils/helperFunctions'
import { ITEM_TYPE } from '../../../src/constants'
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
    type: FOLDER_API_ERROR,
    error
  }
}

export const getAllRootFoldersRequest = () => {
  const url = FOLDER_APIS.getRootFolders
  return dispatch => {
    dispatch(apiDispatch(GET_FOLDERS_PENDING, true))
    apiClient
      .get(url)
      .then(res => {
        dispatch(apiDispatch(GET_ALL_ROOT_FOLDERS, res.data))
        dispatch(apiDispatch(GET_FOLDER, {}))
        dispatch(apiDispatch(GET_FOLDERS_PENDING, false))
        dispatch(apiError({}))
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(GET_FOLDERS_PENDING, false))
        // toast.error('error occured in fetching root folders ')
      })
  }
}

export const getFolder = (id, params) => {
  const url = `${FOLDER_APIS.folderItem}/${id}/`
  return dispatch => {
    dispatch(apiDispatch(GET_FOLDER_PENDING, true))
    apiClient
      .get(url)
      .then(res => {
        dispatch(apiDispatch(GET_FOLDER_PENDING, false))
        dispatch(apiDispatch(GET_FOLDER, res.data))
        dispatch(apiDispatch(GET_ALL_FOLDERS, res.data.folders))
        dispatch(apiDispatch(GET_ALL_FILES, res.data.files))
        dispatch(apiError({}))
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(GET_FOLDER_PENDING, false))
        // toast.error('error occured in fetching requested folder ')
      })
  }
}

export const setCurrentFolder = data => {
  return dispatch => {
    dispatch(apiDispatch(GET_FOLDER, data))
  }
}

export const createFolder = (data, callback = () => {}) => {
  const url = `${FOLDER_APIS.folderItem}/`
  return (dispatch, getState) => {
    const parentFolder = getState().folders.selectedFolder
    const folders = getState().folders.Folders
    dispatch(apiDispatch(CREATE_FOLDER_PENDING, true))
    apiClient
      .post(url, data)
      .then(res => {
        dispatch(apiDispatch(CREATE_FOLDER_PENDING, false))
        const newFolders = [...folders, res.data]
        if (parentFolder && parentFolder.folders) {
          parentFolder.folders = newFolders
          dispatch(setCurrentFolder(parentFolder))
        }
        dispatch(apiDispatch(GET_ALL_FOLDERS, newFolders))
        callback(res.data)
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(CREATE_FOLDER_PENDING, false))
        // toast.error('error occured in creating folder')
      })
  }
}
export const renameFolder = (
  id,
  data,
  callback = () => {
    return
  }
) => {
  const url = `${FOLDER_APIS.folderItem}/${id}/${FOLDER_APIS.renameFolder}`
  return (dispatch, getState) => {
    dispatch(apiDispatch(UPDATE_FOLDER_PENDING, true))
    apiClient
      .post(url, data)
      .then(res => {
        dispatch(apiDispatch(UPDATE_FOLDER_PENDING, false))
        const currentFolder = Object.assign(
          {},
          getState().folders.selectedFolder
        )
        const folders = [...getState().folders.Folders]
        if (currentFolder && currentFolder.files) {
          const newFolders = replaceItemFromArray(
            res.data.id,
            res.data,
            currentFolder.folders
          )
          currentFolder.folders = newFolders
          dispatch(setCurrentFolder(currentFolder))
        }
        const newFolders = replaceItemFromArray(res.data.id, res.data, folders)
        dispatch(apiDispatch(GET_ALL_FOLDERS, newFolders))
        dispatch(setActiveItems([{ type: ITEM_TYPE.folder, obj: res.data }]))
        callback(res.data)
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(UPDATE_FOLDER_PENDING, false))
        // toast.error('error occured in updating folder')
      })
  }
}

export const deleteFolder = (id, callback = () => {}) => {
  const url = `${FOLDER_APIS.folderItem}/${id}`
  return (dispatch, getState) => {
    const parentFolder = getState().folders.selectedFolder
    const folders = getState().folders.Folders
    dispatch(apiDispatch(DELETE_FOLDER_PENDING, true))
    apiClient
      .delete(url)
      .then(() => {
        dispatch(apiDispatch(DELETE_FOLDER_PENDING, false))
        const newFolders = folders.filter(folder => id !== folder.id)
        if (parentFolder && parentFolder.folders) {
          parentFolder.folders = newFolders
          dispatch(setCurrentFolder(parentFolder))
        }
        dispatch(apiDispatch(GET_ALL_FOLDERS, newFolders))
        dispatch(setActiveItems([]))
        callback(id)
      })
      .catch(error => {
        dispatch(apiError(error))
        dispatch(apiDispatch(DELETE_FOLDER_PENDING, false))
        // toast.error('error occured in deleting folder')
      })
  }
}

export const setActiveFolder = folder => {
  return dispatch => {
    dispatch(apiDispatch(SET_ACTIVE_FOLDER, folder))
  }
}

export const getParentFolders = (id, callback = () => {}) => {
  const url = `${FOLDER_APIS.folderItem}/${id}/${FOLDER_APIS.parents}`
  return dispatch => {
    dispatch(apiDispatch(GET_PARENT_FOLDERS_PENDING, true))
    apiClient
      .get(url)
      .then(res => {
        dispatch(apiDispatch(GET_PARENT_FOLDERS, res.data))
        dispatch(apiDispatch(GET_PARENT_FOLDERS_PENDING, false))
      })
      .catch(err => {
        dispatch(apiError(err))
        dispatch(apiDispatch(GET_PARENT_FOLDERS_PENDING, false))
        // toast.error('error in fetching parent folders')
      })
  }
}
export const setParentFolders = (data, callback = () => {}) => {
  return dispatch => {
    dispatch(apiDispatch(GET_PARENT_FOLDERS, data))
  }
}
