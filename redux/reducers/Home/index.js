import {
  GET_ROOT_NODES,
  SET_ACTIVE_NODE,
  GET_NODE_DATA,
  UPDATE_ACTIVE_NODE_DATA,
  RESET_ACTIVE_NODE,
  CREATE_PAGE,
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
    
    case RESET_ACTIVE_NODE:
      return {
        ...state,
        activeNode: null,
        activeNodeData: null,
        nodeParents: {}
      }
      
    case CREATE_PAGE:
      let newPageNodeData = {...state.activeNodeData}
      let currentNodeParents = state.nodeParents

      // checking if parent node is current active root node and updating active node data
      if (parseInt(state.activeNode) === parseInt(action.payload.parent_folder_id)){
        let newPageData = action.payload
        newPageNodeData.pages.push(newPageData)
      }

      // checking if parent node is nodeParents and updating active node data
      else if (currentNodeParents[action.payload.parent_folder_id] !== undefined){
        let currentNodeParentData = newPageNodeData
        currentNodeParents[action.payload.parent_folder_id].forEach((pageId, index) => {
          currentNodeParentData = currentNodeParentData.folders[pageId]
        })
        let newPageData = action.payload
        if (currentNodeParentData.pages !== undefined){
          currentNodeParentData.pages.push(newPageData)
        }
      }

      return {
        ...state,
        activeNodeData: newPageNodeData
      }
      
    default:
      return state
  }
}

export default homeReducer
