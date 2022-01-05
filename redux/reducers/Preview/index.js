import {
  FETCH_DATA_SUCCESS,
} from '../../types.js'

const initialState = {
  loading: true,
  data: []
}

const previewReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_DATA_SUCCESS:
      return {
        loading: false,
        data: action.payload,
      }
    default:
      return state
  }
}

export default previewReducer
