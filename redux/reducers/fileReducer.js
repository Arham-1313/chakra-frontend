import {
  GET_ALL_FILES,
  FILE_API_ERROR,
  UPLOAD_FILE_PENDING,
  DELETE_FILE_PENDING,
  UPDATE_FILE_PENDING,
  SET_FILE_CONTENT,
} from '../actions/Filemanager/File/fileActionType'

const initialPendingState = {
  uploadFilePending: false,
  deleteFilePending: false,
  getFilePending: false,
  getFilesPending: false,
  updateFilePending: false,
}

const initialState = {
  ...initialPendingState,
  selectedFile: {},
  addedFile: {},
  Files: [],
  uploadedFile: null,
  activeFile: {},
  uploadingFileData: {},
  activeFileContent: {},
}
const fileReducer = (state = initialState, action) => {
  const { type, payload, error } = action
  switch (type) {
    case GET_ALL_FILES:
      return { ...state, Files: payload }
    case UPLOAD_FILE_PENDING:
      return { ...state, uploadFilePending: payload }
    case UPDATE_FILE_PENDING:
      return { ...state, updateFilePending: payload }
    case DELETE_FILE_PENDING:
      return { ...state, deleteFilePending: payload }
    case FILE_API_ERROR:
      return { ...state, error: error }
    case SET_FILE_CONTENT: {
      return { ...state, activeFileContent: payload }
    }
    default:
      return state
  }
}
export default fileReducer
