import * as types from '../../types'

const initialState = {
  pageInfo: null
}

const commonReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case types.SET_PAGE_INFO:
      return {
        ...state,
        pageInfo: payload
      }

    default:
      return state
  }
}

export default commonReducer
