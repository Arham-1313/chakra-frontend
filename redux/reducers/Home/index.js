import { GET_ROOT_NODES, SET_ACTIVE_NODE, GET_NODE_DATA } from '../../types.js'

const initialState = {
  rootNodes: null,
  activeNode: null,
  activeNodeData: null
}

const homeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ROOT_NODES:
      return {
        ...state,
        rootNodes: action.payload
      }
    case SET_ACTIVE_NODE:
      return {
        ...state,
        activeNode: action.payload
      }
    case GET_NODE_DATA:
      return {
        ...state,
        activeNodeData: action.payload
      }
    default:
      return state
  }
}

export default homeReducer
