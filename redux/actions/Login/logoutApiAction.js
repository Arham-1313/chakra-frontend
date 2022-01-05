import LogoutActionCreator from './logoutUserAction'
import { getLogoutAPIUrl } from '../../../urls'
import { apiClient } from '../../../src/utils/apiClient'

const LogoutApiAction = () => {
  return dispatch => {
    return apiClient
      .get(getLogoutAPIUrl(), { withCredentials: true })
      .then(res => {
        dispatch(LogoutActionCreator())
      })
      .catch(err => {
        console.log(err)
        return null
      })
  }
}

export default LogoutApiAction
