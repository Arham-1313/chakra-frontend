import { combineReducers } from 'redux'
import LoginReducer from './Login'
const reducers = {
  login: LoginReducer
}

export default combineReducers(reducers)
