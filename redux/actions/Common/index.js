import { apiClient } from '../../../src/utils/apiClient'
import { getLinkForPageUrl } from '../../../urls'
import { SET_PAGE_INFO } from '../../types'

export const getPageInfo = (
  pageId,
  callback = () => {},
  fallback = () => {}
) => {
  return dispatch => {
    apiClient
      .get(getLinkForPageUrl(pageId))
      .then(res => {
        dispatch({ type: SET_PAGE_INFO, payload: res.data })
        callback(res.data)
      })
      .catch(err => {
        callback(err.response)
        // fallback(err)
      })
  }
}
