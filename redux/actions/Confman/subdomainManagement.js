import { apiClient } from '../../../src/utils/apiClient.js'
import { confmanSubdomainUrl } from '../../../urls'
import { GET_SUBDOMAIN_URLS, APPROVE_SUBDOMAIN_URL, DENY_SUBDOMAIN_URL } from '../../types.js'

export const fetchData=callback=>{
    return async dispatch => {
        try{
            const res=await apiClient.get('http://localhost:8000/confman/subdomains/')
            const data=res.data
            dispatch({ type: GET_SUBDOMAIN_URLS, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
          }
    }
}

export const approveSubdomain=(id,callback)=>{
    return async dispatch =>{
        try{
            const res=await apiClient.get('http://localhost:8000/confman/subdomains/'+id+'/approve')
            const data=res.data
            console.log(data)
            dispatch({ type: APPROVE_SUBDOMAIN_URL, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
          }
    }
}

export const denySubdomain=(id,callback)=>{
    return async dispatch =>{
        try{
            const res=await apiClient.get('http://localhost:8000/confman/subdomains/'+id+'/deny')
            const data=res.data
            console.log(data)
            dispatch({ type: DENY_SUBDOMAIN_URL, payload: data })
            callback(res.status)
        }
        catch (err) {
            console.log(err)
            callback(err)
          }
    }
}

// export const deleteSubdomain=(id,callback)=>{
//     return async dispatch =>{
//         try{
//             const res=await apiClient.delete('http://localhost:8000/confman/subdomains/'+id)
//             const data=res.data
//             console.log(data)
//             dispatch({ type: DENY_SUBDOMAIN_URL, payload: data })
//             callback(res.status)
//         }
//         catch (err) {
//             console.log(err)
//             callback(err)
//           }
//     }
// }