import { useSelector } from 'react-redux'
import { FILE_APIS } from '../../urls'
import { ITEM_TYPE } from '../constants'
import { apiClient } from '../utils/apiClient'

export const useHandleDownload = () => {
  const activeItems = useSelector(state => state.items.activeItems)
  const handleDownload = () => {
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

  return handleDownload
}
