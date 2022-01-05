import * as types from '../../types'

const initialState = {
  data: {},
  isLoaded: false,
  activeSpecialNode: ''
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
    default:
      return state
  }
}
