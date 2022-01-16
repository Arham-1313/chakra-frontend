import * as types from '../../types'

const initialState = {
  data: {},
  isLoaded: false,
  activeSpecialNode: '',
  nodes: {},
  joshUsers: [],
  allSpecialNodes: [],
  parentNodes: [],
  pages: [],
  permissions: []
}

export const homeReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_HOME_DATA: {
      return {
        ...state,
        data: action.payload,
        isLoaded: true
      }
    }
    case types.SET_ACTIVE_NODE: {
      return {
        ...state,
        activeSpecialNode: action.payload
      }
    }
    case types.SET_NODES:
      return { ...state, nodes: action.payload }
    case types.GET_ALL_JOSH_USERS:
      return {
        ...state,
        joshUsers: action.payload
      }
    case types.GET_ALL_SPECIAL_NODES:
      return {
        ...state,
        allSpecialNodes: action.payload
      }
    case types.GET_PARENT_NODES:
      return {
        ...state,
        parentNodes: action.payload
      }
    case types.GET_RESPECTIVE_PAGES:
      return {
        ...state,
        pages: action.payload
      }
    case types.RESET_NODES:
      return {
        ...state,
        parentNodes: [],
        pages: [],
        permissions: []
      }
    case types.RESET_PERMISSION:
      return {
        ...state,
        permissions: []
      }
    case types.GET_PERMISSIONS:
      return {
        ...state,
        permissions: action.payload
      }
    case types.DELETE_PERMISSION:
      let updatedPermissions = state.permissions.filter(permission => {
        return permission.id !== action.payload
      })
      return {
        ...state,
        permissions: updatedPermissions
      }
    default:
      return state
  }
}
