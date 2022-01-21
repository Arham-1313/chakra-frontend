import { apiClient } from "../../../src/utils/apiClient";
import { createPermissionAPIUrl, getPagesAPIUrl, getJoshFoldersAPIUrl } from "../../../urls";

export const getPages = (nodeId, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(getPagesAPIUrl(nodeId))
            callback(res)
        } catch (err) {
            callback(err)
        }
    }
}

export const getJoshFolders = (callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(getJoshFoldersAPIUrl())
            callback(res)
        } catch (err) {
            callback(err)
        }
    }
}

export const createPermission = (data, callback) => {
    return async dispatch => {
        try {
            console.log(data)
            const res = await apiClient.post(createPermissionAPIUrl(), data)
            callback(res)
        } catch (err) {
            callback(err)
        }
    }
}

