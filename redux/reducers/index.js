import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'
import { homeReducer } from './Home'
import previewReducer from './Preview'
import ManageReducer from './Manage'
import commonReducer from './Common'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  home: homeReducer,
  preview: previewReducer,
  manage: ManageReducer,
  common: commonReducer
}

export default combineReducers(reducers)
