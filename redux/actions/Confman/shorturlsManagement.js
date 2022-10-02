import { apiClient } from '../../../src/utils/apiClient.js'
import {
    confmanShorturl,
    confmanShorturlApprove,
    confmanShorturlReject
} from '../../../urls'
import { GET_SHORTURLS, APPROVE_SHORTURLS, DENY_SHORTURLS } from '../../types.js'

export const fetchShorturls = callback => {
    return async dispatch => {
        try {
            const res = await apiClient.get(confmanShorturl())
            const data = res.data
            dispatch({ type: GET_SHORTURLS, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
        }
    }
}

export const approveShorturls = (id, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(confmanShorturlApprove(id))
            const data = res.data
            console.log(data)
            dispatch({ type: APPROVE_SHORTURLS, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
        }
    }
}

export const denyShorturls = (id, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(confmanShorturlReject(id))
            const data = res.data
            console.log(data)
            dispatch({ type: DENY_SHORTURLS, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
        }
    }
}
