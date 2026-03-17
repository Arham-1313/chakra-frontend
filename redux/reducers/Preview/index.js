import {
  FETCH_DATA_FAILURE,
  FETCH_DATA_REQUEST,
  FETCH_DATA_SUCCESS,
} from '../../types.js'

const initialState = {
  loading: true,
  data: []
}

const previewReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_DATA_REQUEST:
      return {
        loading: true,
        data: []
      }
    case FETCH_DATA_SUCCESS:
      return {
        loading: false,
        data: action.payload,
      }
    case FETCH_DATA_FAILURE:
      return {
        loading: false,
        data: []
      }
    default:
      return state
  }
}

export default previewReducer
