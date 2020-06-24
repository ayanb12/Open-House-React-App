import { OVERDUE_FETCH_SUCCESS, OVERDUE_FETCH_FAILURE } from "./types";
import axios from "axios";

// loading paid page data
export const getAllOverDueData = () => async (dispatch) => {
  try {
    const response = await axios.get(
      "https://dev.openhouse.study/mock_finance"
    );
    dispatch({
      type: OVERDUE_FETCH_SUCCESS,
      payload: response.data,
    });
  } catch (err) {
    dispatch({
      type: OVERDUE_FETCH_FAILURE,
      payload: err,
    });
  }
};
