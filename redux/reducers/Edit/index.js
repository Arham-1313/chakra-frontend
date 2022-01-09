import * as types from '../../types'

const initialState = {
  pageJson: {},
  isLoaded: false,
  erred: false,
  activeComponentId: -1,
  maxIdUsed: 0
}

export const editReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_PAGE_JSON: {
      return {
        ...state,
        pageJson: action.payload.json,
        activeComponentId: action.payload.body_id,
        maxIdUsed: action.payload.max_id,
        isLoaded: true
      }
    }

    case types.SET_COMPOENENT_ID: {
      return {
        ...state,
        activeComponentId: action.componentId
      }
    }

    case types.SET_PAGE_JSON: {
      return {
        ...state,
        pageJson: action.pageJson,
        isJsonLoaded: true,
        maxIdUsed: action.maxIdUsed
      }
    }

    case types.ADD_NEW_COMPONENT: {
      return {
        ...state,
        pageJson: action.pageJson,
        isJsonLoaded: true,
        maxIdUsed: action.maxComponentId
      }
    }
    case types.PUBLISH_PAGE: {
      return state
    }

    default:
      return state
  }
}
