// import toast from 'react-hot-toast'
import { CUT_COPY_MODE, ITEM_TYPE } from '../../../src/constants'
import { apiClient } from '../../../src/utils/apiClient'
import { FILE_APIS, FOLDER_APIS } from '../../../urls'
import { GET_ALL_FILES } from '../file/fileActionType'
import { setCurrentFolder } from '../folder/folderActions'
import { GET_ALL_FOLDERS } from '../folder/folderActionType'
import {
  ITEM_API_ERROR,
  SET_ACTIVE_ITEM,
  SET_ACTIVE_ITEMS,
  SET_CUT_COPY_ITEM
} from './itemActionType'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data
  }
}

export const setActiveItems = items => {
  return dispatch => {
    dispatch(apiDispatch(SET_ACTIVE_ITEMS, items))
  }
}
export const setActiveItem = item => {
  return dispatch => {
    dispatch(apiDispatch(SET_ACTIVE_ITEM, item))
  }
}

export const cutActiveItem = item => {
  return dispatch => {
    const mode =
      item.type === ITEM_TYPE.file
        ? CUT_COPY_MODE.fileCut
        : CUT_COPY_MODE.folderCut
    dispatch(apiDispatch(SET_CUT_COPY_ITEM, { ...item, mode: mode }))
  }
}

export const copyActiveItem = item => {
  return dispatch => {
    const mode =
      item.type === ITEM_TYPE.file
        ? CUT_COPY_MODE.fileCopy
        : CUT_COPY_MODE.folderCopy
    dispatch(apiDispatch(SET_CUT_COPY_ITEM, { ...item, mode: mode }))
  }
}

export const pasteItem = () => {
  return (dispatch, getState) => {
    const parentFolder = getState().folders.selectedFolder
    if (Object.keys(parentFolder).length === 0) {
      // toast.error('cannot paste to root position')
      return
    }
    const item = getState().items.cutCopyItem
    const mode = item.mode
    let url = ''
    if (mode === CUT_COPY_MODE.fileCut) {
      url = `${FILE_APIS.fileItem}/${item.obj.id}/${FILE_APIS.cut}/`
    } else if (mode === CUT_COPY_MODE.folderCut) {
      url = `${FOLDER_APIS.folderItem}/${item.obj.id}/${FOLDER_APIS.cut}/`
    } else if (mode === CUT_COPY_MODE.fileCopy) {
      url = `${FILE_APIS.fileItem}/${item.obj.id}/${FILE_APIS.copy}/`
    } else if (mode === CUT_COPY_MODE.folderCopy) {
      url = `${FOLDER_APIS.folderItem}/${item.obj.id}/${FOLDER_APIS.copy}/`
    }

    if (url) {
      const body = { destination: parentFolder.id }
      apiClient
        .post(url, body)
        .then(res => {
          if (
            mode === CUT_COPY_MODE.fileCopy ||
            mode === CUT_COPY_MODE.fileCut
          ) {
            const files = getState().files.Files
            const newFiles = [...files, res.data]
            dispatch(apiDispatch(GET_ALL_FILES, newFiles))
            parentFolder.files = newFiles
            dispatch(setCurrentFolder(parentFolder))
          } else {
            const folders = getState().folders.Folders
            const newFolders = [...folders, res.data]
            dispatch(apiDispatch(GET_ALL_FOLDERS, newFolders))
            parentFolder.folders = newFolders
            dispatch(setCurrentFolder(parentFolder))
          }
          dispatch(apiDispatch(SET_CUT_COPY_ITEM, {}))
        })
        .catch(err => {
          dispatch(apiDispatch(ITEM_API_ERROR, err))
        })
    }
  }
}
