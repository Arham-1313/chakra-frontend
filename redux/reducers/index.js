import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer } from './Edit'
import homeReducer from './Home'
import previewReducer from './Preview'
import ManageReducer from './Manage'
import commonReducer from './Common'
import fileReducer from './fileReducer'
import itemReducer from './itemReducer'
import folderReducer from './folderReducer'
import userReducer from './userReducer'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  home: homeReducer,
  preview: previewReducer,
  manage: ManageReducer,
  common: commonReducer,
  files: fileReducer,
  folders: folderReducer,
  items: itemReducer,
  user: userReducer
}

export default combineReducers(reducers)
