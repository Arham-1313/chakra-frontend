import * as types from '../../types'

const initialState = {
  loading: true,
  data: [],
  shorturlsData: [],
  pagelinks: []
}

const confmanReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.GET_SUBDOMAIN_URLS: {
      return {
        loading: false,
        data: action.payload
      }
    }
    case types.APPROVE_SUBDOMAIN_URL: {
      let data1 = [...state.data]
      data1.forEach(item => {
        if (item.id === action.payload.id)
          data1[item][approval_status] = action.payload.status
      })
      return {
        ...state,
        data: data1
      }
    }
    case types.DENY_SUBDOMAIN_URL: {
      let data1 = [...state.data]
      data1.forEach(item => {
        if (item.id === action.payload.id)
          data1[item][approval_status] = action.payload.status
      })
      return {
        ...state,
        data: data1
      }
    }
    case types.GET_SHORTURLS: {
      return {
        ...state,
        loading: false,
        shorturlsData: action.payload
      }
    }
    case types.APPROVE_SHORTURLS: {
      let newShorturlsData = [...state.shorturlsData]
      newShorturlsData.forEach(item => {
        if (item.id === action.payload.id) {
          newShorturlsData[item][approval_status] = action.payload.status
        }
      })
      return {
        ...state,
        shorturlsData: newShorturlsData
      }
    }
    case types.DENY_SHORTURLS: {
      let newShorturlsData = [...state.shorturlsData]
      newShorturlsData.forEach(item => {
        if (item.id === action.payload.id) {
          newShorturlsData[item][approval_status] = action.payload.status
        }
      })
      return {
        ...state,
        shorturlsData: newShorturlsData
      }
    }
    case types.GET_PAGE_LINKS: {
      let newShorturlsData = [...state.shorturlsData]
      newShorturlsData[action.payload.index]['link'] = action.payload.link
      return {
        ...state,
        shorturlsData: newShorturlsData
      } 
    }
    default:
      return state
  }
}

export default confmanReducer
