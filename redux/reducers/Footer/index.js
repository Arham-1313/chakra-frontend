import { GET_ALL_FOOTERS, GET_FOOTER, UPDATE_FOOTER, RESET_FOOTER } from '../../types'

const initialState = {
  availableFooters: [],
  footer: {}
}

const footerReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ALL_FOOTERS:
      return {
        ...state,
        availableFooters: action.payload
      }
      break
    case GET_FOOTER:
      return {
        ...state,
        footer: action.payload
      }
      break
    case UPDATE_FOOTER:
      return {
        ...state,
        footer: action.payload
      }
      break
    case RESET_FOOTER:
      return {
        ...state,
        footer: {}
      }
      break
    default:
      return state
      break
  }
}

export default footerReducer
