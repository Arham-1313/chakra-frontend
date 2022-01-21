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
