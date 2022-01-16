import { apiClient } from '../../../src/utils/apiClient'
import {
  addPermissionAPI,
  deletePermissionAPI,
  getAllJoshUsersAPI,
  getAllSpecialNodesAPI,
  getParentNodesAPI,
  getPermissionAPI,
  getRespectivePagesAPI
} from '../../../urls'
import * as types from '../../types'

export const getAllJoshUsers = () => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllJoshUsersAPI())
      dispatch({ type: types.GET_ALL_JOSH_USERS, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const getAllSpecialNodes = () => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllSpecialNodesAPI())
      dispatch({ type: types.GET_ALL_SPECIAL_NODES, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const getParentNodes = id => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getParentNodesAPI(id))
      dispatch({ type: types.GET_PARENT_NODES, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const getRespectivePages = id => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getRespectivePagesAPI(id))
      dispatch({ type: types.GET_RESPECTIVE_PAGES, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const addUserPermission = (data, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(addPermissionAPI(), {
        ...data
      })
      callback(res.status)
    } catch (err) {
      callback(err.response.status)
    }
  }
}

export const resetNodes = () => {
  return async dispatch => {
    try {
      dispatch({ type: types.RESET_NODES })
    } catch (err) {
      console.log(err)
    }
  }
}

export const resetPermissions = () => {
  return async dispatch => {
    try {
      dispatch({ type: types.RESET_PERMISSION })
    } catch (err) {
      console.log(err)
    }
  }
}

export const getNodePermission = data => {
  return async dispatch => {
    try {
      const res = await apiClient.get(`${getPermissionAPI(data.role, data.pk)}`)
      dispatch({ type: types.GET_PERMISSIONS, payload: res.data })
    } catch (err) {
      console.log(err)
    }
  }
}

export const deletePermission = (data, id, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(deletePermissionAPI(), {
        ...data
      })
      dispatch({ type: types.DELETE_PERMISSION, payload: id })
    } catch (err) {
      console.log(err)
    }
  }
}
