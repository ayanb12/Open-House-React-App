import { DUE_FETCH_SUCCESS, DUE_FETCH_FAILURE } from "./types";
import axios from "axios";

// loading paid page data
export const getAllDueData = () => async (dispatch) => {
  try {
    const response = await axios.get(
      "https://dev.openhouse.study/mock_finance"
    );
    dispatch({
      type: DUE_FETCH_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    dispatch({
      type: DUE_FETCH_FAILURE,
      payload: err,
    });
  }
};
