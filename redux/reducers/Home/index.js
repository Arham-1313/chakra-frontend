import {
  GET_ROOT_NODES,
  SET_ACTIVE_NODE,
  NODE_REQUESTED,
  NODE_LOADED,
  NODE_FAILED,
  CREATE_PAGE,
} from '../../types.js'

export const NODE_LOADING = 'loading'
export const NODE_ERROR = 'error'

const initialState = {
  rootNodes: null,
  activeNode: null,
  nodes: {}, // folder id -> /node/<id>/ response, NODE_LOADING or NODE_ERROR
}

const isLoaded = node => typeof node === 'object'

const setNode = (state, id, value) => ({
  ...state,
  nodes: { ...state.nodes, [id]: value },
})

const homeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_ROOT_NODES:
      return {
        ...state,
        rootNodes: action.payload,
      }
    case SET_ACTIVE_NODE:
      return {
        ...state,
        activeNode: action.payload,
      }
    // A refetch or a failed refetch keeps showing the data already loaded.
    case NODE_REQUESTED:
      return isLoaded(state.nodes[action.id]) ? state : setNode(state, action.id, NODE_LOADING)
    case NODE_FAILED:
      return isLoaded(state.nodes[action.id]) ? state : setNode(state, action.id, NODE_ERROR)
    case NODE_LOADED:
      return setNode(state, action.payload.id, action.payload)
    case CREATE_PAGE: {
      const parent = state.nodes[action.payload.parent_folder_id]
      if (!isLoaded(parent)) return state
      return setNode(state, parent.id, {
        ...parent,
        pages: [...parent.pages, action.payload],
      })
    }
    default:
      return state
  }
}

export default homeReducer
