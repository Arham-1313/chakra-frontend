// import { initState } from '../../initialState'
import {
  GET_PAGE_ACTIVITY,
  GET_PAGE_MAINTAINERS,
  GET_PAGE_FILES,
} from "../../types"
const initState = {
  activities: [],
  maintainers: [],
  files: [],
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

    default:
      return state
  }
}
