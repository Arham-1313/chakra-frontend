import {
  SET_ACTIVE_ITEM,
  SET_ACTIVE_ITEMS,
  SET_CUT_COPY_ITEM,
  ITEM_API_ERROR
} from '../actions/item/itemActionType'

const initialState = {
  activeItem: {},
  activeItems: [],
  cutCopyItem: {}
}

const itemReducer = (state = initialState, action) => {
  const { type, payload, error } = action
  switch (type) {
    case SET_ACTIVE_ITEMS:
      return { ...state, activeItems: payload }
    case SET_ACTIVE_ITEM:
      return { ...state, activeItem: payload }
    case SET_CUT_COPY_ITEM:
      return { ...state, cutCopyItem: payload }
    case ITEM_API_ERROR:
      return { ...state, error: error }
    default:
      return state
  }
}

export default itemReducer
