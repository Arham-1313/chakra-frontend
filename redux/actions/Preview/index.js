import { FETCH_DATA_SUCCESS } from '../../types.js'
import { getPreviewPageUrl } from '../../../urls'
import { apiClient } from '../../../src/utils/apiClient.js'

export const fetchData = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getPreviewPageUrl(pageId), {
        withCredentials: true,
      })
      const data = res.data
      dispatch({ type: FETCH_DATA_SUCCESS, payload: data })
      callback(res.status)
    } catch (err) {
      callback(err)
    }
  }
}
