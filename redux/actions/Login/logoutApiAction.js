import LogoutActionCreator from './logoutUserAction'
import { LOGOUT_USER } from '../../../src/utils/backend_urls'
import { apiClient } from '../../../src/utils/apiClient'

const LogoutApiAction = () => {
  return dispatch => {
    return apiClient
      .get(`${LOGOUT_USER}`, { withCredentials: true })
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
