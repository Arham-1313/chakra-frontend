import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'
import { homeReducer } from './Home'
import previewReducer from './Preview'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  home: homeReducer,
  preview: previewReducer,
}

export default combineReducers(reducers)
