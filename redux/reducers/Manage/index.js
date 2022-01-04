// import { initState } from '../../initialState'
import { GET_PAGE_ACTIVITY, GET_PAGE_MAINTAINERS } from "../../types"
const initState = {
  activities: [],
  maintainers: [],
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

    default:
      return state
  }
}
