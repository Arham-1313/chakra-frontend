// import { initState } from '../../initialState'
import {
  GET_PAGE_ACTIVITY,
  GET_PAGE_MAINTAINERS,
  GET_PAGE_FILES,
  SET_MANAGE_PAGE_JSON,
  GET_ALL_SHORTURLS
} from '../../types'
const initState = {
  activities: [],
  maintainers: [],
  files: [],
  pageJson: {},
  shorturls:[]
}

export default function ManageReducer(state = initState, { type, payload }) {
  switch (type) {
    case GET_PAGE_ACTIVITY:
      return {
        ...state,
        activities: payload,
      }
    case GET_PAGE_MAINTAINERS:
      return {
        ...state,
        maintainers: payload,
      }
    case GET_PAGE_FILES:
      return { ...state, files: payload }
    case SET_MANAGE_PAGE_JSON:
      return { ...state, pageJson: payload }
    case GET_ALL_SHORTURLS:
        return {...state, shorturls: payload}
    default:
      return state
  }
}
