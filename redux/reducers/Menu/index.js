import { GET_ALL_MENUS, GET_MENU, RESET_MENU, UPDATE_MENU } from '../../types'

const initialState = {
  availableMenus: [],
  menu: {}
}

const menuReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_MENUS:
      return {
        ...state,
        availableMenus: action.payload
      }
      break
    case GET_MENU:
      return {
        ...state,
        menu: action.payload
      }
      break
    case UPDATE_MENU:
      return {
        ...state,
        menu: action.payload
      }
      break
    case RESET_MENU:
      return {
        ...state,
        menu: {}
      }
      break
    default:
      return state
      break
  }
}

export default menuReducer
