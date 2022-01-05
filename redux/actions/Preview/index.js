import { FETCH_DATA_SUCCESS } from "../../types.js";
import axios from "axios";
import { getPreviewPageUrl } from "../../urls";

export const fetchData = (pageId, callback) => {
  return async (dispatch) => {
    try {
      const res = await axios.get(
        getPreviewPageUrl(pageId),
        {
          withCredentials: true,
        }
      );
      const data = res.data;
      dispatch({ type: FETCH_DATA_SUCCESS, payload: data });
      callback(res.status);
    } catch (err) {
      callback(err);
    }
  };
};
