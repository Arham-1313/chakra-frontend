import {
  GET_ROOT_NODES,
  SET_ACTIVE_NODE,
  GET_NODE_DATA,
  UPDATE_ACTIVE_NODE_DATA,
} from '../../types.js'

const initialState = {
  rootNodes: null,
  activeNode: null,
  activeNodeData: null,
  nodeParents: {}, // stores ancestors ids of all children to efficiently reach without searching
}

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
    case GET_NODE_DATA:
      // Setting ancestor parents
      let parents = {}
      let nodeData = action.payload
      action.payload.folders.forEach(folder => {
        parents[folder.id] = [folder.id]
      })

      // converting folders array to folders object so that going one level down takes O(1) time
      let childFolderObject = {}
      action.payload.folders.forEach(folder => (childFolderObject[folder.id] = folder))
      nodeData.folders = childFolderObject
      return {
        ...state,
        activeNodeData: nodeData,
        nodeParents: parents,
      }

    case UPDATE_ACTIVE_NODE_DATA:
      // Setting ancestor parents
      parents = { ...state.nodeParents }
      action.payload.folders.forEach(folder => {
        parents[folder.id] = [...parents[action.payload.id], folder.id]
      })

      // converting folders array to folders object so that going one level down takes O(1) time
      nodeData = action.payload
      childFolderObject = {}
      action.payload.folders.forEach(folder => (childFolderObject[folder.id] = folder))
      nodeData.folders = childFolderObject

      // Adding new data in correct location in activeNodeData
      let newActiveNodeData = { ...state.activeNodeData }
      let updatedNodeData = newActiveNodeData
      parents[nodeData.id].forEach((folder, index) => {
        if (index !== parents[nodeData.id].length - 1) {
          updatedNodeData = updatedNodeData.folders[folder]
        }
      })
      updatedNodeData.folders[nodeData.id] = nodeData
      return {
        ...state,
        nodeParents: parents,
        activeNodeData: newActiveNodeData,
      }
    default:
      return state
  }
}

export default homeReducer
