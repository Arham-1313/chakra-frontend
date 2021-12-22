import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'

const reducers = {
  login: LoginReducer,
  edit: editReducer
}

export default combineReducers(reducers)
