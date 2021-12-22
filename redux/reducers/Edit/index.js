import * as types from '../../types'

const initialState = {
  jsonData: {},
  isLoaded: false,
  erred: false,
  activeComponentId: -1
}

export const editReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_PAGE_JSON: {
      return {
        ...state,
        jsonData: action.payload.json,
        activeComponentId: action.payload.body_id,
        isLoaded: true
      }
    }
    case types.SET_COMPOENENT_ID: {
      return {
        ...state,
        activeComponentId: action.componentId
      }
    }
    default:
      return state
  }
}
