import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'
import { homeReducer } from './Home'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  home: homeReducer
}

export default combineReducers(reducers)
