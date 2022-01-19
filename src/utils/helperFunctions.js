import { ITEM_TYPE } from '../constants'
import store from '../../redux/store'
import { FILE_APIS } from '../../urls'
import { apiClient } from './apiClient'

export const createContextFromEvent = e => {
  const left = e.clientX
  const top = e.clientY
  const right = left + 1
  const bottom = top + 1

  return {
    getBoundingClientRect: () => ({
      left,
      top,
      right,
      bottom,

      height: 0,
      width: 0
    })
  }
}

export const openInNewTab = () => {
  const activeItems = store.getState().items.activeItems
  for (const item of activeItems) {
    if (item.type === ITEM_TYPE.file) {
      let link = document.createElement('a')
      link.setAttribute('target', '_blank')
      link.href = `http://localhost:8000/filemanager${FILE_APIS.fileItem}/${item.obj.id}${FILE_APIS.download}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }
}
export const handleDownload = e => {
  const activeItems = store.getState().items.activeItems
  for (const item of activeItems) {
    if (item.type === ITEM_TYPE.file) {
      const url = `${FILE_APIS.fileItem}/${item.obj.id}${FILE_APIS.download}`
      apiClient.get(url, { responseType: 'blob' }).then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', item.obj.file_name)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
    }
  }
}

export const checkFilesIfAlreadyExists = (item, files, upload) => {
  if (upload) {
    for (const object of item) {
      const reducedItems = item.filter(obj => obj.name === object.name)
      if (reducedItems.length > 1) {
        return true
      }
      if (checkFilesIfAlreadyExists(object.name, files, false)) {
        return true
      }
    }
    return false
  } else {
    for (const file of files) {
      const filename = file.file_name
      if (item === filename) {
        return true
      }
    }
    return false
  }
}

export const checkFolderIfAlreadyExists = (item, folders) => {
  for (const file of folders) {
    const foldername = file.folder_name
    if (item === foldername) {
      return true
    }
  }
  return false
}

export const createId = function b(a) {
  return a
    ? (a ^ ((Math.random() * 16) >> (a / 4))).toString(16)
    : ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, b)
}

export const replaceItemFromArray = (id, newItem, array) => {
  const ind = array.findIndex(ele => ele.id === id)
  array[ind] = newItem
  return array
}

export const getFileExtension = (filename = '') => {
  return filename.split('.').pop()
}
