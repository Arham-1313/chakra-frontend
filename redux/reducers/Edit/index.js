import * as types from '../../types'

const initialState = {
  pageJson: {},
  engPageJson: {},
  isLoaded: false,
  erred: false,
  activeComponentId: -1,
}

export const editReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_PAGE_JSON: {
      return {
        ...state,
        pageJson: action.payload.json,
        activeComponentId: action.payload.body_id,
        isLoaded: true
      }
    }

    case types.GET_ENG_PAGE_JSON: {
      return {
        ...state,
        engPageJson: action.payload.json,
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
      }
    }

    case types.ADD_NEW_COMPONENT: {
      return {
        ...state,
        pageJson: action.pageJson,
        isJsonLoaded: true,
      }
    }
    case types.PUBLISH_PAGE: {
      return state
    }

    default:
      return state
  }
}

// Kept outside editReducer: edit forms reset their fields whenever state.edit changes.
export const editSaveReducer = (state = { pending: 0 }, action) => {
  switch (action.type) {
    case types.SAVE_PAGE_JSON_STARTED:
      return { pending: state.pending + 1 }
    case types.SAVE_PAGE_JSON_FINISHED:
      return { pending: Math.max(state.pending - 1, 0) }
    default:
      return state
  }
}
