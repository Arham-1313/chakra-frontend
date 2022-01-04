import axios from "axios"
import { GET_PAGE_ACTIVITY, GET_PAGE_MAINTAINERS } from "../../types"
import { getPageActivityAPI, getPageMaintainersAPI } from "../../urls"

const apiDispatch = (actionType = "", data) => {
  return {
    type: actionType,
    payload: data,
  }
}

export const getPageActivities = (id, params) => {
  const url = getPageActivityAPI(id)
  return (dispatch) => {
    axios
      .get(url, { withCredentials: true })
      .then((res) => {
        dispatch(apiDispatch(GET_PAGE_ACTIVITY, res.data))
      })
      .catch((error) => {})
  }
}
export const getPageMaintainers = (id) => {
  const url = getPageMaintainersAPI(id)
  return (dispatch) => {
    axios
      .get(url, { withCredentials: true })
      .then((res) => {
        dispatch(apiDispatch(GET_PAGE_MAINTAINERS, res.data))
      })
      .catch((error) => {})
  }
}
