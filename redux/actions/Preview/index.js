import {
  FETCH_DATA_FAILURE,
  FETCH_DATA_REQUEST,
  FETCH_DATA_SUCCESS
} from '../../types.js'
import { getPreviewPageUrl } from '../../../urls'
import { apiClient } from '../../../src/utils/apiClient.js'

export const fetchData = (pageId, callback) => {
  return async dispatch => {
    dispatch({ type: FETCH_DATA_REQUEST })

    try {
      const res = await apiClient.get(getPreviewPageUrl(pageId))
      const data = res.data
      dispatch({ type: FETCH_DATA_SUCCESS, payload: data })
      callback(res.status)
    } catch (err) {
      dispatch({ type: FETCH_DATA_FAILURE })
      const status = err?.response?.status ?? 500
      callback(status)
    }
  }
}
