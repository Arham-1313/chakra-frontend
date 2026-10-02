import { combineReducers } from 'redux'
import LoginReducer from './Login'
import { editReducer, editSaveReducer } from './Edit'
import homeReducer from './Home'
import previewReducer from './Preview'
import ManageReducer from './Manage'
import commonReducer from './Common'
import fileReducer from './fileReducer'
import itemReducer from './itemReducer'
import folderReducer from './folderReducer'
import menuReducer from './Menu'
import confmanReducer from './Confman/'
import footerReducer from './Footer'

const reducers = {
  login: LoginReducer,
  edit: editReducer,
  editSave: editSaveReducer,
  home: homeReducer,
  preview: previewReducer,
  manage: ManageReducer,
  common: commonReducer,
  files: fileReducer,
  folders: folderReducer,
  items: itemReducer,
  menu: menuReducer,
  confman: confmanReducer,
  footer: footerReducer
}

export default combineReducers(reducers)
