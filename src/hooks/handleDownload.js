import { useSelector } from 'react-redux'
import { FILE_APIS, FOLDER_APIS } from '../../urls'
import { ITEM_TYPE } from '../constants'
import { apiClient } from '../utils/apiClient'

export const useHandleDownload = () => {
  const activeItems = useSelector(state => state.items.activeItems)
  let url = ''
  let filename = ''
  const handleDownload = () => {
    for (const item of activeItems) {
      if (item.type === ITEM_TYPE.file) {
        url = `${FILE_APIS.fileItem}/${item.obj.id}${FILE_APIS.download}`
        filename = item.obj.file_name
      } else {
        url = `${FOLDER_APIS.folderItem}/${item.obj.id}${FOLDER_APIS.download}`
        filename = `${item.obj.folder_name}.zip`
      }
      apiClient.get(url, { responseType: 'blob' }).then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', filename)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
    }
  }

  return handleDownload
}
