import {
  SET_IS_ADMIN,
  USER_API_ERROR,
  LOGGING_OUT_PENDING,
  SET_USER_DATA,
  IS_LOGIN_PENDING,
  GET_USER_DATA_PENDING,
  SET_IS_LOGIN
} from '../actions/user/userActionTypes'

const initialState = {
  isAdmin: 'checking',
  isLoggedIn: false,
  loggingOutPending: false,
  userData: {},
  isLoginPending: false,
  getUserDataPending: false,
  error: {}
}

const userReducer = (state = initialState, action) => {
  const { type, payload, error } = action
  switch (type) {
    case SET_IS_ADMIN:
      return { ...state, isAdmin: payload }
    case USER_API_ERROR:
      return { ...state, error: error }
    case SET_IS_LOGIN:
      return { ...state, isLoggedIn: payload }
    case LOGGING_OUT_PENDING:
      return { ...state, loggingOutPending: payload }
    case SET_USER_DATA:
      return { ...state, userData: payload }
    case IS_LOGIN_PENDING:
      return { ...state, isLoginPending: payload }
    case GET_USER_DATA_PENDING:
      return { ...state, getUserDataPending: payload }
    default:
      return state
  }
}

export default userReducer
